import { RolesEntity } from '@/shared/api';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/components/avatar';
import { Button } from '@/shared/ui/components/button';

export const DefaultAvailableItem = ({ entity }: { entity: RolesEntity }) => (
  <div className="flex items-center gap-2 p-2">
    {entity.avatarUrl && (
      <Avatar>
        <AvatarImage src={entity.avatarUrl} />
        <AvatarFallback>{entity.title[0]}</AvatarFallback>
      </Avatar>
    )}
    <div>
      <p className="text-sm font-medium">{entity.title}</p>
      {entity.subtitle && <p className="text-xs text-muted-foreground">{entity.subtitle}</p>}
    </div>
  </div>
);

export const DefaultSelectedItem = ({
  entity,
  onRemove,
}: {
  entity: RolesEntity;
  onRemove: () => void;
}) => (
  <div className="flex justify-between items-center p-1 border rounded-md">
    <DefaultAvailableItem entity={entity} />
    <div className="p-2">
      <Button type="button" variant="ghost" size="icon" onClick={onRemove}>
        ✕
      </Button>
    </div>
  </div>
);

export const DefaultSavedItem = ({ entity, onRemove }: { entity: any; onRemove?: () => void }) => (
  <div className="flex justify-between items-center border rounded-md">
    <DefaultAvailableItem entity={entity} />
    {onRemove && (
      <div className="p-2">
        <Button type="button" variant="ghost" size="icon" onClick={onRemove}>
          ✕
        </Button>
      </div>
    )}
  </div>
);
