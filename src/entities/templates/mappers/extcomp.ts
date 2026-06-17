import { Select } from '@/shared/api';

import {
  ExtcompAccessState,
  ExtcompAccessTechName,
  ExtcompAccessType,
  GetExtcompApproverSearchResponse,
  GetExtcompCompanySearchResponse,
  GetExtcompProjectsResponse,
  GetExtcompUserSearchResponse,
} from '../index';

import type { UnifiedUser } from '@/entities/general';

export type ExtcompUnifiedUser = UnifiedUser & {
  login: string;
  phone: string;
  company_name: string;
};

export const mapExtcompAccessTypesToSelect = (
  data: ExtcompAccessType[],
): Select[] => {
  return data.map((item) => ({
    label: item.name,
    value: item.tech_name,
  }));
};

export const mapExtcompProjectsToSelect = (
  data: GetExtcompProjectsResponse,
): Select[] => {
  return data.map((project) => ({
    label: project.name,
    value: project.id,
  }));
};

export const mapExtcompCompanySearchToSelect = (
  data: GetExtcompCompanySearchResponse,
): Select[] => {
  return data.suggestions.map((item) => ({
    label: `${item.value} — ИНН ${item.data.inn}`,
    value: item.data.inn,
  }));
};

export const mapExtcompUserSearchToSelect = (
  data: GetExtcompUserSearchResponse,
): Select[] => {
  return data.data.map((user) => ({
    label: `${user.full_name} — ${user.login ?? 'без логина'} — ${user.email}`,
    value: user.login ?? user.email,
  }));
};

export const mapExtcompApproverSearchToSelect = (
  data: GetExtcompApproverSearchResponse,
): Select[] => {
  return data.data.map((user) => ({
    label: `${user.full_name} — ${user.login}`,
    value: user.login,
  }));
};

export const createEmptyExtcompAccessState = (): ExtcompAccessState => ({
  SAP_CITRIX: false,
  CITRIX: false,
  VPN: false,
  CORP_NETWORK: false,
  CORP_EMAIL: false,
});

export const createExtcompAccessStateFromKeys = (
  keys: ExtcompAccessTechName[],
): ExtcompAccessState => {
  const access = createEmptyExtcompAccessState();

  keys.forEach((key) => {
    access[key] = true;
  });

  if (access.SAP_CITRIX) {
    access.CITRIX = false;
    access.VPN = false;
    access.CORP_NETWORK = false;
    access.CORP_EMAIL = false;
  }

  return access;
};

export const mapExtcompAccessStateToKeys = (
  access: ExtcompAccessState,
): ExtcompAccessTechName[] => {
  return Object.entries(access)
    .filter(([, value]) => value)
    .map(([key]) => key as ExtcompAccessTechName);
};