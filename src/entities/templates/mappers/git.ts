import { GetGitGroupsTop, GetGitProjects, GetGitSubgroups } from '@/entities/templates';
import { Select } from '@/shared/api';

export const mapGetGitGroupsTop = (data: GetGitGroupsTop): Select[] =>
  data.data.map((groups) => ({
    label: groups.name,
    value: groups.id,
  }));

export const mapGetGitSubgroups = (data: GetGitSubgroups): Select[] =>
  data.data.map((subgroups) => ({
    label: subgroups.name,
    value: subgroups.id,
  }));

export const mapGetGitProjects = (data: GetGitProjects): Select[] =>
  data.data.map((project) => ({
    label: project.name,
    value: project.id,
  }));
