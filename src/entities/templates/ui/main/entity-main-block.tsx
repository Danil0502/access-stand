import { Card, CardDescription, CardHeader, CardTitle } from '@/shared/ui/components/card';
import { EntitiesMainBlock } from '@/entities/templates';

export const EntityMainBlock = ({ name, description }: EntitiesMainBlock) => {
  return (
    <Card className="cursor-pointer bg-white dark:bg-muted shadow-sm transition hover:bg-stone-50/90 dark:hover:bg-neutral-600/60">
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
};
