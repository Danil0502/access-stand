import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@/shared/ui/components/dialog';
import { Button } from '@/shared/ui/components/button';
import { Input } from '@/shared/ui/components/input';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/components/alert';
import { AlertCircleIcon } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import {
  RolesDialogProps,
  DefaultAvailableItem,
  DefaultSelectedItem,
  DefaultSavedItem,
} from '@/shared/ui/components/object-dialog';
import { RolesEntity } from '@/shared/api';
import { Skeleton } from '@/shared/ui/components/skeleton';

type ObjectDialogProps<TValue = unknown> = RolesDialogProps<RolesEntity, TValue>;

export function ObjectDialog<TValue = unknown>({
  value,
  onChange,
  data = [],
  triggerLabel = 'Выбрать',
  valueTransformer,
  renderers = {},
  classNameButton,
  alignButton = 'top',
  externalTrigger = false,
  open: controlledOpen,
  onOpenChange,
  allowRemoveSaved = false,
  valueTransformerKey,
  isLoading = false,
  isError = false,
  columns,
}: ObjectDialogProps<TValue>) {
  const isControlled = typeof controlledOpen === 'boolean' && typeof onOpenChange === 'function';
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isControlled ? controlledOpen : internalOpen;
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<RolesEntity[]>([]);

  const filtered = useMemo(() => {
    const list = data ?? []; // безопасно: если undefined — используем []
    return list.filter((item) => {
      const alreadyAdded = selected.some((s) => s.id === item.id);
      return !alreadyAdded && item.title.toLowerCase().includes(search.toLowerCase());
    });
  }, [search, data, selected]);

  const handleAdd = (item: RolesEntity) => {
    if (!selected.some((s) => s.id === item.id)) {
      setSelected((prev) => [...prev, item]);
    }
  };

  const handleRemove = (id: RolesEntity['id']) => {
    setSelected((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSave = () => {
    const result: TValue = valueTransformer
      ? valueTransformer(selected)
      : (selected as unknown as TValue);
    onChange(result);
    closeDialog();
  };

  const closeDialog = () => {
    if (isControlled) onOpenChange(false);
    else setInternalOpen(false);
  };

  const openDialog = () => {
    if (isControlled) onOpenChange(true);
    else setInternalOpen(true);
  };

  const savedEntities: RolesEntity[] = useMemo(() => {
    const list = data ?? [];
    if (!list.length) return [];

    const currentValue = Array.isArray(value) ? value : [];
    const key: keyof RolesEntity = (valueTransformerKey ?? 'id') as keyof RolesEntity;
    const map = new Map(list.map((item) => [String(item[key]), item]));

    return currentValue
      .map((val) => {
        const valKey = typeof val === 'object' && val !== null ? Object.values(val)[0] : val;
        return map.get(String(valKey));
      })
      .filter(Boolean) as RolesEntity[];
  }, [data, value, valueTransformerKey]);

  const RenderAvailable = renderers.availableItem || DefaultAvailableItem;
  const RenderSelected = renderers.selectedItem || DefaultSelectedItem;
  const RenderSaved = renderers.savedItem || DefaultSavedItem;

  const isAdded = Array.isArray(value) && value.length > 0;
  const prevValueRef = useRef<TValue>(value);

  useEffect(() => {
    if (!open) return;
    const list = data ?? [];
    if (!list.length) return;

    const currentValue = Array.isArray(value) ? value : [];
    const key: keyof RolesEntity = (valueTransformerKey ?? 'id') as keyof RolesEntity;
    const map = new Map(list.map((item) => [String(item[key]), item]));

    const restored = currentValue
      .map((val) => {
        const valKey = typeof val === 'object' && val !== null ? Object.values(val)[0] : val;
        return map.get(String(valKey));
      })
      .filter(Boolean) as RolesEntity[];

    setSelected(restored);
    prevValueRef.current = value;
  }, [open, data, valueTransformerKey, value]);

  if (isLoading) {
    return <Skeleton className="h-17" />;
  }

  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Ошибка</AlertTitle>
        <AlertDescription>Произошла ошибка при загрузке компонента</AlertDescription>
      </Alert>
    );
  }

  const ButtonDialog = (
    <Button
      className={`${classNameButton ? classNameButton : alignButton === 'top' ? 'mb-2' : 'mt-2'}`}
      type="button"
      variant="outline"
      onClick={openDialog}
    >
      {!isAdded ? triggerLabel : 'Редактировать'}
    </Button>
  );

  return (
    <div>
      {!externalTrigger && alignButton === 'top' && ButtonDialog}

      {isAdded && (
        <div className={`grid gap-2 grid-cols-${columns && columns > 0 ? columns : 1}`}>
          {savedEntities.map((entity, idx) => (
            <RenderSaved
              key={idx}
              entity={entity}
              onRemove={
                allowRemoveSaved
                  ? () => {
                      const next = (value as TValue[]).filter((_, i) => i !== idx);
                      onChange(next as unknown as TValue);
                    }
                  : undefined
              }
            />
          ))}
        </div>
      )}

      {!isAdded && (
        <Alert>
          <AlertTitle>Перечень объектов пуст.</AlertTitle>
          <AlertDescription>
            Для того, чтобы что-то добавить, нажмите на кнопку {triggerLabel}
          </AlertDescription>
        </Alert>
      )}

      {!externalTrigger && alignButton === 'bottom' && ButtonDialog}

      <Dialog open={open} onOpenChange={isControlled ? onOpenChange : setInternalOpen}>
        <DialogTrigger asChild>
          <span />
        </DialogTrigger>
        <DialogContent className="min-w-3/7" aria-description="Выбор сущностей">
          <VisuallyHidden>
            <DialogHeader>
              <DialogTitle>Выбор сущностей</DialogTitle>
            </DialogHeader>
          </VisuallyHidden>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Input
                placeholder="Поиск..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="border rounded-md max-h-72 overflow-auto divide-y">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleAdd(item)}
                    className="cursor-pointer hover:bg-accent"
                  >
                    <RenderAvailable entity={item} />
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <VisuallyHidden>
                <h4 className="font-medium text-sm">Добавленные</h4>
              </VisuallyHidden>
              <div className="max-h-72 overflow-auto space-y-1">
                {selected.length > 0 ? (
                  selected.map((item) => (
                    <RenderSelected
                      key={item.id}
                      entity={item}
                      onRemove={() => handleRemove(item.id)}
                    />
                  ))
                ) : (
                  <Alert variant="softwarning">
                    <AlertCircleIcon />
                    <AlertTitle>Список добавленных объектов пуст.</AlertTitle>
                    <AlertDescription>
                      <p>Пожалуйста, следуйте инструкции.</p>
                      <ul className="list-inside list-disc text-sm">
                        <li>Выберите или найдите необходимый объект</li>
                        <li>Кликните по нему</li>
                        <li>
                          После того, как объект/объекты были добавлены, нажмите на кнопку Сохранить
                        </li>
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button onClick={handleSave}>Сохранить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
