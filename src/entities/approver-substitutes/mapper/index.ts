import {
  ApproverSubstituteItem,
  ApproverSubstituteItemDTO,
  ApproverSubstituteUser,
  ApproverSubstituteUserDTO,
  GetApproverSubstituteById,
  GetApproverSubstituteByIdDTO,
  GetApproverSubstitutes,
  GetApproverSubstitutesDTO,
} from '../index';

const mapUser = (
  user?: ApproverSubstituteUserDTO | null,
): ApproverSubstituteUser | null => {
  if (!user) return null;

  return {
    id: user.id ?? 0,
    fullName:
      user.full_name ??
      user.fullName ??
      user.fullname ??
      user.email ??
      '—',
    email: user.email ?? null,
    login: user.login ?? null,
  };
};

export const mapApproverSubstituteItem = (
  item: ApproverSubstituteItemDTO,
): ApproverSubstituteItem => {
  return {
    id: item.id,
    blacklistedUserId: item.blacklisted_user_id,
    substituteUserId: item.substitute_user_id,
    blacklistedUser: mapUser(item.blacklisted_user),
    substituteUser: mapUser(item.substitute_user),
  };
};

export const mapGetApproverSubstitutes = (
  response: GetApproverSubstitutesDTO,
): GetApproverSubstitutes => {
  return {
    status: response.status,
    data: response.data.map(mapApproverSubstituteItem),
  };
};

export const mapGetApproverSubstituteById = (
  response: GetApproverSubstituteByIdDTO,
): GetApproverSubstituteById => {
  return {
    status: response.status,
    data: mapApproverSubstituteItem(response.data),
  };
};