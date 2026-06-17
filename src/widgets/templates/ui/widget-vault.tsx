// 'use client';

// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/shared/ui/components/card';
// import { WidgetTitle } from '@/widgets/templates';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/components/tabs';
// import { FeatureVaultK8sCreate, FeatureVaultStandaloneCreate } from '@/features/templates/vault';

// const tabs = [
//   {
//     name: 'standalone',
//     value: 'remove',
//     content: <FeatureVaultStandaloneCreate />,
//   },
//   {
//     name: 'k8s',
//     value: 'grant',
//     content: <FeatureVaultK8sCreate />,
//   },
// ];

// export const WidgetVault = ({ description, title }: WidgetTitle) => (
//   <Tabs defaultValue={tabs[0].value}>
//     <Card>
//       <CardHeader>
//         {title && <CardTitle>{title}</CardTitle>}
//         {description && <CardDescription>{description}</CardDescription>}
//         <CardAction>
//           <TabsList>
//             {tabs.map((tab) => (
//               <TabsTrigger key={tab.value} value={tab.value}>
//                 {tab.name}
//               </TabsTrigger>
//             ))}
//           </TabsList>
//         </CardAction>
//       </CardHeader>
//       <CardContent>
//         {tabs.map((tab) => (
//           <TabsContent key={tab.value} value={tab.value}>
//             {tab.content}
//           </TabsContent>
//         ))}
//       </CardContent>
//     </Card>
//   </Tabs>
// );
