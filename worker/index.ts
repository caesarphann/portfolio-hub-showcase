// Hub Worker (DECISIONS #20). Everything on the hub is still a static file, served straight from ./dist.
// The one exception: requests under /dashboards/<id>/live/ are handed to that project's own Worker through a
// service binding, so each dashboard keeps its own repo and deploy (#4) but shows at the hub's address.
//
// Adding a project needs no change here: add a service binding in wrangler.jsonc named after the project id
// in capitals with underscores (ecommerce-ops-dashboard -> ECOMMERCE_OPS_DASHBOARD), and build the project
// with BASE_PATH=/dashboards/<id>/live/.

/** The part of Cloudflare's Fetcher type this script uses (no extra type package needed). */
interface Fetcher {
  fetch(input: Request | URL | string, init?: RequestInit): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
  [binding: string]: unknown;
}

const LIVE = /^\/dashboards\/([a-z0-9-]+)\/live(\/.*)?$/;

/** ecommerce-ops-dashboard -> ECOMMERCE_OPS_DASHBOARD */
export function bindingName(id: string): string {
  return id.toUpperCase().replaceAll('-', '_');
}

function isFetcher(value: unknown): value is Fetcher {
  return typeof value === 'object' && value !== null && typeof (value as Fetcher).fetch === 'function';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const match = LIVE.exec(url.pathname);
    const project = match ? env[bindingName(match[1] ?? '')] : undefined;

    // Not a live dashboard, or no Worker bound for that id: serve the hub's own files (or its 404 page).
    if (!match || !isFetcher(project)) return env.ASSETS.fetch(request);

    const prefix = `/dashboards/${match[1]}/live`;
    const rest = match[2];
    if (rest === undefined) {
      url.pathname = `${prefix}/`;
      return Response.redirect(url.toString(), 308);
    }

    // The project's files sit at the root of its own build, so strip the prefix before handing the request over.
    const inner = new URL(url);
    inner.pathname = rest;
    const response = await project.fetch(new Request(inner, request));

    // The project's own redirects (for example /explorer -> /explorer/) point at its root: put the prefix back.
    const location = response.headers.get('Location');
    if (location === null) return response;
    const target = new URL(location, inner);
    if (target.host !== inner.host) return response;
    const out = new Response(response.body, response);
    out.headers.set('Location', `${prefix}${target.pathname}${target.search}${target.hash}`);
    return out;
  },
};
