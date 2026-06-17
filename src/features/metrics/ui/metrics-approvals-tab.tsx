import { ApprovalsMetricsDTO } from '@/entities/metrics';

import {
  formatHoursFromSeconds,
  formatNumber,
  SectionCard,
  SimpleRow,
  SimpleTable,
} from './metrics-shared';

type MetricsApprovalsTabProps = {
  approvals?: ApprovalsMetricsDTO;
  isLoading?: boolean;
};

export function MetricsApprovalsTab({
  approvals,
  isLoading,
}: MetricsApprovalsTabProps) {
  const approvalsRows: SimpleRow[] = [
    {
      name: 'Среднее время согласования',
      value: formatHoursFromSeconds(approvals?.efficiency.avgDurationSeconds),
    },
    {
      name: 'Среднее число согласующих',
      value: approvals?.efficiency.avgApprovers?.toFixed(1),
    },
    {
      name: 'Среднее число попыток',
      value: approvals?.efficiency.avgAttempts?.toFixed(1),
    },
  ];

  const byActionRows: SimpleRow[] =
    approvals?.byAction.map((item) => ({
      name: item.actionName,
      value: formatHoursFromSeconds(item.avgDurationSeconds),
      description: `Согласующих: ${item.avgApprovers.toFixed(
        1,
      )}, попыток: ${item.avgAttempts.toFixed(1)}`,
    })) ?? [];

  const distributionRows: SimpleRow[] = Object.entries(
    approvals?.efficiency.attemptDistribution ?? {},
  ).map(([attempts, count]) => ({
    name: `${attempts} попытка(и)`,
    value: formatNumber(count),
  }));

  return (
    <div className="space-y-4">
      <SectionCard
        title="Эффективность согласований"
        description="Среднее время, количество согласующих и попыток"
      >
        <SimpleTable rows={approvalsRows} isLoading={isLoading} />
      </SectionCard>

      <SectionCard
        title="Согласования по типам заявок"
        description="Среднее время согласования в разрезе действий"
      >
        <SimpleTable rows={byActionRows} isLoading={isLoading} />
      </SectionCard>

      <SectionCard
        title="Распределение попыток"
        description="Сколько согласований потребовали одну или несколько попыток"
      >
        <SimpleTable rows={distributionRows} isLoading={isLoading} />
      </SectionCard>
    </div>
  );
}