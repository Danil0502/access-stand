import { breadcrumbTitles, BreadcrumbConfig, BreadcrumbValue } from './config';

export function segmentToTitle(segment?: string): string {
  if (!segment) return '';
  return segment.replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

function getNestedTitle(segments: string[], config: BreadcrumbConfig): string | undefined {
  let current: BreadcrumbValue | BreadcrumbConfig = config;

  for (const segment of segments) {
    if (typeof current === 'string' || typeof current === 'function') {
      return undefined;
    }

    if (segment in current) {
      current = current[segment];
      continue;
    }

    const dynamicKey = Object.keys(current).find((key) => key.startsWith('[') && key.endsWith(']'));

    if (dynamicKey) {
      current = current[dynamicKey];
      continue;
    }

    if ('_' in current) {
      current = current['_'];
      continue;
    }

    return undefined;
  }

  if (typeof current === 'function') {
    return current(segments[segments.length - 1]);
  }

  if (typeof current === 'string') {
    return current;
  }

  return undefined;
}

export function getTitle(segment: string, fullPathSegments: string[] = []): string {
  if (fullPathSegments.length > 0) {
    const nestedTitle = getNestedTitle(fullPathSegments, breadcrumbTitles);
    if (nestedTitle) return nestedTitle;
  }

  const directMatch = breadcrumbTitles[segment];

  if (directMatch) {
    if (typeof directMatch === 'function') {
      return directMatch(segment);
    }
    if (typeof directMatch === 'string') {
      return directMatch;
    }
    if ('_' in directMatch) {
      const fallback = directMatch['_'];
      if (typeof fallback === 'string') return fallback;
      if (typeof fallback === 'function') return fallback(segment);
    }
  }

  const dynamicKey = Object.keys(breadcrumbTitles).find(
    (key) => key.startsWith('[') && key.endsWith(']')
  );

  if (dynamicKey) {
    const titleOrFunc = breadcrumbTitles[dynamicKey];
    if (typeof titleOrFunc === 'function') {
      return titleOrFunc(segment);
    }
    if (typeof titleOrFunc === 'string') {
      return titleOrFunc;
    }
  }

  return segmentToTitle(segment);
}
