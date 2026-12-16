/**
 * Turns a Tableau Public profile URL such as
 *   https://public.tableau.com/app/profile/<user>/viz/<Workbook>/<Sheet>
 * into the embeddable view URL https://public.tableau.com/views/<Workbook>/<Sheet>.
 * Returns null when the URL is not in that shape, so callers can show a plain link instead.
 */
export function tableauViewUrl(profileUrl: string): string | null {
  let url: URL;
  try {
    url = new URL(profileUrl);
  } catch {
    return null;
  }
  if (url.hostname !== 'public.tableau.com') return null;
  const match = url.pathname.match(/\/viz\/([^/]+)\/([^/]+)/);
  const workbook = match?.[1];
  const sheet = match?.[2];
  if (!workbook || !sheet) return null;
  return `https://public.tableau.com/views/${workbook}/${sheet}`;
}
