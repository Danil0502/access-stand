import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ALL_TASK_FILTER_KEY,
  MY_APPROVALS_FILTER_KEY,
  MY_TASK_FILTER_KEY,
  TaskFilterState,
} from '@/features/general';

function normalizeFilter<T extends Record<string, any>>(
  f: T,
  preservePage = false
): Record<string, any> {
  return Object.fromEntries(
    Object.entries(f).filter(([key, v]) => {
      // Всегда сохраняем page если preservePage = true
      if (preservePage && key === 'page') {
        return v !== undefined;
      }
      return v !== '' && v !== undefined && v !== null;
    })
  );
}

function hasActiveFiltersHelper(filter: Record<string, any>): boolean {
  // Исключаем page из проверки активных фильтров
  const filtersWithoutPage = Object.fromEntries(
    Object.entries(filter).filter(([key]) => key !== 'page')
  );
  return Object.values(filtersWithoutPage).some(Boolean);
}

export const useUserTaskFilter = create<TaskFilterState>()(
  persist(
    (set, get) => ({
      filter: {},
      resetTrigger: false,
      setFilter: (f) => set({ filter: normalizeFilter(f) }),
      setPageFilter: (page) => {
        const currentFilter = get().filter;
        set({ filter: normalizeFilter({ ...currentFilter, page }, true) });
      },
      resetFilter: () =>
        set({
          filter: {},
          resetTrigger: !get().resetTrigger,
        }),
      hasActiveFilters: () => hasActiveFiltersHelper(get().filter),
    }),
    {
      name: MY_TASK_FILTER_KEY,
      storage: {
        getItem: (name) => {
          const str = sessionStorage.getItem(name);
          if (!str) return null;

          try {
            const parsed = JSON.parse(str);
            if (parsed?.state?.filter) {
              parsed.state.filter = normalizeFilter(parsed.state.filter);
            }
            return parsed;
          } catch {
            return null;
          }
        },
        setItem: (name, value) => {
          const cleaned = {
            ...value,
            state: {
              ...value.state,
              filter: normalizeFilter(value.state.filter),
            },
          };
          sessionStorage.setItem(name, JSON.stringify(cleaned));
        },
        removeItem: (name) => sessionStorage.removeItem(name),
      },
    }
  )
);

export const useApprovalsTaskFilter = create<TaskFilterState>()(
  persist(
    (set, get) => ({
      filter: {},
      resetTrigger: false,
      setFilter: (f) => set({ filter: normalizeFilter(f) }),
      setPageFilter: (page) => {
        const currentFilter = get().filter;
        set({ filter: normalizeFilter({ ...currentFilter, page }, true) });
      },
      resetFilter: () =>
        set({
          filter: {},
          resetTrigger: !get().resetTrigger,
        }),
      hasActiveFilters: () => hasActiveFiltersHelper(get().filter),
    }),
    {
      name: MY_APPROVALS_FILTER_KEY,
      storage: {
        getItem: (name) => {
          const str = sessionStorage.getItem(name);
          if (!str) return null;

          try {
            const parsed = JSON.parse(str);
            if (parsed?.state?.filter) {
              parsed.state.filter = normalizeFilter(parsed.state.filter);
            }
            return parsed;
          } catch {
            return null;
          }
        },
        setItem: (name, value) => {
          const cleaned = {
            ...value,
            state: {
              ...value.state,
              filter: normalizeFilter(value.state.filter),
            },
          };
          sessionStorage.setItem(name, JSON.stringify(cleaned));
        },
        removeItem: (name) => sessionStorage.removeItem(name),
      },
    }
  )
);

export const useAllTaskFilter = create<TaskFilterState>()(
  persist(
    (set, get) => ({
      filter: {},
      resetTrigger: false,
      setFilter: (f) => set({ filter: normalizeFilter(f) }),
      setPageFilter: (page) => {
        const currentFilter = get().filter;
        set({ filter: normalizeFilter({ ...currentFilter, page }, true) });
      },
      resetFilter: () =>
        set({
          filter: {},
          resetTrigger: !get().resetTrigger,
        }),
      hasActiveFilters: () => hasActiveFiltersHelper(get().filter),
    }),
    {
      name: ALL_TASK_FILTER_KEY,
      storage: {
        getItem: (name) => {
          const str = sessionStorage.getItem(name);
          if (!str) return null;

          try {
            const parsed = JSON.parse(str);
            if (parsed?.state?.filter) {
              parsed.state.filter = normalizeFilter(parsed.state.filter);
            }
            return parsed;
          } catch {
            return null;
          }
        },
        setItem: (name, value) => {
          const cleaned = {
            ...value,
            state: {
              ...value.state,
              filter: normalizeFilter(value.state.filter),
            },
          };
          sessionStorage.setItem(name, JSON.stringify(cleaned));
        },
        removeItem: (name) => sessionStorage.removeItem(name),
      },
    }
  )
);
