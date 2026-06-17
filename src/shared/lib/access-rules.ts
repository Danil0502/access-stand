export const accessRules: {
  [pattern: string]: {
    type: 'public' | 'auth' | 'roles';
    roles?: string[];
  };
} = {
  '/admin/tasks': { type: 'roles', roles: ['access_admin', 'access_okud'] },
  '/admin': { type: 'roles', roles: ['access_admin'] },
  '/okud': { type: 'roles', roles: ['access_admin', 'access_okud'] },
  '/api/health': { type: 'public' },
};
