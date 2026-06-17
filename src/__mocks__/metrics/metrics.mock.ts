import {
  ApprovalsMetricsDTO,
  ConversionMetricsDTO,
  CycleTimeMetricsDTO,
  DashboardMetricsDTO,
  GetMetricsExportParams,
  GetMetricsParams,
  MetricsDirection,
  PerformanceMetricsDTO,
  QualityMetricsDTO,
  RequestsMetricsDTO,
  TaskPerformanceDTO,
  TrendDTO,
} from '@/entities/metrics';

const getMultiplier = (period: GetMetricsParams['period']) => {
  const map = {
    day: 1,
    week: 7,
    month: 30,
    custom: 14,
  };

  return map[period];
};

const n = (value: number, multiplier: number) => Math.round(value * multiplier);

const getPeriod = (period: GetMetricsParams['period']) => {
  const now = new Date('2026-06-05T12:00:00Z');

  if (period === 'day') {
    return {
      from: '2026-06-05T00:00:00Z',
      to: '2026-06-05T23:59:59Z',
    };
  }

  if (period === 'week') {
    return {
      from: '2026-06-01T00:00:00Z',
      to: '2026-06-07T23:59:59Z',
    };
  }

  if (period === 'month') {
    return {
      from: '2026-06-01T00:00:00Z',
      to: '2026-06-30T23:59:59Z',
    };
  }

  return {
    from: now.toISOString(),
    to: now.toISOString(),
  };
};

const trend = (
  current: number,
  previous: number,
  direction: MetricsDirection = current > previous ? 'up' : current < previous ? 'down' : 'stable',
): TrendDTO => ({
  previousPeriodTotal: previous,
  change: current - previous,
  changePercent: previous ? Number((((current - previous) / previous) * 100).toFixed(2)) : 0,
  direction,
});

const task = (
  taskId: number,
  actionName: string,
  timeToCompletion: number,
  breached = false,
): TaskPerformanceDTO => ({
  taskId,
  actionName,
  timeToCompletion,
  slaTargetSeconds: 86400,
  slaBreachAmount: breached ? timeToCompletion - 86400 : null,
  slowestActionClass: breached ? 'App\\Workflow\\Actions\\CreateUserInADAction' : null,
  slowestActionDurationMs: breached ? 15000 : null,
  statusTransitions: breached ? 8 : 2,
  executionDuration: timeToCompletion - 600,
});

export const getMetricsRequestsMock = (
  params: GetMetricsParams,
): RequestsMetricsDTO => {
  const multiplier = getMultiplier(params.period);
  const total = n(70, multiplier);
  const previous = n(62, multiplier);

  return {
    period: getPeriod(params.period),
    total,
    trend: params.compare ? trend(total, previous) : null,
    byAction: [
      {
        actionId: 1,
        actionName: 'Kafka',
        count: n(18, multiplier),
        trend: params.compare ? trend(n(18, multiplier), n(15, multiplier)) : null,
      },
      {
        actionId: 2,
        actionName: 'DBO',
        count: n(14, multiplier),
        trend: params.compare ? trend(n(14, multiplier), n(13, multiplier)) : null,
      },
      {
        actionId: 3,
        actionName: 'Yandex Cloud',
        count: n(12, multiplier),
        trend: params.compare ? trend(n(12, multiplier), n(10, multiplier)) : null,
      },
      {
        actionId: 4,
        actionName: 'Access Mailer',
        count: n(9, multiplier),
        trend: params.compare ? trend(n(9, multiplier), n(11, multiplier), 'down') : null,
      },
    ],
    timeline: [
      { date: '2026-06-01', count: n(10, multiplier) },
      { date: '2026-06-02', count: n(12, multiplier) },
      { date: '2026-06-03', count: n(9, multiplier) },
      { date: '2026-06-04', count: n(15, multiplier) },
      { date: '2026-06-05', count: n(24, multiplier) },
    ],
  };
};

export const getMetricsConversionMock = (
  params: GetMetricsParams,
): ConversionMetricsDTO => {
  const multiplier = getMultiplier(params.period);
  const totalRequests = n(70, multiplier);
  const completed = n(56, multiplier);
  const rejected = n(9, multiplier);
  const failed = totalRequests - completed - rejected;

  const successRate = Number(((completed / totalRequests) * 100).toFixed(2));
  const failureRate = Number(((failed / totalRequests) * 100).toFixed(2));

  return {
    period: getPeriod(params.period),
    totalRequests,
    byStatus: {
      completed: {
        count: completed,
        percentage: successRate,
        trend: params.compare ? trend(completed, n(48, multiplier)) : null,
      },
      rejected: {
        count: rejected,
        percentage: Number(((rejected / totalRequests) * 100).toFixed(2)),
        trend: params.compare ? trend(rejected, n(7, multiplier)) : null,
      },
      failed: {
        count: failed,
        percentage: failureRate,
        trend: params.compare ? trend(failed, n(4, multiplier)) : null,
      },
    },
    successRate,
    failureRate,
    alerts:
      failureRate > 5
        ? [
            {
              type: 'high_failure_rate',
              currentValue: failureRate,
              threshold: 5,
              message: `Высокий процент ошибок: ${failureRate}% (порог 5%)`,
            },
          ]
        : [],
  };
};

