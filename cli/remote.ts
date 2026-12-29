// What `chatty search` and `chatty ls-remote` list: the packages the npm
// registry holds under the plugin and theme keywords. The registry is the
// one npm is configured with; npm's own when nothing says otherwise.

export interface RemotePackage {
  name: string;
  description: string;
}

/** Keywords a package carries to be listed, for Hyper or for Chatty. */
export const KEYWORDS = ['hyper-plugin', 'hyper-theme', 'chatty-plugin', 'chatty-theme'];

/** npm's own registry. */
export const NPM_REGISTRY = 'https://registry.npmjs.org/';
/** The most the registry returns for one request. */
const PAGE = 250;

interface SearchPage {
  total?: number;
  objects?: {package?: {name?: string; description?: string}}[];
}

/** Every package under one keyword, page by page. */
async function underKeyword(
  keyword: string,
  fetchBody: (url: string) => Promise<string>,
  registry: string
): Promise<RemotePackage[]> {
  const search = `${registry.replace(/\/+$/, '')}/-/v1/search`;
  const found: RemotePackage[] = [];
  for (let from = 0; ; from += PAGE) {
    const text = encodeURIComponent(`keywords:${keyword}`);
    const page = JSON.parse(await fetchBody(`${search}?text=${text}&size=${PAGE}&from=${from}`)) as SearchPage;
    const objects = page.objects ?? [];
    for (const {package: pkg} of objects) {
      if (pkg?.name) {
        found.push({name: pkg.name, description: pkg.description ?? ''});
      }
    }
    if (objects.length === 0 || from + objects.length >= (page.total ?? 0)) {
      return found;
    }
  }
}

/** The packages whose name or description has every word of the pattern. */
export function matching(packages: RemotePackage[], pattern = ''): RemotePackage[] {
  const words = pattern.toLowerCase().split(/\s+/).filter(Boolean);
  const byName = new Map<string, RemotePackage>();
  for (const pkg of packages) {
    const text = `${pkg.name} ${pkg.description}`.toLowerCase();
    if (!byName.has(pkg.name) && words.every((word) => text.includes(word))) {
      byName.set(pkg.name, pkg);
    }
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/** Plugins and themes on npm, narrowed to a pattern when one is given. */
export async function listRemote(
  fetchBody: (url: string) => Promise<string>,
  pattern?: string,
  registry: string = NPM_REGISTRY
): Promise<RemotePackage[]> {
  const lists = await Promise.all(KEYWORDS.map((keyword) => underKeyword(keyword, fetchBody, registry)));
  return matching(lists.flat(), pattern);
}
