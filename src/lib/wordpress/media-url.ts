export function isWordPressMediaUrl(value: string, origin: string | undefined) {
  if (
    !/^https?:\/\//iu.test(value) ||
    /[\\\s]/u.test(value) ||
    !URL.canParse(value)
  )
    return false;
  const url = new URL(value);
  return (
    url.origin === origin &&
    url.pathname.startsWith("/wp-content/uploads/") &&
    !url.username &&
    !url.password &&
    !url.search
  );
}
