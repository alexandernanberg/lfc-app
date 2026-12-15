const formatterCache = new Map<string, Intl.DateTimeFormat>()

export function useDateFormatter(
  locale = 'sv',
  options?: Intl.DateTimeFormatOptions,
): Intl.DateTimeFormat {
  const cacheKey =
    locale +
    (options
      ? Object.entries(options)
          .sort((a, b) => (a[0] < b[0] ? -1 : 1))
          .join()
      : '')

  const cached = formatterCache.get(cacheKey)
  if (cached) {
    return cached
  }

  const formatter = new Intl.DateTimeFormat(locale, options)

  formatterCache.set(cacheKey, formatter)
  return formatter
}
