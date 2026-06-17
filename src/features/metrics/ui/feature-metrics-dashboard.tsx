'use client';

import { useMemo, useState } from 'react';

import {
  buildMetricsExportUrl,
  MetricsExportFormat,
  MetricsPeriod,
  useGetMetricsApprovals,
  useGetMetricsDashboard,
  useGetMetricsPerformance,
  useGetMetricsQuality,
} from '@/entities/metrics';

import { Button } from '@/shared/ui/components/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/components/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/components/tabs';

import { MetricsApprovalsTab } from './metrics-approvals-tab';
import { MetricsOverviewTab } from './metrics-overview-tab';
import { MetricsPerformanceTab } from './metrics-performance-tab';
import { MetricsQualityTab } from './metrics-quality-tab';
import { MetricsRequestsTab } from './metrics-requests-tab';
import { downloadFromUrlInBackground } from '@/shared/lib/download';

const periodItems: {
  label: string;
  value: MetricsPeriod;
}[] = [
    {
      label: 'День',
      value: 'day',
    },
    {
      label: '7 дней',
      value: 'week',
    },
    {
      label: 'Месяц',
      value: 'month',
    },
  ];

export function FeatureMetricsDashboard() {
  const [period, setPeriod] = useState<MetricsPeriod>('week');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (format: MetricsExportFormat) => {
    try {
      setIsExporting(true);

      const url = buildMetricsExportUrl({
        ...params,
        format,
        metrics: [
          'requests',
          'conversion',
          'cycle-time',
          'performance',
          'quality',
          'approvals',
        ],
      });

      await downloadFromUrlInBackground(
        url,
        `metrics_${period}_${new Date().toISOString().slice(0, 10)}.${format}`,
      );
    } finally {
      setIsExporting(false);
    }
  };

  const params = useMemo(
    () => ({
      period,
      compare: true,
      group_by: 'day' as const,
    }),
    [period],
  );

  const dashboardQuery = useGetMetricsDashboard(params);
  const performanceQuery = useGetMetricsPerformance(params);
  const qualityQuery = useGetMetricsQuality(params);
  const approvalsQuery = useGetMetricsApprovals(params);

  const isLoading =
    dashboardQuery.isLoading ||
    performanceQuery.isLoading ||
    qualityQuery.isLoading ||
    approvalsQuery.isLoading;

  const hasError =
    dashboardQuery.isError ||
    performanceQuery.isError ||
    qualityQuery.isError ||
    approvalsQuery.isError;

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Мониторинг активности</CardTitle>

          <CardDescription>
            Статистика заявок и активности пользователей
          </CardDescription>
        </div>

        <CardAction>
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              {periodItems.map((item) => (
                <Button
                  key={item.value}
                  type="button"
                  size="sm"
                  variant={period === item.value ? 'destructive' : 'outline'}
                  onClick={() => setPeriod(item.value)}
                >
                  {item.label}
                </Button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isExporting}
                onClick={() => handleExport('xlsx')}
              >
                XLSX
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isExporting}
                onClick={() => handleExport('pdf')}
              >
                PDF
              </Button>
            </div>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-5">
        {hasError && (
          <section className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
            Не удалось получить часть метрик. Проверь API или режим моков.
          </section>
        )}

        <Tabs defaultValue="overview" className="space-y-4">
          <div className="flex justify-center">
            <TabsList className="grid h-auto w-full max-w-5xl grid-cols-2 gap-1 p-1 md:grid-cols-3 lg:grid-cols-5">
              <TabsTrigger value="overview">Обзор</TabsTrigger>
              <TabsTrigger value="requests">Заявки</TabsTrigger>
              <TabsTrigger value="quality">Качество</TabsTrigger>
              <TabsTrigger value="performance">
                Производительность
              </TabsTrigger>
              <TabsTrigger value="approvals">Согласования</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-4">
            <MetricsOverviewTab
              dashboard={dashboardQuery.data}
              performance={performanceQuery.data}
              quality={qualityQuery.data}
              approvals={approvalsQuery.data}
              isLoading={isLoading}
            />
          </TabsContent>

          <TabsContent value="requests" className="space-y-4">
            <MetricsRequestsTab
              requests={dashboardQuery.data?.requests}
              conversion={dashboardQuery.data?.conversion}
              cycleTime={dashboardQuery.data?.cycleTime}
              isLoading={isLoading}
            />
          </TabsContent>

          <TabsContent value="quality" className="space-y-4">
            <MetricsQualityTab
              quality={qualityQuery.data}
              conversion={dashboardQuery.data?.conversion}
              isLoading={isLoading}
            />
          </TabsContent>

          <TabsContent value="performance" className="space-y-4">
            <MetricsPerformanceTab
              performance={performanceQuery.data}
              isLoading={isLoading}
            />
          </TabsContent>

          <TabsContent value="approvals" className="space-y-4">
            <MetricsApprovalsTab
              approvals={approvalsQuery.data}
              isLoading={isLoading}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}