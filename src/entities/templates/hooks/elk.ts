import { useQuery } from '@tanstack/react-query';
import {
  getKibanaClusters,
  getKibanaComment,
  getKibanaIndexes,
  getKibanaSpaces,
  KibanaClusterId,
  KibanaClusters,
  KibanaComment,
  KibanaSpaces,
  KibanaClusterSelect,
} from '@/entities/templates';
import {
  mapGetKibanaClusters,
  mapGetKibanaIndexes,
  mapGetKibanaSpaces,
} from '@/entities/templates/mappers/elk';
import { Select } from '@/shared/api';

export const useGetKibanaClusters = () => {
  return useQuery<KibanaClusters, Error, KibanaClusterSelect[]>({
    queryKey: ['getKibanaClusters'],
    queryFn: getKibanaClusters,
    refetchOnWindowFocus: false,
    select: mapGetKibanaClusters,
  });
};

export const useGetKibanaIndexes = ({ clusterId, tech_name }: KibanaClusterId) => {
  const clusterIdentifier = tech_name || clusterId;
  return useQuery<string[], Error, Select[]>({
    queryKey: ['getKibanaIndexes', clusterIdentifier],
    queryFn: () => getKibanaIndexes({ clusterId: clusterIdentifier }),
    refetchOnWindowFocus: false,
    enabled: !!clusterIdentifier,
    select: mapGetKibanaIndexes,
  });
};

export const useGetKibanaSpaces = ({ clusterId, tech_name }: KibanaClusterId) => {
  const clusterIdentifier = tech_name || clusterId;
  return useQuery<KibanaSpaces[], Error, Select[]>({
    queryKey: ['getKibanaSpaces', clusterIdentifier],
    queryFn: () => getKibanaSpaces({ clusterId: clusterIdentifier }),
    refetchOnWindowFocus: false,
    enabled: !!clusterIdentifier,
    select: mapGetKibanaSpaces,
  });
};

export const useGetKibanaComment = () => {
  return useQuery<KibanaComment, Error>({
    queryKey: ['getKibanaComment'],
    queryFn: getKibanaComment,
    refetchOnWindowFocus: false,
  });
};
