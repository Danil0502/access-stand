import { Button } from '@/shared/ui/components/button';
import { RoleEditButtonProps } from '@/shared/ui/components/object-dialog';

export const RoleEditButton = ({
  watchValue,
  onClick,
  emptyLabel = 'Добавить роли',
  editLabel = 'Редактировать',
  ...rest
}: RoleEditButtonProps) => {
  const isEmpty = !watchValue || watchValue.length === 0;

  return (
    <Button variant="outline" type="button" onClick={onClick} {...rest}>
      {isEmpty ? emptyLabel : editLabel}
    </Button>
  );
};
