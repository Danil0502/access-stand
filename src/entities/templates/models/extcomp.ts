export type ExtcompAccessTechName =
  | 'SAP_CITRIX'
  | 'CITRIX'
  | 'VPN'
  | 'CORP_NETWORK'
  | 'CORP_EMAIL';

export type ExtcompContractStatus = 'active' | 'in_progress';

export type ExtcompTaskResponse = {
  status?: boolean | 'success' | 'false';
  message: string | string[] | { [key: string]: string }[];
  task_id: number;
  notification_sent?: boolean;
  warning?: string | null;
};

export type ExtcompSimpleTaskResponse = {
  task_id: number;
  status?: boolean | 'success' | 'false';
  message: string | string[] | { [key: string]: string }[];
};

export type ExtcompAccessType = {
  id: number;
  name: string;
  tech_name: ExtcompAccessTechName;
};

export type ExtcompAccessState = Record<ExtcompAccessTechName, boolean>;

export type ExtcompCompanySuggestion = {
  value: string;
  data: {
    inn: string;
    name: {
      short_with_opf: string;
    };
  };
};

export type GetExtcompCompanySearchResponse = {
  suggestions: ExtcompCompanySuggestion[];
};

export type ExtcompUserSearchItem = {
  full_name: string;
  email: string;
  phone: string;
  login: string | null;
  company_name: string;
  company_inn: string | null;
};

export type GetExtcompUserSearchResponse = {
  data: ExtcompUserSearchItem[];
  total: number;
};

export type ExtcompApproverSearchItem = {
  login: string;
  full_name: string;
  email: string;
};

export type GetExtcompApproverSearchResponse = {
  data: ExtcompApproverSearchItem[];
  total: number;
};

export type GetExtcompUserAccessParams = {
  login: string;
};

export type GetExtcompUserAccessResponse =
  | {
      found: true;
      access: ExtcompAccessState;
      granted_at: string;
    }
  | {
      found: false;
      access: null;
      granted_at?: never;
    };

export type ExtcompProject = {
  id: number;
  name: string;
};

export type GetExtcompProjectsResponse = ExtcompProject[];

export type PostExtcompProjectCreateParams = {
  name: string;
  approver_login: string;
};

export type PostExtcompProjectCreateResponse = {
  id: number;
  name: string;
  created: boolean;
};

export type PutExtcompProjectApproverParams = {
  id: number;
  approver_login: string;
};

export type PutExtcompProjectApproverResponse = {
  success: boolean;
};

export type ExtcompUserBase = {
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
};

export type ExtcompExistingUser = ExtcompUserBase & {
  login: string;
};

export type ExtcompContract = {
  status: ExtcompContractStatus; 
  expires_at?: string;
};

export type PostExtcompTaskCreateParams = {
  users: ExtcompUserBase[];
  contract: ExtcompContract;
  access: ExtcompAccessState;
};

export type PostExtcompTaskExtendParams = {
  user: ExtcompExistingUser;
  contract: ExtcompContract;
};

export type PostExtcompTaskModifyParams = {
  users: ExtcompExistingUser[];
  contract: ExtcompContract;
  access: ExtcompAccessState;
};

export type PostExtcompTaskBlockParams = {
  user: ExtcompExistingUser;
};

export type PostExtcompTaskResetPasswordParams = {
  user: ExtcompExistingUser;
};

export type PostExtcompTaskResetPkiQrParams = {
  user: ExtcompExistingUser;
};