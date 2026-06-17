// import { useQuery } from '@tanstack/react-query';
// import { useMockStore } from '@/shared/lib';
// import {
//   GetOmnitrackerRolesById,
//   getOmnitrackerRolesById,
//   getOmnitrackerRolesOperu,
//   GetOmnitrackerRolesOperu,
//   GetOmnitrackerTimeTrackingMethods,
//   getOmnitrackerTimeTrackingMethods,
//   getOmnitrackerWorkGroupsType,
//   GetOmnitrackerWorkGroupsType,
//   mapGetOperuRolesMapper,
// } from '@/entities/templates';
// import { getGroupsTypeMock, getDefaultRolesMock } from '@/__mocks__/templates/omnitracker';
// import { Select } from '@/shared/api';

// export const useGetOmnitrackerTimeTrackingMethods = () => {
//   return useQuery<GetOmnitrackerTimeTrackingMethods, Error>({
//     queryKey: ['getOmnitrackerTimeTrackingMethods'],
//     queryFn: getOmnitrackerTimeTrackingMethods,
//     refetchOnWindowFocus: false,
//     enabled: true,
//     retry: 2,
//   });
// };

// export const useGetOmnitrackerWorkGroupsTypeDit = () => {
//   const useMock = useMockStore((state) => state.useMock);
//   return useQuery<GetOmnitrackerWorkGroupsType, Error>({
//     queryKey: ['getOmnitrackerWorkGroupsType'],
//     queryFn: useMock ? getGroupsTypeMock : getOmnitrackerWorkGroupsType,
//     refetchOnWindowFocus: false,
//     enabled: true,
//     retry: 2,
//     select: (response) => ({
//       ...response,
//       data: response.data.filter((item) => item.code !== 'operu'),
//     }),
//   });
// };

// export const useGetOmnitrackerWorkGroupsTypeOperu = () => {
//   const useMock = useMockStore((state) => state.useMock);
//   return useQuery<GetOmnitrackerWorkGroupsType, Error>({
//     queryKey: ['getOmnitrackerWorkGroupsType'],
//     queryFn: useMock ? getGroupsTypeMock : getOmnitrackerWorkGroupsType,
//     refetchOnWindowFocus: false,
//     enabled: true,
//     retry: 2,
//     select: (response) => ({
//       ...response,
//       data: response.data.filter((item) => item.code === 'operu'),
//     }),
//   });
// };

// export const useGetOmnitrackerRolesById = (id: number | null) => {
//   const useMock = useMockStore((state) => state.useMock);
//   return useQuery<GetOmnitrackerRolesById, Error>({
//     queryKey: ['getOmnitrackerRolesById', id],
//     queryFn: useMock
//       ? () => getDefaultRolesMock({ id: id! })
//       : () => getOmnitrackerRolesById({ id: id! }),
//     enabled: !!id,
//     refetchOnWindowFocus: false,
//     retry: 2,
//   });
// };

// export const useGetOmnitrackerRolesOperu = () => {
//   return useQuery<GetOmnitrackerRolesOperu, Error, Select[]>({
//     queryKey: ['getOmnitrackerRolesOperu'],
//     queryFn: getOmnitrackerRolesOperu,
//     refetchOnWindowFocus: false,
//     enabled: true,
//     retry: 2,
//     select: mapGetOperuRolesMapper,
//   });
// };
