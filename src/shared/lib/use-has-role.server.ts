// import { getUserServer } from '@/shared/lib/get-user.server';

// export async function hasRoleServer(roles: string | string[]): Promise<boolean> {
//   const user = await getUserServer();
//   if (!user) return false;

//   const required = Array.isArray(roles) ? roles : [roles];
//   return user.roles.some((r: string) => required.includes(r));
// }
