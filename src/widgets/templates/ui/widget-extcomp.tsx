// 'use client';

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/shared/ui/components/card';
// import {
//   Tabs,
//   TabsContent,
//   TabsList,
//   TabsTrigger,
// } from '@/shared/ui/components/tabs';

// import { WidgetTitle } from '@/widgets/templates';

// import FeatureExtcompCreateAccess from '@/features/templates/extcomp/ui/feature-create-access';
// import FeatureExtcompProlongAccess from '@/features/templates/extcomp/ui/feature-prolong-access';
// import FeatureExtcompModifyAccess from '@/features/templates/extcomp/ui/feature-modify-access';
// import FeatureExtcompDeleteAccess from '@/features/templates/extcomp/ui/feature-delete-access';
// import FeatureExtcompResetPassword from '@/features/templates/extcomp/ui/feature-reset-password';
// import FeatureExtcompResetPkiQr from '@/features/templates/extcomp/ui/feature-reset-pki-qr';

// const tabs = [
//   {
//     value: 'create',
//     label: 'Первичный доступ',
//     content: <FeatureExtcompCreateAccess />,
//   },
//   {
//     value: 'prolong',
//     label: 'Продление',
//     content: <FeatureExtcompProlongAccess />,
//   },
//   {
//     value: 'modify',
//     label: 'Изменение',
//     content: <FeatureExtcompModifyAccess />,
//   },
//   {
//     value: 'delete',
//     label: 'Блокировка',
//     content: <FeatureExtcompDeleteAccess />,
//   },
//   {
//     value: 'reset-password',
//     label: 'Сброс пароля',
//     content: <FeatureExtcompResetPassword />,
//   },
//   {
//     value: 'reset-pki-qr',
//     label: 'Сброс PKI QR',
//     content: <FeatureExtcompResetPkiQr />,
//   },
// ];

// export const WidgetExtcomp = ({ description, title }: WidgetTitle) => (
//   <Card>
//     <CardHeader>
//       {title && <CardTitle>{title}</CardTitle>}
//       {description && <CardDescription>{description}</CardDescription>}
//     </CardHeader>

//     <CardContent>
//       <Tabs defaultValue="create" className="w-full">
//         <TabsList className="grid h-auto w-full grid-cols-2 lg:grid-cols-6">
//           {tabs.map((tab) => (
//             <TabsTrigger
//               key={tab.value}
//               value={tab.value}
//               className="w-full"
//             >
//               {tab.label}
//             </TabsTrigger>
//           ))}
//         </TabsList>

//         {tabs.map((tab) => (
//           <TabsContent key={tab.value} value={tab.value} className="mt-6">
//             {tab.content}
//           </TabsContent>
//         ))}
//       </Tabs>
//     </CardContent>
//   </Card>
// );