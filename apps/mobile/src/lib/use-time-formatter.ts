const formatterCache = new Map<string, Intl.RelativeTimeFormat>()

export function useTimeFormatter(
  locale = 'sv',
  options?: Intl.RelativeTimeFormatOptions,
): Intl.RelativeTimeFormat {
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

  const formatter = new Intl.RelativeTimeFormat(locale, options)

  formatterCache.set(cacheKey, formatter)
  return formatter
}
