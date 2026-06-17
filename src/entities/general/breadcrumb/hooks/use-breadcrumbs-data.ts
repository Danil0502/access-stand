'use client';

import { usePathname } from 'next/navigation';

export function useBreadcrumbsData() {
  const pathname = usePathname() || '';
  const segments = pathname.split('/').filter(Boolean);

  const hasBreadcrumbs = segments.length > 0;
  const paths = segments.map((_, i) => '/' + segments.slice(0, i + 1).join('/'));

  const showDropdown = segments.length >= 5;
  const firstSegment = segments[0];
  const lastTwoSegments = segments.slice(-2);
  const middleSegments = segments.slice(1, -2);

  return {
    pathname,
    segments,
    hasBreadcrumbs,
    paths,
    showDropdown,
    firstSegment,
    lastTwoSegments,
    middleSegments,
  };
}
