const formatterCache = new Map<string, Intl.NumberFormat>()

export function useNumberFormatter(
  locale = 'sv',
  options?: Intl.NumberFormatOptions,
): Intl.NumberFormat {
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

  const formatter = new Intl.NumberFormat(locale, options)

  formatterCache.set(cacheKey, formatter)
  return formatter
}
