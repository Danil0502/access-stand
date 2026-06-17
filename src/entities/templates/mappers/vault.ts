import {
  GetVaultEnvironments,
  GetVaultNamespaces,
  GetVaultProjects,
  GetVaultRoles,
  GetVaultSections,
} from '@/entities/templates';
import { RolesEntity, Select } from '@/shared/api';

export const mapGetVaultSections = (data: GetVaultSections): RolesEntity[] =>
  data.sections.map((section) => ({
    id: section.id,
    title: section.name,
  }));

export const mapGetVaultProjects = (data: GetVaultProjects): Select[] =>
  data.teams.map((team) => ({
    value: team,
    label: team,
  }));

export const mapGetVaultNamespaces = (data: GetVaultNamespaces): Select[] =>
  data.namespaces.map((namespace) => ({
    value: namespace,
    label: namespace,
  }));

export const mapGetVaultRoles = (data: GetVaultRoles): Select[] =>
  data.roles.map((role) => ({
    value: role.id,
    label: role.name,
  }));

export const mapGetVaultEnvironments = (data: GetVaultEnvironments): Select[] =>
  data.environments.map((role) => ({
    value: role.id,
    label: role.name,
  }));
