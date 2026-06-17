import { TrendDTO } from '@/entities/metrics';

export const formatNumber = (value?: number | null) => {
  if (value === undefined || value === null) return '0';

  return new Intl.NumberFormat('ru-RU').format(value);
};

export const formatPercent = (value?: number | null) => {
  if (value === undefined || value === null) return '0%';

  return `${value.toFixed(1)}%`;
};

export const formatHoursFromSeconds = (seconds?: number | null) => {
  if (!seconds) return '0 ч';

  return `${(seconds / 3600).toFixed(1)} ч`;
};

export const formatMinutesFromSeconds = (seconds?: number | null) => {
  if (!seconds) return '0 мин';

  return `${(seconds / 60).toFixed(0)} мин`;
};

export const getAverage = (values: number[]) => {
  if (!values.length) return 0;

  return values.reduce((acc, value) => acc + value, 0) / values.length;
};

export type SimpleRow = {
  name: string;
  value?: number | string | null;
  description?: string;
};

export function SimpleTable({
  rows,
  isLoading,
}: {
  rows: SimpleRow[];
  isLoading?: boolean;
}) {
  if (!rows.length) {
    return (
      <div className="rounded-md border p-4 text-sm text-muted-foreground">
        Нет данных для отображения.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border">
      <div className="grid grid-cols-[1fr_160px] border-b bg-muted/40 px-5 py-3 text-sm font-medium">
        <div>Показатель</div>
        <div className="text-right">Значение</div>
      </div>

      {rows.map((row) => (
        <div
          key={row.name}
          className="grid grid-cols-[1fr_160px] border-b px-5 py-3 text-sm last:border-b-0"
        >
          <div>
            <div className="text-foreground">{row.name}</div>

            {row.description && (
              <div className="mt-0.5 text-xs text-muted-foreground">
                {row.description}
              </div>
            )}
          </div>

          <div className="text-right font-medium">
            {isLoading ? '...' : row.value ?? '0'}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-md border bg-background">
      <div className="border-b px-5 py-4">
        <h3 className="text-base font-semibold">{title}</h3>

        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      <div className="p-5">{children}</div>
    </section>
  );
}

export function StatCard({
  title,
  value,
  description,
  trend,
  isLoading,
  positiveDirection = 'up',
}: {
  title: string;
  value: string;
  description: string;
  trend?: TrendDTO | null;
  isLoading?: boolean;
  positiveDirection?: 'up' | 'down';
}) {
  const hasTrend = Boolean(trend);
  const isPositive =
    trend?.direction === 'stable' || trend?.direction === positiveDirection;

  return (
    <div className="min-w-0 rounded-md border bg-background p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="break-words text-xs text-muted-foreground">
            {title}
          </div>

          <div className="mt-2 text-2xl font-semibold">
            {isLoading ? '...' : value}
          </div>

          <div className="mt-1 text-xs text-muted-foreground">
            {description}
          </div>
        </div>

        {hasTrend && (
          <div
            className={[
              'shrink-0 rounded-full px-2 py-0.5 text-xs',
              isPositive
                ? 'bg-green-500/10 text-green-700'
                : 'bg-red-500/10 text-red-700',
            ].join(' ')}
          >
            {trend?.changePercent && trend.changePercent > 0 ? '+' : ''}
            {trend?.changePercent?.toFixed(1)}%
          </div>
        )}
      </div>
    </div>
  );
}