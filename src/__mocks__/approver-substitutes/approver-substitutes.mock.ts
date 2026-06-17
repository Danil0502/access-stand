import {
  ApproverSubstituteItemDTO,
  ApproverSubstituteMutationResponse,
  GetApproverSubstituteByIdDTO,
  GetApproverSubstitutesDTO,
  PostApproverSubstituteParams,
  PutApproverSubstituteParams,
} from '@/entities/approver-substitutes';

export const approverSubstitutesMock: ApproverSubstituteItemDTO[] = [
  {
    id: 1,
    blacklisted_user_id: 101,
    substitute_user_id: 201,
    blacklisted_user: {
      id: 101,
      full_name: 'Иванов Иван Иванович',
      email: 'ivanovii@alfastrah.ru',
      login: 'ivanovii',
    },
    substitute_user: {
      id: 201,
      full_name: 'Петров Петр Петрович',
      email: 'petrovpp@alfastrah.ru',
      login: 'petrovpp',
    },
  },
  {
    id: 2,
    blacklisted_user_id: 102,
    substitute_user_id: 202,
    blacklisted_user: {
      id: 102,
      full_name: 'Сидоров Алексей Николаевич',
      email: 'sidorovan@alfastrah.ru',
      login: 'sidorovan',
    },
    substitute_user: {
      id: 202,
      full_name: 'Кузнецова Мария Сергеевна',
      email: 'kuznetsovams@alfastrah.ru',
      login: 'kuznetsovams',
    },
  },
  {
    id: 3,
    blacklisted_user_id: 103,
    substitute_user_id: null,
    blacklisted_user: {
      id: 103,
      full_name: 'Смирнов Дмитрий Олегович',
      email: 'smirnovdo@alfastrah.ru',
      login: 'smirnovdo',
    },
    substitute_user: null,
  },
];

export const getApproverSubstitutesMock = (): GetApproverSubstitutesDTO => {
  return {
    status: 'success',
    data: approverSubstitutesMock,
  };
};

export const getApproverSubstituteByIdMock = (
  id: number,
): GetApproverSubstituteByIdDTO => {
  const item = approverSubstitutesMock.find((item) => item.id === id);

  return {
    status: 'success',
    data: item ?? approverSubstitutesMock[0],
  };
};

export const postApproverSubstituteMock = (
  params: PostApproverSubstituteParams,
): ApproverSubstituteMutationResponse => {
  return {
    status: 'success',
    message: 'Запись успешно создана',
    data: JSON.stringify(params),
  };
};

export const putApproverSubstituteMock = (
  params: PutApproverSubstituteParams,
): ApproverSubstituteMutationResponse => {
  return {
    status: 'success',
    message: 'Запись успешно обновлена',
    data: JSON.stringify(params),
  };
};

export const deleteApproverSubstituteMock = (
  id: number,
): ApproverSubstituteMutationResponse => {
  return {
    status: 'success',
    message: 'Запись успешно удалена',
    data: String(id),
  };
};