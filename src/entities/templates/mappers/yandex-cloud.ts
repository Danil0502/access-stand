import {
  GetYandexCloudBlock,
  GetYandexCloudEnv,
  GetYandexCloudFolders,
  GetYandexCloudRoles,
} from '@/entities/templates';
import { Select } from '@/shared/api';

export const mapGetYandexCloudRoles = (data: GetYandexCloudRoles): Select[] => {
  return data.data.map((role) => ({
    label: role.name + ` ` + `(${role.tech_name})`,
    value: role.id,
  }));
};

export const mapGetYandexCloudFolders = (data: GetYandexCloudFolders): Select[] => {
  return data.data.map((folder) => ({
    label: folder.folder,
    value: folder.folder,
  }));
};

export const mapGetYandexCloudEnv = (data: GetYandexCloudEnv): Select[] => {
  return data.data.map((env) => ({
    label: env.name,
    value: env.id,
  }));
};

export const mapGetYandexCloudBlock = (data: GetYandexCloudBlock): Select[] => {
  return data.data.map((block) => ({
    label: block.name,
    value: block.tech_name,
  }));
};
