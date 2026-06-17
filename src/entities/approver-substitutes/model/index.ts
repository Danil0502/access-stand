export type ApproverSubstituteUserDTO = {
  id?: number;
  full_name?: string | null;
  fullName?: string | null;
  fullname?: string | null;
  email?: string | null;
  login?: string | null;
};

export type ApproverSubstituteItemDTO = {
  id: number;
  blacklisted_user_id: number;
  substitute_user_id: number | null;
  blacklisted_user?: ApproverSubstituteUserDTO | null;
  substitute_user?: ApproverSubstituteUserDTO | null;
};

export type ApproverSubstituteUser = {
  id: number;
  fullName: string;
  email: string | null;
  login: string | null;
};

export type ApproverSubstituteItem = {
  id: number;
  blacklistedUserId: number;
  substituteUserId: number | null;
  blacklistedUser: ApproverSubstituteUser | null;
  substituteUser: ApproverSubstituteUser | null;
};

export type GetApproverSubstitutesDTO = {
  status: string;
  data: ApproverSubstituteItemDTO[];
};

export type GetApproverSubstituteByIdDTO = {
  status: string;
  data: ApproverSubstituteItemDTO;
};

export type GetApproverSubstitutes = {
  status: string;
  data: ApproverSubstituteItem[];
};

export type GetApproverSubstituteById = {
  status: string;
  data: ApproverSubstituteItem;
};

export type PostApproverSubstituteParams = {
  blacklisted_user_id: number;
  substitute_user_id: number | null;
};

export type PutApproverSubstituteParams = {
  id: number;
  substitute_user_id: number | null;
};

export type ApproverSubstituteMutationResponse = {
  status: string;
  message?: string;
  data?: string;
};