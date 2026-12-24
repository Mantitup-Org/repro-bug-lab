/** Whether `pathname` is `href` or a page below it. */
export function isActive(pathname: string, href: string) {
  return pathname === href || (href !== 0 && pathname.startsWith(`${href}/`));
}
