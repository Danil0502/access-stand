'use client';

import { FeatureKafkaAddUsersToTopicsCreate } from '@/features/templates/kafka-add-users-topics';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/shared/ui/components/card';
import { WidgetTitle } from '@/widgets/templates';

export const WidgetKafkaAddUsersToTopicsCreate = ({ description, title }: WidgetTitle) => (
    <Card>
        <CardHeader>
            {title && <CardTitle>{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>
            <FeatureKafkaAddUsersToTopicsCreate />
        </CardContent>
    </Card>
);
