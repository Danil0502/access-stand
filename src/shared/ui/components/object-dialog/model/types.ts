import { RolesEntity } from '@/shared/api';
import { ButtonHTMLAttributes, ReactNode } from 'react';

export type ValueTransformer<TValue = unknown> = (items: RolesEntity[]) => TValue;

export interface RolesDialogProps<TEntity extends RolesEntity, TValue> {
  value: TValue;
  onChange: (value: TValue) => void;
  data?: TEntity[];
  valueTransformer?: ValueTransformer<TValue>;
  valueTransformerKey?: keyof RolesEntity;
  triggerLabel?: string;
  renderers?: {
    availableItem?: (props: { entity: TEntity }) => ReactNode;
    selectedItem?: (props: { entity: TEntity; onRemove: () => void }) => ReactNode;
    savedItem?: (props: { entity: TEntity; onRemove?: () => void }) => ReactNode;
  };
  classNameButton?: string;
  alignButton?: 'top' | 'bottom';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  externalTrigger?: boolean;
  allowRemoveSaved?: boolean;
  isLoading?: boolean;
  isError?: boolean;
  columns?: number;
}

export type RoleEditButtonProps = {
  watchValue: unknown[] | undefined;
  onClick?: () => void;
  emptyLabel?: React.ReactNode;
  editLabel?: React.ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'children'>;

// !!!НЕ ТРОГАТЬ!!!
// Все что выше - переиспользуется в entities для модалки ролевой модели (с целью маппинга под единый формат
// + возможность прокидывать через прпосы компоненты для отрисовки, когда нужно прокинуть что-то не дефолтное)
