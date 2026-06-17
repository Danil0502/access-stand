import React from 'react';
import { UseQueryResult } from '@tanstack/react-query';

export interface UserSearchProps<TParams extends object, TValue> {
  useSearchHook: (params: TParams) => UseQueryResult<UnifiedUser[] | undefined, Error>;
  params: TParams;
  mode?: 'single' | 'multiple';
  maxCount?: number;
  valueTransformer: (users: UnifiedUser[]) => TValue;
  onChange: (value: TValue) => void;
  renderSelectedUser?: (user: UnifiedUser, onRemove: (id: number) => void) => React.ReactNode;
  error?: boolean;
  buttonSearch?: boolean;
  textSearch?: string;
  textClear?: string;
  modal?: boolean;
  resetTrigger?: boolean;
  placeholder?: string;
  initialSelected?: UnifiedUser[];
  withPosition?: boolean;
  checkManager?: boolean;
}

export type UnifiedUser = {
  id: number;
  fullname: string;
  email: string;
  login?: string;
  photo: string | undefined;
  department?: string;
  manager?: string;
  position?: string;
};

// !!!НЕ ТРОГАТЬ!!!
// Все что выше - переиспользуется в entities для поиска (с целью маппинга под единый формат
// + возможность прокидывать через прпосы компоненты для отрисовки, когда нужно прокинуть что-то не дефолтное)

export interface GetUsers {
  id?: number;
  fullname: string;
  position?: string;
  email: string;
  struct?: string;
  manager?: string;
  photo?: string;
  login?: string;
}

export interface GetApprovers {
  id: number;
  description?: string | null;
  user: {
    id: number;
    autoCard?: number;
    pid?: number;
    fullName: string;
    position: string;
    email: string;
    firmName: string;
    prStructTreeFullName: string;
    structsFullName: string;
    managerEmail: string;
    login: string;
    avatar?: string;
    is_vip: boolean;
    is_it_department: boolean;
    approver_role?: string | null;
  };
}

export type GetSearchUsersParams = {
  query: string;
};

export type TemplateSelectedUsers = {
  email: string;
};