export const getMetricsCycleTimeMock = (
  params: GetMetricsParams,
): CycleTimeMetricsDTO => {
  const multiplier = getMultiplier(params.period);
  const meanSeconds = params.period === 'day' ? 7200 : params.period === 'week' ? 14400 : 19800;

  return {
    period: getPeriod(params.period),
    slaTargetSeconds: 86400,
    overall: {
      meanSeconds,
      medianSeconds: meanSeconds * 0.82,
      p95Seconds: meanSeconds * 3.8,
      p99Seconds: meanSeconds * 4.7,
      trend: params.compare ? trend(meanSeconds, meanSeconds + 1800, 'down') : null,
    },
    byAction: [
      {
        actionId: 1,
        actionName: 'Kafka',
        meanSeconds: 5400,
        medianSeconds: 4800,
        p95Seconds: 22000,
        completedCount: n(18, multiplier),
        slaBreachCount: n(1, multiplier),
        slaBreachRate: 4.17,
        trend: params.compare ? trend(5400, 6200, 'down') : null,
      },
      {
        actionId: 2,
        actionName: 'DBO',
        meanSeconds: 12800,
        medianSeconds: 10100,
        p95Seconds: 52000,
        completedCount: n(14, multiplier),
        slaBreachCount: n(2, multiplier),
        slaBreachRate: 7.5,
        trend: params.compare ? trend(12800, 11800, 'up') : null,
      },
    ],
    breakdown: {
      meanApprovalTime: meanSeconds * 0.45,
      meanExecutionTime: meanSeconds * 0.55,
    },
    topSlowestTasks: [
      task(999, 'Создание учетной записи AD', 90000, true),
      task(998, 'Выдача доступа DBO', 78000),
    ],
    topFastestTasks: [
      task(100, 'Выдача доступа GitLab', 600),
      task(101, 'Access Mailer', 900),
    ],
    approvalBreakdownByAction: [
      {
        actionName: 'Kafka',
        meanApprovalTime: 3600,
        meanExecutionTime: 2000,
        meanTimeToStart: 500,
        completedCount: n(18, multiplier),
      },
    ],
  };
};

export const getMetricsDashboardMock = (
  params: GetMetricsParams,
): DashboardMetricsDTO => ({
  requests: getMetricsRequestsMock(params),
  conversion: getMetricsConversionMock(params),
  cycleTime: getMetricsCycleTimeMock(params),
});

export const getMetricsPerformanceMock = (
  params: GetMetricsParams,
): PerformanceMetricsDTO => {
  const multiplier = getMultiplier(params.period);

  return {
    period: getPeriod(params.period),
    topSlowest: [
      task(999, 'Создание учетной записи AD', 90000, true),
      task(998, 'Выдача доступа DBO', 78000),
    ],
    topFastest: [
      task(100, 'Выдача доступа GitLab', 600),
      task(101, 'Access Mailer', 900),
    ],
    byAction: [
      {
        actionId: 1,
        actionName: 'CreateUserInADAction',
        avgExecutionTimeSeconds: 5400,
        minExecutionTimeSeconds: 300,
        maxExecutionTimeSeconds: 85000,
        failureRate: 2.5,
        avgActionsPerTask: 7.3,
      },
      {
        actionId: 2,
        actionName: 'KafkaAddUsersToTopicsAction',
        avgExecutionTimeSeconds: 1800,
        minExecutionTimeSeconds: 120,
        maxExecutionTimeSeconds: 12000,
        failureRate: 1.2,
        avgActionsPerTask: 3.1,
      },
    ],
    bottlenecks: {
      avgApprovalAttempts: 1.4,
      avgStatusTransitions: 3.2,
      topFailedActions: [
        {
          actionClass: 'App\\Workflow\\Actions\\NotifyManagerAction',
          failureCount: n(2, multiplier),
          avgDurationMs: 2500,
        },
      ],
    },
  };
};

export const getMetricsQualityMock = (
  params: GetMetricsParams,
): QualityMetricsDTO => {
  const multiplier = getMultiplier(params.period);

  return {
    period: getPeriod(params.period),
    errorRate: params.period === 'day' ? 3.5 : params.period === 'week' ? 4.1 : 4.8,
    avgFailedActionsPerTask: 0.8,
    failedVsExecutedRatio: 5.2,
    topFailingActionTypes: [
      {
        actionId: 5,
        actionName: 'Согласование руководителем',
        totalTasks: n(40, multiplier),
        tasksWithFailures: n(6, multiplier),
        failureRate: 15,
        avgFailedActionsPerTask: 1.2,
      },
    ],
    avgStatusTransitions: 3.8,
    statusTransitionsDistribution: {
      '1': n(10, multiplier),
      '2': n(24, multiplier),
      '3': n(16, multiplier),
      '5': n(6, multiplier),
    },
    firstTimeCompletionRate: 72.5,
  };
};

export const getMetricsApprovalsMock = (
  params: GetMetricsParams,
): ApprovalsMetricsDTO => {
  const multiplier = getMultiplier(params.period);
  const avgDurationSeconds = params.period === 'day' ? 3600 : params.period === 'week' ? 7200 : 9800;

  return {
    period: getPeriod(params.period),
    efficiency: {
      avgDurationSeconds,
      avgApprovers: 2.3,
      avgAttempts: 1.4,
      attemptDistribution: {
        '1': n(36, multiplier),
        '2': n(9, multiplier),
        '3': n(2, multiplier),
      },
    },
    byAction: [
      {
        actionId: 1,
        actionName: 'Согласование руководителем',
        avgDurationSeconds: 5400,
        avgApprovers: 1.8,
        avgAttempts: 1.2,
      },
    ],
    durationTrend: params.compare ? trend(avgDurationSeconds, avgDurationSeconds + 800, 'down') : null,
  };
};

export const getMetricsExportMock = (
  params: GetMetricsExportParams,
): Blob => {
  return new Blob(
    [
      JSON.stringify(
        {
          success: true,
          format: params.format,
          period: params.period,
          metrics: params.metrics ?? null,
        },
        null,
        2,
      ),
    ],
    {
      type:
        params.format === 'pdf'
          ? 'application/pdf'
          : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    },
  );
};