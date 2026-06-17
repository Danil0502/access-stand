// 'use client';

// import React from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/components/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/components/tabs';
// import FeatureAclNewProject from '@/features/templates/acl-git/ui/feature-acl-new-project';
// import FeatureAclAddInProject from '@/features/templates/acl-git/ui/feature-acl-add-in-project';
// import { WidgetTitle } from '@/widgets/templates';

// type Props = WidgetTitle & { defaultTab?: 'new' | 'add'; keepAlive?: boolean };

// export const WidgetAclGit: React.FC<Props> = ({
//                                                   title = 'ACL (Git)',
//                                                   description = 'Создание нового проекта и добавление в существующий',
//                                                   defaultTab = 'new',
//                                                   keepAlive = false,
//                                               }) => {
//     const fm = keepAlive ? (true as const) : undefined;

//     return (
//         <Card>
//             <CardHeader className="pb-3">
//                 {title && <CardTitle>{title}</CardTitle>}
//                 {description && <CardDescription>{description}</CardDescription>}
//             </CardHeader>
//             <CardContent className="pt-0">
//                 <Tabs defaultValue={defaultTab} className="w-full">
//                     <TabsList className="mb-3">
//                         <TabsTrigger value="new">Новый проект</TabsTrigger>
//                         <TabsTrigger value="add">Добавить в проект</TabsTrigger>
//                     </TabsList>

//                     <TabsContent value="new" forceMount={fm} className="mt-0">
//                         <FeatureAclNewProject />
//                     </TabsContent>
//                     <TabsContent value="add" forceMount={fm} className="mt-0">
//                         <FeatureAclAddInProject />
//                     </TabsContent>
//                 </Tabs>
//             </CardContent>
//         </Card>
//     );
// };
