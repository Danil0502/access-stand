import {
  ConversionMetricsDTO,
  CycleTimeMetricsDTO,
  RequestsMetricsDTO,
} from '@/entities/metrics';

import { formatNumber, SectionCard, SimpleRow, SimpleTable } from './metrics-shared';

type MetricsRequestsTabProps = {
  requests?: RequestsMetricsDTO;
  conversion?: ConversionMetricsDTO;
  cycleTime?: CycleTimeMetricsDTO;
  isLoading?: boolean;
};

export function MetricsRequestsTab({
  requests,
  conversion,
  cycleTime,
  isLoading,
}: MetricsRequestsTabProps) {
  const slaBreaches =
    cycleTime?.byAction.reduce((sum, item) => sum + item.slaBreachCount, 0) ??
    0;

  const actionRows =
    requests?.byAction.map((item) => ({
      name: item.actionName,
      value: formatNumber(item.count),
      description: item.trend
        ? `${item.trend.change > 0 ? '+' : ''}${item.trend.change} к прошлому периоду`
        : undefined,
    })) ?? [];

  const activityRows: SimpleRow[] = [
    {
      name: 'Всего заявок',
      value: formatNumber(requests?.total),
    },
    {
      name: 'Завершено',
      value: formatNumber(conversion?.byStatus.completed?.count),
    },
    {
      name: 'Отклонено',
      value: formatNumber(conversion?.byStatus.rejected?.count),
    },
    {
      name: 'Ошибки',
      value: formatNumber(conversion?.byStatus.failed?.count),
    },
    {
      name: 'Нарушения SLA',
      value: formatNumber(slaBreaches),
    },
    {
      name: 'Алерты',
      value: formatNumber(conversion?.alerts.length),
    },
  ];

  return (
    <div className="space-y-4">
      <SectionCard
        title="Заявки по типам"
        description="Разбивка количества заявок по типам действий"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {actionRows.map((row) => (
            <div
              key={row.name}
              className="rounded-md border bg-background p-4 text-center"
            >
              <div className="min-h-8 text-xs text-muted-foreground">
                {row.name}
              </div>

              <div className="mt-2 text-2xl font-semibold">
                {isLoading ? '...' : row.value}
              </div>

              {row.description && (
                <div className="mt-1 text-xs text-muted-foreground">
                  {row.description}
                </div>
              )}
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Активность заявок"
        description="Основные показатели по статусам, ошибкам и SLA"
      >
        <SimpleTable rows={activityRows} isLoading={isLoading} />
      </SectionCard>
    </div>
  );
}