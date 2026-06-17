import { PerformanceMetricsDTO } from '@/entities/metrics';

import {
  formatHoursFromSeconds,
  formatMinutesFromSeconds,
  formatNumber,
  SectionCard,
  SimpleRow,
  SimpleTable,
} from './metrics-shared';

type MetricsPerformanceTabProps = {
  performance?: PerformanceMetricsDTO;
  isLoading?: boolean;
};

export function MetricsPerformanceTab({
  performance,
  isLoading,
}: MetricsPerformanceTabProps) {
  const slowestRows: SimpleRow[] =
    performance?.topSlowest.slice(0, 5).map((task) => ({
      name: `#${task.taskId} — ${task.actionName}`,
      value: formatHoursFromSeconds(task.timeToCompletion),
      description: task.slaBreachAmount
        ? `SLA превышен на ${formatHoursFromSeconds(task.slaBreachAmount)}`
        : 'Без нарушения SLA',
    })) ?? [];

  const fastestRows: SimpleRow[] =
    performance?.topFastest.slice(0, 5).map((task) => ({
      name: `#${task.taskId} — ${task.actionName}`,
      value: formatMinutesFromSeconds(task.timeToCompletion),
      description: task.executionDuration
        ? `Исполнение: ${formatMinutesFromSeconds(task.executionDuration)}`
        : undefined,
    })) ?? [];

  const actionRows: SimpleRow[] =
    performance?.byAction.map((item) => ({
      name: item.actionName,
      value: formatMinutesFromSeconds(item.avgExecutionTimeSeconds),
      description: `Ошибки: ${item.failureRate.toFixed(1)}%, запусков на заявку: ${item.avgActionsPerTask.toFixed(
        1,
      )}`,
    })) ?? [];

  const problemActionsRows: SimpleRow[] =
    performance?.bottlenecks.topFailedActions.map((item) => ({
      name: item.actionClass,
      value: formatNumber(item.failureCount),
      description: `Среднее время до ошибки: ${item.avgDurationMs.toFixed(0)} мс`,
    })) ?? [];

  return (
    <div className="space-y-4">
      <SectionCard
        title="Производительность action-ов"
        description="Среднее время выполнения и процент ошибок"
      >
        <SimpleTable rows={actionRows} isLoading={isLoading} />
      </SectionCard>

      <SectionCard
        title="Самые медленные заявки"
        description="Заявки с максимальным временем выполнения"
      >
        <SimpleTable rows={slowestRows} isLoading={isLoading} />
      </SectionCard>

      <SectionCard
        title="Самые быстрые заявки"
        description="Заявки с минимальным временем выполнения"
      >
        <SimpleTable rows={fastestRows} isLoading={isLoading} />
      </SectionCard>

      <SectionCard
        title="Проблемные action-ы"
        description="Action-ы с наибольшим числом ошибок"
      >
        <SimpleTable rows={problemActionsRows} isLoading={isLoading} />
      </SectionCard>
    </div>
  );
}