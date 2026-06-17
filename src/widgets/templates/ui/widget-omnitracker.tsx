// 'use client';

// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/shared/ui/components/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/components/tabs';
// import {
//   FeatureOmnitrackerTabsDit,
//   FeatureOmnitrackerTabsOperu,
// } from '@/features/templates/omnitracker';
// import { WidgetTitle } from '@/widgets/templates';

// const tabs = [
//   {
//     name: 'Omnitracker ДИТ',
//     value: 'dit',
//     content: <FeatureOmnitrackerTabsDit />,
//   },
//   {
//     name: 'Omnitracker ОПЕРУ',
//     value: 'operu',
//     content: <FeatureOmnitrackerTabsOperu />,
//   },
// ];

// export const WidgetOmnitracker = ({ description, title }: WidgetTitle) => (
//   <Tabs defaultValue={tabs[0].value}>
//     <Card>
//       <CardHeader>
//         {title && <CardTitle>{title}</CardTitle>}
//         {description && <CardDescription>{description}</CardDescription>}
//         <CardAction>
//           <TabsList className="flex w-max">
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
