import { rootApiInstance } from '@/shared/api';

import {
  GetMetricsApprovals,
  GetMetricsConversion,
  GetMetricsCycleTime,
  GetMetricsDashboard,
  GetMetricsExport,
  GetMetricsExportParams,
  GetMetricsParams,
  GetMetricsPerformance,
  GetMetricsQuality,
  GetMetricsRequests,
} from '../index';

const BASE_URL = '/api/v2/metrics';

export const getMetricsDashboard = (
  params: GetMetricsParams,
): Promise<GetMetricsDashboard> => {
  return rootApiInstance.get(`${BASE_URL}/dashboard`, { params });
};

export const getMetricsRequests = (
  params: GetMetricsParams,
): Promise<GetMetricsRequests> => {
  return rootApiInstance.get(`${BASE_URL}/requests`, { params });
};

export const getMetricsConversion = (
  params: GetMetricsParams,
): Promise<GetMetricsConversion> => {
  return rootApiInstance.get(`${BASE_URL}/conversion`, { params });
};

export const getMetricsCycleTime = (
  params: GetMetricsParams,
): Promise<GetMetricsCycleTime> => {
  return rootApiInstance.get(`${BASE_URL}/cycle-time`, { params });
};

export const getMetricsPerformance = (
  params: GetMetricsParams,
): Promise<GetMetricsPerformance> => {
  return rootApiInstance.get(`${BASE_URL}/performance`, { params });
};

export const getMetricsQuality = (
  params: GetMetricsParams,
): Promise<GetMetricsQuality> => {
  return rootApiInstance.get(`${BASE_URL}/quality`, { params });
};

export const getMetricsApprovals = (
  params: GetMetricsParams,
): Promise<GetMetricsApprovals> => {
  return rootApiInstance.get(`${BASE_URL}/approvals`, { params });
};

export const getMetricsExport = (
  params: GetMetricsExportParams,
): Promise<GetMetricsExport> => {
  return rootApiInstance.get(`${BASE_URL}/export`, {
    params,
    responseType: 'blob',
  });
};

export const buildMetricsExportUrl = (params: GetMetricsExportParams) => {
  const searchParams = new URLSearchParams();

  searchParams.set('format', params.format);
  searchParams.set('period', params.period);

  if (params.action_id) {
    searchParams.set('action_id', String(params.action_id));
  }

  if (params.compare !== undefined && params.compare !== null) {
    searchParams.set('compare', String(params.compare));
  }

  if (params.date_from) {
    searchParams.set('date_from', params.date_from);
  }

  if (params.date_to) {
    searchParams.set('date_to', params.date_to);
  }

  if (params.group_by) {
    searchParams.set('group_by', params.group_by);
  }

  params.metrics?.forEach((metric) => {
    searchParams.append('metrics[]', metric);
  });

  return `/api/v2/metrics/export?${searchParams.toString()}`;
};