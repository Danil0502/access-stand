export function getValue<T>(obj: unknown, path: string, defaultValue?: T): T | undefined {
  if (!path || typeof obj !== 'object' || obj === null) return defaultValue;

  const keys = path.split('.');
  let result: unknown = obj;

  for (const key of keys) {
    if (typeof result !== 'object' || result === null || !(key in result)) {
      return defaultValue;
    }
    result = (result as Record<string, unknown>)[key];
  }

  return (result as T) ?? defaultValue;
}
