import { ConversionMetricsDTO, QualityMetricsDTO } from '@/entities/metrics';

import {
  formatNumber,
  formatPercent,
  SectionCard,
  SimpleRow,
  SimpleTable,
} from './metrics-shared';

type MetricsQualityTabProps = {
  quality?: QualityMetricsDTO;
  conversion?: ConversionMetricsDTO;
  isLoading?: boolean;
};

export function MetricsQualityTab({
  quality,
  conversion,
  isLoading,
}: MetricsQualityTabProps) {
  const qualityRows: SimpleRow[] = [
    {
      name: 'Процент ошибок',
      value: formatPercent(quality?.errorRate),
    },
    {
      name: 'Успешно с первой попытки',
      value: formatPercent(quality?.firstTimeCompletionRate),
    },
    {
      name: 'Среднее число упавших action-ов',
      value: quality?.avgFailedActionsPerTask?.toFixed(1),
    },
    {
      name: 'Доля упавших action-ов',
      value: formatPercent(quality?.failedVsExecutedRatio),
    },
    {
      name: 'Среднее число смен статуса',
      value: quality?.avgStatusTransitions?.toFixed(1),
    },
  ];

  const topFailingRows: SimpleRow[] =
    quality?.topFailingActionTypes.map((item) => ({
      name: item.actionName,
      value: formatPercent(item.failureRate),
      description: `${formatNumber(item.tasksWithFailures)} из ${formatNumber(
        item.totalTasks,
      )} заявок с ошибками`,
    })) ?? [];

  return (
    <div className="space-y-4">
      {!!conversion?.alerts.length && (
        <SectionCard
          title="Алерты"
          description="Сработавшие предупреждения по качеству и ошибкам"
        >
          <div className="space-y-2">
            {conversion.alerts.map((alert) => (
              <div
                key={`${alert.type}-${alert.currentValue}`}
                className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
              >
                {alert.message}
              </div>
            ))}
          </div>
        </SectionCard>
      )}
        <SimpleTable rows={qualityRows} isLoading={isLoading} />
      <SectionCard
        title="Типы заявок с ошибками"
        description="Топ типов заявок с наибольшим числом ошибок"
      >
        <SimpleTable rows={topFailingRows} isLoading={isLoading} />
      </SectionCard>
    </div>
  );
}