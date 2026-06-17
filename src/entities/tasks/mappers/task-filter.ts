import { GetTasksFilter, GetTasksFilterAction, GetTasksFiltersTemplateId } from '@/entities/tasks';
import { ISelect } from '@/shared/api';

export const mapGetTasksFilterStatus = (status: GetTasksFilter['status']): ISelect[] =>
  Object.values(status).map((s) => ({
    label: s.label,
    value: s.value,
  }));

export const mapGetTasksFilterActions = (actions: GetTasksFilterAction[]): ISelect[] =>
  actions.map((action) => ({
    label: action.name,
    value: action.id,
  }));

export const mapGetTasksFilterTemplates = (templates: GetTasksFiltersTemplateId[]): ISelect[] =>
  templates.map((template) => ({
    label: template.label,
    value: template.value,
  }));
