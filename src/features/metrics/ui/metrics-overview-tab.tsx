import {
  ApprovalsMetricsDTO,
  DashboardMetricsDTO,
  PerformanceMetricsDTO,
  QualityMetricsDTO,
} from '@/entities/metrics';

import {
  formatHoursFromSeconds,
  formatMinutesFromSeconds,
  formatNumber,
  formatPercent,
  getAverage,
  SectionCard,
  StatCard,
} from './metrics-shared';

type MetricsOverviewTabProps = {
  dashboard?: DashboardMetricsDTO;
  performance?: PerformanceMetricsDTO;
  quality?: QualityMetricsDTO;
  approvals?: ApprovalsMetricsDTO;
  isLoading?: boolean;
};

export function MetricsOverviewTab({
  dashboard,
  performance,
  quality,
  approvals,
  isLoading,
}: MetricsOverviewTabProps) {
  const requests = dashboard?.requests;
  const conversion = dashboard?.conversion;
  const cycleTime = dashboard?.cycleTime;

  const avgActionExecutionSeconds = getAverage(
    performance?.byAction.map((item) => item.avgExecutionTimeSeconds) ?? [],
  );

  return (
    <div className="space-y-4">
      <section className="rounded-md border bg-background p-5">
        <div className="text-sm text-muted-foreground">
          Всего заявок за выбранный период
        </div>

        <div className="mt-2 text-4xl font-semibold text-primary">
          {isLoading ? '...' : formatNumber(requests?.total)}
        </div>

        {requests?.trend && (
          <div className="mt-2 text-sm text-muted-foreground">
            Изменение к прошлому периоду:{' '}
            <span className="font-medium">
              {requests.trend.change > 0 ? '+' : ''}
              {requests.trend.change} ({requests.trend.changePercent.toFixed(1)}
              %)
            </span>
          </div>
        )}
      </section>

      <SectionCard title="Основные метрики за выбранный период">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Заявки"
            value={formatNumber(requests?.total)}
            description="создано за период"
            trend={requests?.trend}
            isLoading={isLoading}
            positiveDirection="up"
          />

          <StatCard
            title="Конверсия"
            value={formatPercent(conversion?.successRate)}
            description="успешно завершено"
            trend={conversion?.byStatus.completed?.trend}
            isLoading={isLoading}
            positiveDirection="up"
          />

          <StatCard
            title="Cycle Time"
            value={formatHoursFromSeconds(cycleTime?.overall.meanSeconds)}
            description="среднее время выполнения"
            trend={cycleTime?.overall.trend}
            isLoading={isLoading}
            positiveDirection="down"
          />

          <StatCard
            title="Производительность"
            value={formatMinutesFromSeconds(avgActionExecutionSeconds)}
            description="среднее время action-а"
            isLoading={isLoading}
            positiveDirection="down"
          />

          <StatCard
            title="Качество"
            value={formatPercent(quality?.firstTimeCompletionRate)}
            description="завершено с первой попытки"
            isLoading={isLoading}
            positiveDirection="up"
          />

          <StatCard
            title="Согласования"
            value={formatHoursFromSeconds(
              approvals?.efficiency.avgDurationSeconds,
            )}
            description="среднее время согласования"
            trend={approvals?.durationTrend}
            isLoading={isLoading}
            positiveDirection="down"
          />
        </div>
      </SectionCard>
    </div>
  );
}