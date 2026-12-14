/**
 * The unsaved-changes guard of the panel: which links and route changes ask
 * before they drop the draft. Whether the open service changed elsewhere is
 * `draft/revision.ts`.
 *
 * Spec: CFG-12.
 */

/**
 * Whether following a link asks first: only with unsaved changes, and only
 * when the link leaves the open service page within Home Assistant. Links to
 * other sites open in a new tab and keep the draft.
 */
export function guardsLink(
  href: string | null | undefined,
  options: { dirty: boolean; origin: string; currentPath: string; target?: string | null },
): boolean {
  if (!options.dirty || !href) return false;
  if (options.target && options.target !== "_self") return false;
  let url: URL;
  try {
    url = new URL(href, options.origin);
  } catch {
    return false;
  }
  if (url.origin !== options.origin) return false;
  return stripSlash(url.pathname) !== stripSlash(options.currentPath);
}

/** Whether a route change from one service page to another asks first. */
export function guardsRoute(dirty: boolean, fromService: string | null, toService: string | null): boolean {
  return dirty && fromService !== null && fromService !== toService;
}

function stripSlash(path: string): string {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}
