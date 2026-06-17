import { WidgetKafkaAddUsersToTopicsCreate } from '@/widgets/templates';
import type { Metadata } from 'next';

const title = 'Добавление пользователей в топики Kafka';
const description = 'Создание заявки на предоставление пользователям доступа к выбранным Kafka-топикам';

export const metadata: Metadata = {
  title: `${process.env.NEXT_PUBLIC_TITLE} ${process.env.NEXT_PUBLIC_SEPARATOR} ${title}`,
  description: description,
};

export default function KafkaAddUserToTopicsPage() {
  return <WidgetKafkaAddUsersToTopicsCreate title={title} description={description} />;
}
