import { Select } from '@/shared/api';
import { GetHadoopSchemas, GetHadoopTablesBySchemaID } from '@/entities/templates';

export const mapGetHadoopSchemas = (data: GetHadoopSchemas): Select[] =>
  data.data.map((schema) => ({
    value: schema.id,
    label: schema.name,
  }));

export const mapGetHadoopTableById = (data: GetHadoopTablesBySchemaID): Select[] =>
  data.data.map((table) => ({
    value: table.id,
    label: table.name,
  }));
