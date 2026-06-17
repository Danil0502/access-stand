import { create } from 'zustand';

interface MockStore {
  useMock: boolean;
  setUseMock: (value: boolean, roles?: string[]) => void;
  canUseMock: boolean;
  init: (roles: string[]) => void;
  currentRoles: string[];
}

const getInitialMock = (): boolean => {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('useMock') === 'true';
};

const isDev = process.env.NODE_ENV === 'development';

export const useMockStore = create<MockStore>((set, get) => ({
  useMock: false,
  canUseMock: isDev,
  currentRoles: [],

  init: (roles) => {
    const allowed = isDev || hasDevtoolsAccess(roles);
    const initialMock = allowed ? getInitialMock() : false;

    set({
      canUseMock: allowed,
      useMock: initialMock,
      currentRoles: roles,
    });

    if (!isDev) {
      console.log(
        `MockStore initialized - Roles: [${roles.join(', ')}], Access: ${allowed ? 'allowed' : 'denied'}`
      );
    }
  },

  setUseMock: (value, roles) => {
    const currentState = get();
    const rolesToCheck = roles || currentState.currentRoles;
    const allowed = isDev || hasDevtoolsAccess(rolesToCheck);

    if (!allowed) {
      console.warn('MockStore: Access denied. Requires access_okud or access_admin role.');
      return;
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('useMock', value.toString());
    }

    set({ useMock: value });

    if (!isDev) {
      console.log(`MockStore: Set useMock to ${value}`);
    }
  },
}));

function hasDevtoolsAccess(userRoles: string[]): boolean {
  return userRoles.includes('access_okud') || userRoles.includes('access_admin');
}
