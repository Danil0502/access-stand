import React from 'react';
import Link from 'next/link';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  BreadcrumbPage,
  BreadcrumbEllipsis,
} from '@/shared/ui/components/breadcrumb';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/components/dropdown-menu';

import { getTitle, useBreadcrumbsData } from '@/entities/general';
import { Card, CardContent } from '@/shared/ui/components/card';

export function WidgetBreadcrumb() {
  const {
    segments,
    hasBreadcrumbs,
    paths,
    showDropdown,
    firstSegment,
    lastTwoSegments,
    middleSegments,
  } = useBreadcrumbsData();

  if (!hasBreadcrumbs) return null;

  const getSegmentTitle = (segment: string, index: number) => {
    const pathSegments = segments.slice(0, index + 1);
    return getTitle(segment, pathSegments);
  };

  return (
    <Card className="py-4">
      <CardContent>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem key="home">
              <BreadcrumbLink asChild>
                <Link href="/">Главная</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            {showDropdown ? (
              <>
                <BreadcrumbItem key={firstSegment}>
                  <BreadcrumbLink asChild>
                    <Link href={paths[0]}>{getSegmentTitle(firstSegment, 0)}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>

                <BreadcrumbSeparator />

                <BreadcrumbItem>
                  <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center gap-1">
                      <BreadcrumbEllipsis className="size-4" />
                      <span className="sr-only">Toggle menu</span>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      {middleSegments.map((segment, idx) => {
                        const path = '/' + segments.slice(0, idx + 2).join('/');
                        return (
                          <DropdownMenuItem asChild key={segment}>
                            <Link href={path}>{getTitle(segment)}</Link>
                          </DropdownMenuItem>
                        );
                      })}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </BreadcrumbItem>

                <BreadcrumbSeparator />

                {lastTwoSegments.map((segment, idx) => {
                  const isLast = idx === lastTwoSegments.length - 1;
                  const pathIndex = segments.length - 2 + idx;
                  return (
                    <React.Fragment key={segment}>
                      <BreadcrumbItem>
                        {isLast ? (
                          <BreadcrumbPage>{getSegmentTitle(segment, pathIndex)}</BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink asChild>
                            <Link href={paths[pathIndex]}>
                              {getSegmentTitle(segment, pathIndex)}
                            </Link>
                          </BreadcrumbLink>
                        )}
                      </BreadcrumbItem>
                      {idx !== lastTwoSegments.length - 1 && <BreadcrumbSeparator />}
                    </React.Fragment>
                  );
                })}
              </>
            ) : (
              segments.map((segment, idx) => {
                const isLast = idx === segments.length - 1;
                return (
                  <React.Fragment key={segment}>
                    <BreadcrumbItem>
                      {isLast ? (
                        <BreadcrumbPage>{getSegmentTitle(segment, idx)}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink asChild>
                          <Link href={paths[idx]}>{getSegmentTitle(segment, idx)}</Link>
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {idx !== segments.length - 1 && <BreadcrumbSeparator />}
                  </React.Fragment>
                );
              })
            )}
          </BreadcrumbList>
        </Breadcrumb>
      </CardContent>
    </Card>
  );
}
