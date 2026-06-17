import { Select } from '@/shared/api';
import { KibanaClusters, KibanaSpaces, KibanaClusterSelect } from '@/entities/templates';

const generateMaskFromIndex = (index: string): string => {
  const lastDashIndex = index.lastIndexOf('-');
  if (lastDashIndex === -1) return index;

  const prefix = index.substring(0, lastDashIndex + 1);
  const suffix = index.substring(lastDashIndex + 1);
  const maskedSuffix = suffix.replace(/[a-zA-Z0-9]/g, '*');

  return prefix + maskedSuffix;
};

export const mapGetKibanaIndexes = (data: string[]): Select[] => {
  const originalIndexes = data.map((index) => ({
    label: index,
    value: index,
  }));

  const maskSet = new Set<string>();
  const maskIndexes: Select[] = [];

  data.forEach((index) => {
    const mask = generateMaskFromIndex(index);
    if (mask !== index && !maskSet.has(mask)) {
      maskSet.add(mask);
      maskIndexes.push({
        label: mask,
        value: mask,
      });
    }
  });

  return [...originalIndexes, ...maskIndexes];
};

export const mapGetKibanaSpaces = (data: KibanaSpaces[]): Select[] =>
  data.map((space) => ({
    label: space.name,
    value: space.id,
  }));

export const mapGetKibanaClusters = (data: KibanaClusters): KibanaClusterSelect[] =>
  data.clusters.map((cluster) => ({
    label: cluster.name,
    value: cluster.id,
    tech_name: cluster.tech_name,
  }));
