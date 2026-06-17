// 'use client';

// import React from 'react';
// import {
//     Card, CardContent, CardDescription, CardHeader, CardTitle,
// } from '@/shared/ui/components/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/components/tabs';
// import { WidgetTitle } from '@/widgets/templates';
// import FeatureVpnAccessTemplate from "@/features/templates/vpn/ui/feature-access-vpn";
// import FeatureVpnProlongationTemplate from "@/features/templates/vpn/ui/feature-vpn-prolongation";
// import FeatureVpnCloseTemplate from "@/features/templates/vpn/ui/feature-vpn-close";

// type WidgetVpnProps = WidgetTitle & {
//     defaultTab?: 'access' | 'prolongation' | 'close';
//     keepAlive?: boolean;
// };

// export const WidgetVpn: React.FC<WidgetVpnProps> = ({
//                                                         title = 'Доступ к VPN',
//                                                         description = 'Создание, продление и закрытие доступа',
//                                                         defaultTab = 'access',
//                                                         keepAlive = false,
//                                                     }) => {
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
//                         <TabsTrigger value="access">Новый доступ</TabsTrigger>
//                         <TabsTrigger value="prolongation">Пролонгация</TabsTrigger>
//                         <TabsTrigger value="close">Закрытие</TabsTrigger>
//                     </TabsList>

//                     <TabsContent value="access" forceMount={fm} className="mt-0">
//                         <FeatureVpnAccessTemplate />
//                     </TabsContent>

//                     <TabsContent value="prolongation" forceMount={fm} className="mt-0">
//                         <FeatureVpnProlongationTemplate />
//                     </TabsContent>

//                     <TabsContent value="close" forceMount={fm} className="mt-0">
//                         <FeatureVpnCloseTemplate />
//                     </TabsContent>
//                 </Tabs>
//             </CardContent>
//         </Card>
//     );
// };
