export function hasDevtoolsAccess(userRoles: string[]): boolean {
  return userRoles.includes('access_okud') || userRoles.includes('access_admin');
}
