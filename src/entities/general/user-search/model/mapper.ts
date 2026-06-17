import { GetExtcompUser } from '@/entities/templates';
import { GetApprovers, GetUsers, UnifiedUser } from './types';
import { createHash } from '@/shared/lib/create-hash';
import { ExtcompCompanyListItem, ExtcompEmployeeListItem } from '@/entities/services';

export const useGetUsersSearchApproverMapper = (user: GetApprovers): UnifiedUser => ({
  id: user.id,
  fullname: user.user.fullName,
  email: user.user.email,
  login: user.user.login ?? undefined,
  photo: user.user.avatar ?? undefined,
  position: user.user.position,
  manager: user.user.managerEmail ?? undefined,
  department: user.user.structsFullName,
});

export const useGetUsersSearchMainMapper = (user: GetUsers): UnifiedUser => ({
  id: user.id ?? createHash(user.email),
  fullname: user.fullname,
  email: user.email,
  login: user.login ?? undefined,
  photo: user.photo ?? undefined,
  position: user.position,
  manager: user.manager ?? undefined,
  department: user.struct ?? undefined,
});

export const useGetExtcompUsersSearchMapper = (user: GetExtcompUser): UnifiedUser => ({
  id: createHash(user.login),
  fullname: user.full_name,
  email: user.email,
  photo: undefined,
  position: user.phone ?? undefined,
  department: user.company_name,
  login: user.login,
});

export const mapExtcompEmployeesToUnifiedUsers = (
  employees: ExtcompEmployeeListItem[],
): UnifiedUser[] => {
  return employees
    .filter((employee) => employee.email || employee.login)
    .map((employee, index) => ({
      id: createHash(employee.login ?? employee.email ?? `employee-${index}`),
      fullname: employee.full_name ?? employee.email ?? employee.login ?? 'Без ФИО',
      email: employee.email ?? '',
      login: employee.login ?? undefined,
      photo: undefined,
      department: employee.company_name ?? undefined,
    }));
};

export const mapExtcompCompaniesToUnifiedUsers = (
  companies: ExtcompCompanyListItem[],
): UnifiedUser[] => {
  return companies.map((company) => ({
    id: company.id,
    fullname: company.name,
    email: company.inn,
    login: String(company.id),
    photo: undefined,
    department: company.projects.join(', ') || undefined,
    manager: company.business_partner?.full_name,
  }));
};