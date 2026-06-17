// 'use client';

// import { usePathname, useRouter } from 'next/navigation';
// import { Button } from '@/shared/ui/components/button';
// import {
//   Select,
//   SelectTrigger,
//   SelectValue,
//   SelectContent,
//   SelectItem,
// } from '@/shared/ui/components/select';
// import { useAllTaskFilter } from '@/shared/lib/use-user-task-filter';
// import { DatePicker } from '@/shared/ui/components/date-picker';
// import { Trash2 } from 'lucide-react';
// import { useGetTasksFilter } from '@/features/tasks';
// import { Skeleton } from '@/shared/ui/components/skeleton';
// import { SelectSearch } from '@/shared/ui/components/select-search';
// import { GetSearchUsersParams, Search, useGetUsers, UnifiedUser } from '@/entities/general';
// import { useEffect, useState } from 'react';
// import { GetTasksFilterParamsFilter } from '@/entities/tasks';

// interface Props {
//   onClose?: () => void;
// }

// export function FeatureTasksAllSearch({ onClose }: Props) {
//   const router = useRouter();
//   const pathname = usePathname();
//   const { filter: globalFilter, setFilter, resetFilter, resetTrigger } = useAllTaskFilter();

//   const { data: filters, isLoading: filtersLoading, isError: filtersError } = useGetTasksFilter();

//   const [localFilter, setLocalFilter] = useState<GetTasksFilterParamsFilter>(globalFilter);
//   const [isFilterReady, setIsFilterReady] = useState(false);

//   useEffect(() => {
//     if (globalFilter) {
//       setLocalFilter(globalFilter);
//       setIsFilterReady(true);
//     }
//   }, [globalFilter]);

//   const handleChange = (
//     key: keyof GetTasksFilterParamsFilter,
//     value: string | number | (string | number)[] | UnifiedUser | undefined | null
//   ) => {
//     setLocalFilter((prev) => ({ ...prev, [key]: value || undefined }));
//   };

//   const handleApply = () => {
//     setFilter(localFilter);
//     if (pathname !== '/admin/tasks') router.push('/admin/tasks');
//     if (onClose) onClose();
//   };

//   return (
//     <div className="w-full space-y-3">
//       <div className="flex gap-2">
//         <div className="flex-1 flex items-center gap-2">
//           {filters && !filtersLoading && (
//             <>
//               <Select
//                 value={localFilter.status || ''}
//                 onValueChange={(v) => handleChange('status', v)}
//               >
//                 <SelectTrigger className="flex-1 justify-between">
//                   <SelectValue placeholder="Статус" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {filters?.statuses?.map((item) => (
//                     <SelectItem key={item.value} value={item.value.toString()}>
//                       {item.label}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//               {localFilter.status && (
//                 <Button
//                   size={'icon'}
//                   variant="outline"
//                   type="button"
//                   onClick={() => handleChange('status', '')}
//                 >
//                   <Trash2 />
//                 </Button>
//               )}
//             </>
//           )}
//           {filtersLoading && !filtersError && <Skeleton className="w-full h-9" />}
//         </div>

//         <div className="flex-1 flex items-center gap-2">
//           <Select
//             value={localFilter.sort_order || ''}
//             onValueChange={(v) => handleChange('sort_order', v)}
//           >
//             <SelectTrigger className="flex-1 justify-between">
//               <SelectValue placeholder="Сортировка по" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="desc">Убыванию</SelectItem>
//               <SelectItem value="asc">Возрастанию</SelectItem>
//             </SelectContent>
//           </Select>
//           {localFilter.sort_order && (
//             <Button
//               size={'icon'}
//               variant="outline"
//               type="button"
//               onClick={() => handleChange('sort_order', '')}
//             >
//               <Trash2 />
//             </Button>
//           )}
//         </div>
//       </div>

//       <div className="space-y-2">
//         <div className="flex-1 flex items-center gap-2">
//           {filters && (
//             <SelectSearch
//               isLoading={filtersLoading}
//               isError={filtersError}
//               value={localFilter.templateId}
//               onChange={(v) => handleChange('templateId', v)}
//               options={filters.templates}
//               modal={true}
//             />
//           )}
//           {filtersLoading && !filtersError && <Skeleton className="w-full h-9" />}
//         </div>
//       </div>

//       <div className="flex gap-2">
//         <div className="flex-1 space-y-2">
//           <DatePicker
//             value={localFilter.dateFrom ?? ''}
//             onChange={(val) => handleChange('dateFrom', val || '')}
//             availableDaysAgo={1090}
//             availableDaysAhead={0}
//             withText={true}
//             textButton={'От даты'}
//           />
//         </div>
//         <div className="flex-1 space-y-2">
//           <DatePicker
//             value={localFilter.dateTo ?? ''}
//             onChange={(val) => handleChange('dateTo', val || '')}
//             availableDaysAgo={1090}
//             availableDaysAhead={0}
//             withText={true}
//             textButton={'По дату'}
//           />
//         </div>
//       </div>

//       {isFilterReady && (
//         <div className="space-y-2">
//           <Search
//             useSearchHook={useGetUsers}
//             params={{} as GetSearchUsersParams}
//             mode="single"
//             valueTransformer={(users) => users}
//             onChange={(users) => handleChange('sender', users[0])}
//             buttonSearch={true}
//             placeholder="Инициатор"
//             initialSelected={
//               resetTrigger
//                 ? undefined
//                 : localFilter.sender
//                   ? [{ ...localFilter.sender }]
//                   : undefined
//             }
//             resetTrigger={resetTrigger}
//             withPosition={false}
//           />
//         </div>
//       )}

//       {isFilterReady && (
//         <div className="space-y-2">
//           <Search
//             useSearchHook={useGetUsers}
//             params={{} as GetSearchUsersParams}
//             mode="single"
//             valueTransformer={(users) => users}
//             onChange={(users) => handleChange('user', users[0])}
//             buttonSearch={true}
//             placeholder="Пользователь"
//             initialSelected={
//               resetTrigger ? undefined : localFilter.user ? [{ ...localFilter.user }] : undefined
//             }
//             resetTrigger={resetTrigger}
//             withPosition={false}
//           />
//         </div>
//       )}

//       <div className="flex gap-2">
//         <Button className="flex-1" variant="outline" onClick={() => resetFilter()}>
//           <Trash2 /> Очистить все
//         </Button>
//         <Button className="flex-1" onClick={handleApply}>
//           Применить фильтр
//         </Button>
//       </div>
//     </div>
//   );
// }
