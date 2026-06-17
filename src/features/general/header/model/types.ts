import { GetTasksFilterParamsFilter } from '@/entities/tasks/model/types';

export type Mode = 'default' | 'task' | 'approvals' | 'all-task';

export interface SearchHeader {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

export interface TaskFilterState {
  filter: GetTasksFilterParamsFilter;
  setFilter: (f: GetTasksFilterParamsFilter) => void;
  setPageFilter: (page: number) => void;
  resetFilter: () => void;
  resetTrigger: boolean;
  hasActiveFilters: () => boolean;
}
