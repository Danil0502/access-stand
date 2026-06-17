export function renderSummaryValue(value: any): string {
  if (Array.isArray(value)) {
    return value.map((v) => (typeof v === 'string' ? v : renderSummaryValue(v.value))).join(', ');
  }
  return String(value);
}

export function getPageFromUrl(url: string): number | undefined {
  const pageMatch = url.match(/page=(\d+)/);
  return pageMatch ? Number(pageMatch[1]) : undefined;
}
