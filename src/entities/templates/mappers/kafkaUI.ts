import { GetKafkaUiGroups, GetKafkaUiTopics } from '@/entities/templates';
import { Select } from '@/shared/api';

export const mapKafkaUiGroups = (data: GetKafkaUiGroups): Select[] =>
    (data.groups ?? [])
        .filter(Boolean)
        .map((g) => {
            const s = String(g).trim();
            return { value: s, label: s };
        });

export const mapKafkaUiTopics = (data: GetKafkaUiTopics): Select[] =>
    (data.topics ?? [])
        .filter(Boolean)
        .map((t) => {
            const s = String(t).trim();
            return { value: s, label: s };
        });

