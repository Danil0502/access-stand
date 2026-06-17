'use client';

import { useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';

import {
  ApproverSubstituteItem,
  ApproverSubstituteUser,
  approverSubstitutesQueryKeys,
  mapGetApproverSubstitutes,
  useDeleteApproverSubstitute,
  useGetApproverSubstitutes,
} from '@/entities/approver-substitutes';

import { Button } from '@/shared/ui/components/button';
import { Input } from '@/shared/ui/components/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/components/table';

import { ApproverSubstituteDeleteDialog } from '../index';
import { ApproverSubstituteFormModal } from '../index';

const getUserName = (user?: ApproverSubstituteUser | null) => {
  return user?.fullName ?? user?.email ?? '—';
};

const getUserEmail = (user?: ApproverSubstituteUser | null) => {
  return user?.email ?? '';
};

const getUserLogin = (user?: ApproverSubstituteUser | null) => {
  return user?.login ?? '';
};

export function FeatureApproverSubstitutes() {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedItem, setSelectedItem] =
    useState<ApproverSubstituteItem | null>(null);

  const query = useGetApproverSubstitutes();
  const deleteMutation = useDeleteApproverSubstitute();

  const items = useMemo(() => {
    if (!query.data) return [];

    return mapGetApproverSubstitutes(query.data).data;
  }, [query.data]);

  const filteredItems = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) return items;

    return items.filter((item) => {
      const blacklistedName = getUserName(item.blacklistedUser).toLowerCase();
      const blacklistedEmail = getUserEmail(item.blacklistedUser).toLowerCase();
      const blacklistedLogin = getUserLogin(item.blacklistedUser).toLowerCase();

      const substituteName = getUserName(item.substituteUser).toLowerCase();
      const substituteEmail = getUserEmail(item.substituteUser).toLowerCase();
      const substituteLogin = getUserLogin(item.substituteUser).toLowerCase();

      return (
        blacklistedName.includes(normalizedSearch) ||
        blacklistedEmail.includes(normalizedSearch) ||
        blacklistedLogin.includes(normalizedSearch) ||
        substituteName.includes(normalizedSearch) ||
        substituteEmail.includes(normalizedSearch) ||
        substituteLogin.includes(normalizedSearch)
      );
    });
  }, [items, search]);

  const invalidateList = () => {
    queryClient.invalidateQueries({
      queryKey: approverSubstitutesQueryKeys.list(),
    });
  };

  const handleCreate = () => {
    setSelectedItem(null);
    setModalOpen(true);
  };

  const handleEdit = (item: ApproverSubstituteItem) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const handleDelete = (item: ApproverSubstituteItem) => {
    setSelectedItem(item);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedItem) return;

    deleteMutation.mutate(selectedItem.id, {
      onSuccess: () => {
        invalidateList();
        setDeleteOpen(false);
        setSelectedItem(null);
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск по согласующему или замещающему"
          className="lg:max-w-md"
        />

        <Button type="button" onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Добавить замещение
        </Button>
      </div>

      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Заменяемый согласующий</TableHead>
              <TableHead>Замещающий сотрудник</TableHead>
              <TableHead className="w-[140px] text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {query.isLoading && (
              <TableRow>
                <TableCell colSpan={3}>Загрузка...</TableCell>
              </TableRow>
            )}

            {query.isError && (
              <TableRow>
                <TableCell colSpan={3} className="text-destructive">
                  Не удалось загрузить замещения согласующих.
                </TableCell>
              </TableRow>
            )}

            {!query.isLoading &&
              !query.isError &&
              filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="font-medium">
                      {getUserName(item.blacklistedUser)}
                    </div>

                    {item.blacklistedUser?.email && (
                      <div className="text-xs text-muted-foreground">
                        {item.blacklistedUser.email}
                      </div>
                    )}

                    {item.blacklistedUser?.login && (
                      <div className="text-xs text-muted-foreground">
                        {item.blacklistedUser.login}
                      </div>
                    )}
                  </TableCell>

                  <TableCell>
                    <div className="font-medium">
                      {getUserName(item.substituteUser)}
                    </div>

                    {item.substituteUser?.email && (
                      <div className="text-xs text-muted-foreground">
                        {item.substituteUser.email}
                      </div>
                    )}

                    {item.substituteUser?.login && (
                      <div className="text-xs text-muted-foreground">
                        {item.substituteUser.login}
                      </div>
                    )}
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        onClick={() => handleEdit(item)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>

                      <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        onClick={() => handleDelete(item)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}

            {!query.isLoading &&
              !query.isError &&
              filteredItems.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3}>
                    Замещения согласующих не найдены.
                  </TableCell>
                </TableRow>
              )}
          </TableBody>
        </Table>
      </div>

      <ApproverSubstituteFormModal
        open={modalOpen}
        item={selectedItem}
        onOpenChange={setModalOpen}
      />

      <ApproverSubstituteDeleteDialog
        open={deleteOpen}
        item={selectedItem}
        isPending={deleteMutation.isPending}
        onOpenChange={setDeleteOpen}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}