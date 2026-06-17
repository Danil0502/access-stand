import { TemplateSelectedUsers } from '@/entities/general';

export interface GetHadoopSchemas {
  success: boolean;
  data: GetHadoopTablesBySchemaData[];
}

export interface GetHadoopTablesBySchemaData {
  id: string;
  name: string;
}

export interface GetHadoopTablesBySchemaID {
  success: boolean;
  data: GetHadoopTablesBySchemaIDData[];
}

export interface GetHadoopTablesBySchemaIDData {
  id: string;
  name: string;
}

export interface postHadoopStoreParams {
  users: TemplateSelectedUsers[];
  schemas: { roleId: string }[];
  tables?: { roleId: string }[];
}
