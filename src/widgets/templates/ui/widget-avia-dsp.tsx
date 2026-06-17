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
// import { FeatureAviaDspGrant, FeatureAviaDspRemove } from '@/features/templates/avia';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/components/tabs';

// const tabs = [
//   {
//     name: 'Выдача доступа',
//     value: 'grant',
//     content: <FeatureAviaDspGrant />,
//   },
//   {
//     name: 'Отзыв доступа',
//     value: 'remove',
//     content: <FeatureAviaDspRemove />,
//   },
// ];

// export const WidgetAviaDsp = ({ description, title }: WidgetTitle) => (
//   <Tabs defaultValue={tabs[0].value}>
//     <Card>
//       <CardHeader>
//         {title && <CardTitle>{title}</CardTitle>}
//         {description && <CardDescription>{description}</CardDescription>}
//         <CardAction>
//           <TabsList className="bg-background gap-1 border flex w-max">
//             {tabs.map((tab) => (
//               <TabsTrigger
//                 key={tab.value}
//                 value={tab.value}
//                 className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
//               >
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
