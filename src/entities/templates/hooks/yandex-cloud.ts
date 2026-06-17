import { useQuery } from '@tanstack/react-query';
import {
  getYandexCloudBlock,
  GetYandexCloudBlock,
  getYandexCloudEnv,
  GetYandexCloudEnv,
  getYandexCloudFolders,
  GetYandexCloudFolders,
  getYandexCloudRoles,
  GetYandexCloudRoles,
  mapGetYandexCloudBlock,
  mapGetYandexCloudEnv,
  mapGetYandexCloudFolders,
  mapGetYandexCloudRoles,
} from '@/entities/templates';
import { Select } from '@/shared/api';

export const useGetYandexCloudBlock = () => {
  return useQuery<GetYandexCloudBlock, Error, Select[]>({
    queryKey: ['getYandexCloudBlock'],
    queryFn: getYandexCloudBlock,
    refetchOnWindowFocus: false,
    retry: 2,
    select: mapGetYandexCloudBlock,
  });
};

export const useGetYandexCloudEnv = () => {
  return useQuery<GetYandexCloudEnv, Error, Select[]>({
    queryKey: ['getYandexCloudEnv'],
    queryFn: getYandexCloudEnv,
    refetchOnWindowFocus: false,
    retry: 2,
    select: mapGetYandexCloudEnv,
  });
};

export const useGetYandexCloudFolders = () => {
  return useQuery<GetYandexCloudFolders, Error, Select[]>({
    queryKey: ['getYandexCloudFolders'],
    queryFn: getYandexCloudFolders,
    refetchOnWindowFocus: false,
    retry: 2,
    select: mapGetYandexCloudFolders,
  });
};

export const useGetYandexCloudRoles = () => {
  return useQuery<GetYandexCloudRoles, Error, Select[]>({
    queryKey: ['getYandexCloudRoles'],
    queryFn: getYandexCloudRoles,
    refetchOnWindowFocus: false,
    retry: 2,
    select: mapGetYandexCloudRoles,
  });
};
