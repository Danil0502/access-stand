import { useQuery } from '@tanstack/react-query';
import {
  getHadoopSchemas,
  getHadoopTablesBySchemaID,
  GetHadoopSchemas,
  GetHadoopTablesBySchemaID,
  mapGetHadoopSchemas,
  mapGetHadoopTableById,
} from '@/entities/templates';
import { Select } from '@/shared/api';

export const useGetHadoopSchemas = () =>
  useQuery<GetHadoopSchemas, Error, Select[]>({
    queryKey: ['useGetHadoopSchemas'],
    queryFn: getHadoopSchemas,
    refetchOnWindowFocus: false,
    enabled: true,
    retry: 2,
    select: mapGetHadoopSchemas,
  });

export const useGetHadoopTablesBySchemaId = (schemaId?: string) =>
  useQuery<GetHadoopTablesBySchemaID, Error, Select[]>({
    queryKey: ['getHadoopTablesBySchemaID', schemaId],
    queryFn: () => getHadoopTablesBySchemaID(schemaId),
    refetchOnWindowFocus: false,
    enabled: !!schemaId,
    retry: 2,
    select: mapGetHadoopTableById,
  });
