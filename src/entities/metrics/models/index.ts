export type MetricsPeriod = 'day' | 'week' | 'month' | 'custom';

export type MetricsGroupBy = 'day' | 'week' | 'action';

export type MetricsExportFormat = 'xlsx' | 'pdf';

export type MetricsExportName =
  | 'requests'
  | 'conversion'
  | 'cycle-time'
  | 'performance'
  | 'quality'
  | 'approvals';

export type MetricsDirection = 'up' | 'down' | 'stable';

export type GetMetricsParams = {
  period: MetricsPeriod;
  action_id?: number | null;
  compare?: boolean | null;
  date_from?: string;
  date_to?: string;
  group_by?: MetricsGroupBy | null;
};

export type GetMetricsExportParams = GetMetricsParams & {
  format: MetricsExportFormat;
  metrics?: MetricsExportName[] | null;
};

export type PeriodDTO = {
  from: string;
  to: string;
};

export type TrendDTO = {
  previousPeriodTotal: number;
  change: number;
  changePercent: number;
  direction: MetricsDirection;
};

export type TaskPerformanceDTO = {
  taskId: number;
  actionName: string;
  timeToCompletion: number;
  slaTargetSeconds: number | null;
  slaBreachAmount: number | null;
  slowestActionClass: string | null;
  slowestActionDurationMs: number | null;
  statusTransitions: number | null;
  executionDuration: number | null;
};

export type TimelinePointDTO = {
  date: string;
  count: number;
};

export type ActionMetricDTO = {
  actionId: number;
  actionName: string;
  count: number;
  trend: TrendDTO | null;
};

export type RequestsMetricsDTO = {
  period: PeriodDTO;
  total: number;
  trend: TrendDTO | null;
  byAction: ActionMetricDTO[];
  timeline: TimelinePointDTO[];
};

export type StatusMetricDTO = {
  count: number;
  percentage: number;
  trend: TrendDTO | null;
};

export type MetricsAlertDTO = {
  type: 'high_rejection_rate' | 'high_failure_rate' | string;
  currentValue: number;
  threshold: number;
  message: string;
};

export type ConversionMetricsDTO = {
  period: PeriodDTO;
  totalRequests: number;
  byStatus: Record<string, StatusMetricDTO>;
  successRate: number;
  failureRate: number;
  alerts: MetricsAlertDTO[];
};

export type CycleTimeOverallDTO = {
  meanSeconds: number;
  medianSeconds: number;
  p95Seconds: number;
  p99Seconds: number;
  trend: TrendDTO | null;
};

export type CycleTimeActionDTO = {
  actionId: number;
  actionName: string;
  meanSeconds: number;
  medianSeconds: number;
  p95Seconds: number;
  completedCount: number;
  slaBreachCount: number;
  slaBreachRate: number;
  trend: TrendDTO | null;
};

export type CycleTimeBreakdownDTO = {
  meanApprovalTime: number;
  meanExecutionTime: number;
};

export type ApprovalBreakdownItemDTO = {
  actionName: string;
  meanApprovalTime: number;
  meanExecutionTime: number;
  meanTimeToStart: number;
  completedCount: number;
};

export type CycleTimeMetricsDTO = {
  period: PeriodDTO;
  slaTargetSeconds: number;
  overall: CycleTimeOverallDTO;
  byAction: CycleTimeActionDTO[];
  breakdown: CycleTimeBreakdownDTO;
  topSlowestTasks: TaskPerformanceDTO[];
  topFastestTasks: TaskPerformanceDTO[];
  approvalBreakdownByAction: ApprovalBreakdownItemDTO[];
};

export type DashboardMetricsDTO = {
  requests: RequestsMetricsDTO;
  conversion: ConversionMetricsDTO;
  cycleTime: CycleTimeMetricsDTO;
};

export type ActionPerformanceDTO = {
  actionId: number;
  actionName: string;
  avgExecutionTimeSeconds: number;
  minExecutionTimeSeconds: number;
  maxExecutionTimeSeconds: number;
  failureRate: number;
  avgActionsPerTask: number;
};

export type FailedActionDTO = {
  actionClass: string;
  failureCount: number;
  avgDurationMs: number;
};

export type BottleneckDTO = {
  avgApprovalAttempts: number;
  avgStatusTransitions: number;
  topFailedActions: FailedActionDTO[];
};

export type PerformanceMetricsDTO = {
  period: PeriodDTO;
  topSlowest: TaskPerformanceDTO[];
  topFastest: TaskPerformanceDTO[];
  byAction: ActionPerformanceDTO[];
  bottlenecks: BottleneckDTO;
};

export type ActionFailureStatsDTO = {
  actionId: number;
  actionName: string;
  totalTasks: number;
  tasksWithFailures: number;
  failureRate: number;
  avgFailedActionsPerTask: number;
};

export type QualityMetricsDTO = {
  period: PeriodDTO;
  errorRate: number;
  avgFailedActionsPerTask: number;
  failedVsExecutedRatio: number;
  topFailingActionTypes: ActionFailureStatsDTO[];
  avgStatusTransitions: number;
  statusTransitionsDistribution: Record<string, number>;
  firstTimeCompletionRate: number;
};

export type ApprovalEfficiencyDTO = {
  avgDurationSeconds: number;
  avgApprovers: number;
  avgAttempts: number;
  attemptDistribution: Record<string, number>;
};

export type ApprovalActionStatsDTO = {
  actionId: number;
  actionName: string;
  avgDurationSeconds: number;
  avgApprovers: number;
  avgAttempts: number;
};

export type ApprovalsMetricsDTO = {
  period: PeriodDTO;
  efficiency: ApprovalEfficiencyDTO;
  byAction: ApprovalActionStatsDTO[];
  durationTrend: TrendDTO | null;
};

export type GetMetricsDashboard = DashboardMetricsDTO;
export type GetMetricsRequests = RequestsMetricsDTO;
export type GetMetricsConversion = ConversionMetricsDTO;
export type GetMetricsCycleTime = CycleTimeMetricsDTO;
export type GetMetricsPerformance = PerformanceMetricsDTO;
export type GetMetricsQuality = QualityMetricsDTO;
export type GetMetricsApprovals = ApprovalsMetricsDTO;
export type GetMetricsExport = Blob;