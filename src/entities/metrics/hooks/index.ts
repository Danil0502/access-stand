import { useQuery } from '@tanstack/react-query';

import {
  getMetricsApprovals,
  getMetricsConversion,
  getMetricsCycleTime,
  getMetricsDashboard,
  getMetricsExport,
  getMetricsPerformance,
  getMetricsQuality,
  getMetricsRequests,
} from '../index';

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

export const useGetMetricsDashboard = (
  params: GetMetricsParams,
  enabled = true,
) =>
  useQuery<GetMetricsDashboard, Error>({
    queryKey: ['getMetricsDashboard', params],
    queryFn: () => getMetricsDashboard(params),
    enabled,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const useGetMetricsRequests = (
  params: GetMetricsParams,
  enabled = true,
) =>
  useQuery<GetMetricsRequests, Error>({
    queryKey: ['getMetricsRequests', params],
    queryFn: () => getMetricsRequests(params),
    enabled,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const useGetMetricsConversion = (
  params: GetMetricsParams,
  enabled = true,
) =>
  useQuery<GetMetricsConversion, Error>({
    queryKey: ['getMetricsConversion', params],
    queryFn: () => getMetricsConversion(params),
    enabled,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const useGetMetricsCycleTime = (
  params: GetMetricsParams,
  enabled = true,
) =>
  useQuery<GetMetricsCycleTime, Error>({
    queryKey: ['getMetricsCycleTime', params],
    queryFn: () => getMetricsCycleTime(params),
    enabled,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const useGetMetricsPerformance = (
  params: GetMetricsParams,
  enabled = true,
) =>
  useQuery<GetMetricsPerformance, Error>({
    queryKey: ['getMetricsPerformance', params],
    queryFn: () => getMetricsPerformance(params),
    enabled,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const useGetMetricsQuality = (
  params: GetMetricsParams,
  enabled = true,
) =>
  useQuery<GetMetricsQuality, Error>({
    queryKey: ['getMetricsQuality', params],
    queryFn: () => getMetricsQuality(params),
    enabled,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const useGetMetricsApprovals = (
  params: GetMetricsParams,
  enabled = true,
) =>
  useQuery<GetMetricsApprovals, Error>({
    queryKey: ['getMetricsApprovals', params],
    queryFn: () => getMetricsApprovals(params),
    enabled,
    refetchOnWindowFocus: false,
    retry: 2,
  });

export const useGetMetricsExport = (
  params: GetMetricsExportParams,
  enabled = false,
) =>
  useQuery<GetMetricsExport, Error>({
    queryKey: ['getMetricsExport', params],
    queryFn: () => getMetricsExport(params),
    enabled,
    refetchOnWindowFocus: false,
    retry: 2,
  });