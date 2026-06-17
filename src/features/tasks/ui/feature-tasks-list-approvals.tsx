// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/shared/ui/components/card';
// import { Button } from '@/shared/ui/components/button';
// import { cn } from '@/shared/ui/utils';
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from '@/shared/ui/components/tooltip';
// import { useGetTasksToApprovers } from '@/entities/tasks/hooks';
// import { EntityTaskStatus, EntityTaskMessageStatus } from '@/entities/tasks/ui';
// import { format } from 'date-fns';
// import { ru } from 'date-fns/locale';
// import { Skeleton } from '@/shared/ui/components/skeleton';
// import { EntityAlertDestructive } from '@/entities/general';
// import { useApprovalsTaskFilter } from '@/shared/lib/use-user-task-filter';
// import {
//   getPageFromUrl,
//   renderSummaryValue,
//   FeatureTasksDetailsDialog,
//   FeatureTaskApprove,
//   FeatureTaskReject,
// } from '@/features/tasks';
// import { FeatureTasksApproversDialog } from '@/features/tasks/ui/feature-tasks-approvers-dialog';
// import { FeatureTaskRejectWithComment } from '@/features/tasks/ui/feature-task-reject-with-comment';
// import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/components/alert';
// import { BrushCleaning } from 'lucide-react';

// export function FeatureTasksListApprovals() {
//   const { filter, setPageFilter } = useApprovalsTaskFilter();

//   const apiFilter = {
//     ...filter,
//     user: filter.user?.email,
//     sender: filter.sender?.email,
//   };
//   const { data, isLoading, isError, error } = useGetTasksToApprovers(apiFilter);

//   if (isLoading)
//     return (
//       <div className="space-y-4">
//         {[...Array(3)].map((_, idx) => (
//           <Card key={`skeleton-${idx}`}>
//             <CardContent>
//               <Skeleton className="h-24 w-full" />
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     );
//   if (isError || !data)
//     return <EntityAlertDestructive errorMessage={error?.message || 'Не найдено ни одной заявки'} />;

//   return (
//     <div className="space-y-4">
//       {data.data.length > 0 &&
//         data.data.map((task) => (
//           <Card
//             key={task.id}
//             className={cn(
//               'transition-colors py-4 gap-1',
//               task.contains_vip && 'border-yellow-500 bg-yellow-50 dark:bg-yellow-500/10'
//             )}
//           >
//             <CardHeader className="gap-1">
//               <div className="space-y-1">
//                 <CardTitle className="text-sm font-semibold">
//                   <span className="font-normal"> #{task.id}</span> {task.subject}
//                 </CardTitle>
//                 <CardDescription className="text-muted-foreground space-x-1">
//                   <span>
//                     {format(new Date(task.created_at), "dd.MM.yyyy 'в' HH:mm", {
//                       locale: ru,
//                     })}
//                   </span>
//                   <span>
//                     <EntityTaskStatus taskStatus={task.status} />
//                   </span>
//                   {task.message && task.status != 'completed' && (
//                     <span>
//                       <EntityTaskMessageStatus message={task.message} />
//                     </span>
//                   )}
//                 </CardDescription>
//               </div>
//               <CardAction className="space-x-2 flex items-center">
//                 <FeatureTasksDetailsDialog taskId={task.id} />
//                 <FeatureTasksApproversDialog taskId={task.id} />
//               </CardAction>
//             </CardHeader>

//             <CardContent>
//               <div className="grid sm:grid-cols-2">
//                 <TooltipProvider>
//                   <div className="text-sm">
//                     <span className="text-muted-foreground">Отправитель: </span>
//                     <Tooltip>
//                       <TooltipTrigger asChild>
//                         <span className="font-medium underline underline-offset-4 decoration-dotted cursor-help">
//                           {task.sender.fullName}
//                         </span>
//                       </TooltipTrigger>
//                       <TooltipContent>
//                         <div className="text-sm">
//                           <div>{task.sender.fullName}</div>
//                           <div className="text-xs">{task.sender.position}</div>
//                           <div className="text-xs">{task.sender.email}</div>
//                           <div className="text-xs">{task.sender.structsFullName}</div>
//                         </div>
//                       </TooltipContent>
//                     </Tooltip>
//                   </div>

//                   {task.approved_by && (
//                     <div className="text-sm">
//                       <span className="text-muted-foreground">Согласовал: </span>
//                       <Tooltip>
//                         <TooltipTrigger asChild>
//                           <span className="font-medium underline underline-offset-4 decoration-dotted cursor-help">
//                             {task.approved_by.fullName}
//                           </span>
//                         </TooltipTrigger>
//                         <TooltipContent>
//                           <div className="text-sm">
//                             <div>{task.approved_by.fullName}</div>
//                             <div className="text-xs">{task.approved_by.position}</div>
//                             <div className="text-xs">{task.approved_by.email}</div>
//                             <div className="text-xs">{task.approved_by.structsFullName}</div>
//                           </div>
//                         </TooltipContent>
//                       </Tooltip>
//                     </div>
//                   )}
//                 </TooltipProvider>
//               </div>

//               <div className="flex justify-center"></div>
//             </CardContent>

//             <CardContent className="gap-2 text-sm">
//               <div className="space-y-1">
//                 {task.omni_number && (
//                   <div>
//                     <span className="text-muted-foreground">№ SD:</span> {task.omni_number}
//                   </div>
//                 )}
//                 {task.summary.map((item, index) => (
//                   <div key={index}>
//                     <span className="text-muted-foreground">{item.label}: </span>
//                     {renderSummaryValue(item.value)}
//                   </div>
//                 ))}
//                 <div className="mt-2">
//                   {task.status === 'on_approval' ? (
//                     <div className="flex justify-between space-x-2">
//                       <div className="flex justify-start">
//                         <FeatureTaskRejectWithComment task_id={task.id} />
//                       </div>
//                       <div className="flex justify-end">
//                         <div className="me-2">
//                           <FeatureTaskApprove task_id={task.id} />
//                         </div>
//                         <div>
//                           <FeatureTaskReject task_id={task.id} />
//                         </div>
//                       </div>
//                     </div>
//                   ) : (
//                     <Alert>
//                       <AlertDescription>
//                         Согласование уже было обработано ранее, изменить статус обработанного
//                         согласования невозможно
//                       </AlertDescription>
//                     </Alert>
//                   )}
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         ))}

//       {data.data.length === 0 && (
//         <Alert>
//           <BrushCleaning className="size-4" />
//           <AlertTitle>Тут пусто</AlertTitle>
//           <AlertDescription>
//             К сожалению нам не удалось найти задачи по заданным критериям
//           </AlertDescription>
//         </Alert>
//       )}

//       {data.links && data.links.length > 1 && (
//         <div className="flex flex-wrap gap-2 justify-center pt-4">
//           {data.links.map((link, idx) => (
//             <Button
//               key={idx}
//               variant={link.active ? 'default' : 'outline'}
//               disabled={!link.url}
//               onClick={() => {
//                 if (link.url) {
//                   const page = getPageFromUrl(link.url);
//                   if (page !== undefined) {
//                     setPageFilter(page);
//                   }
//                 }
//               }}
//             >
//               {link.label}
//             </Button>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
