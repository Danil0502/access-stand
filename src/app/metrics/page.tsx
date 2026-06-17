import { WidgetMetrics } from '@/widgets/metrics/widget-metrics';
import type { Metadata } from 'next';

const title = 'Метрики';
const description = 'Аналитика по заявкам, согласованиям и качеству обработки';

export const metadata: Metadata = {
  title: `${process.env.NEXT_PUBLIC_TITLE} ${process.env.NEXT_PUBLIC_SEPARATOR} ${title}`,
  description,
};

export default function MetricsPage() {
  return <WidgetMetrics title={title} description={description} />;
}