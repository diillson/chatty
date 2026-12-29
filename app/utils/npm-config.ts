// The user's npm configuration, read the way npm reads it: the `.npmrc` in
// the home directory (or the file `NPM_CONFIG_USERCONFIG` names) and the
// `npm_config_*` variables over it. Where an organization routes npm through
// its own registry, this is where that registry, its credentials and its
// certificate are written, so everything Chatty asks the registry goes
// through here.

export type NpmSettings = Record<string, string>;

/** `${NAME}` in a value stands for that environment variable, as in npm. */
const expand = (value: string, env: Record<string, string | undefined>) =>
  value.replace(/\$\{([^}]+)\}/g, (whole, name: string) => env[name] ?? whole);

/** The settings of one `.npmrc` file. Later lines win; arrays (`ca[]`) are joined by a newline. */
export const parseNpmrc = (content: string, env: Record<string, string | undefined> = {}): NpmSettings => {
  const settings: NpmSettings = {};
  for (const raw of content.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith(';')) {
      continue;
    }
    const at = line.indexOf('=');
    if (at <= 0) {
      continue;
    }
    let key = line.slice(0, at).trim();
    let value = line.slice(at + 1).trim();
    if (value.length >= 2 && /^(".*"|'.*')$/.test(value)) {
      value = value.slice(1, -1);
    }
    value = expand(value, env);
    if (key.endsWith('[]')) {
      key = key.slice(0, -2);
      settings[key] = settings[key] ? `${settings[key]}\n${value}` : value;
    } else {
      settings[key] = value;
    }
  }
  return settings;
};

/** What `npm_config_*` variables set: `npm_config_strict_ssl` is `strict-ssl`. */
export const settingsFromEnv = (env: Record<string, string | undefined>): NpmSettings => {
  const settings: NpmSettings = {};
  for (const [name, value] of Object.entries(env)) {
    const match = /^npm_config_(.+)$/i.exec(name);
    if (!match || value === undefined || value === '') {
      continue;
    }
    // A leading underscore is part of the name (`_auth`, `_authToken`); the others are dashes.
    const key = match[1].replace(/(?!^)_/g, '-');
    settings[/^_authtoken$/i.test(key) ? '_authToken' : key.startsWith('_') ? key : key.toLowerCase()] = value;
  }
  return settings;
};

/** Where the user's `.npmrc` is. */
export const userConfigPath = (env: Record<string, string | undefined>, home: string): string => {
  const named = env.NPM_CONFIG_USERCONFIG || env.npm_config_userconfig;
  if (named) {
    return named;
  }
  return `${home.replace(/[\\/]+$/, '')}/.npmrc`;
};

/**
 * The settings in effect: the user's file, with the environment over it.
 * `read` returns a file's content, or undefined when it cannot be read.
 */
export const loadNpmSettings = (
  env: Record<string, string | undefined>,
  home: string,
  read: (file: string) => string | undefined
): NpmSettings => {
  const content = read(userConfigPath(env, home));
  return {...(content === undefined ? {} : parseNpmrc(content, env)), ...settingsFromEnv(env)};
};

const DEFAULT_REGISTRY = 'https://registry.npmjs.org/';

const withSlash = (url: string) => (url.endsWith('/') ? url : `${url}/`);

/** The registry a package comes from: its scope's, when the scope has one, or the default. */
export const registryFor = (settings: NpmSettings, packageName = ''): string => {
  const scope = packageName.startsWith('@') ? packageName.split('/')[0] : '';
  return withSlash((scope && settings[`${scope}:registry`]) || settings.registry || DEFAULT_REGISTRY);
};

const base64 = (text: string) => Buffer.from(text, 'utf8').toString('base64');
const fromBase64 = (text: string) => Buffer.from(text, 'base64').toString('utf8');

/**
 * The `Authorization` header for a registry, or undefined when the settings
 * hold no credentials for it. Credentials are written against a path
 * (`//host/path/:_authToken`); the longest one the registry's address starts
 * with applies. The unscoped forms (`_auth`, `_authToken` on a line of their
 * own) are the old way of writing the default registry's.
 */
export const authorizationFor = (settings: NpmSettings, registry: string): string | undefined => {
  let nerf: string;
  try {
    const url = new URL(registry);
    nerf = `//${url.host}${withSlash(url.pathname)}`;
  } catch (_err) {
    return undefined;
  }
  const lookup = (prefix: string, name: string) => settings[`${prefix}:${name}`];
  for (let prefix = nerf; prefix.length > 2; prefix = prefix.replace(/[^/]*\/$/, '')) {
    const token = lookup(prefix, '_authToken');
    if (token) {
      return `Bearer ${token}`;
    }
    const auth = lookup(prefix, '_auth');
    if (auth) {
      return `Basic ${auth}`;
    }
    const username = lookup(prefix, 'username');
    const password = lookup(prefix, '_password');
    if (username && password) {
      return `Basic ${base64(`${username}:${fromBase64(password)}`)}`;
    }
  }
  if (withSlash(registry) === registryFor(settings)) {
    if (settings._authToken) {
      return `Bearer ${settings._authToken}`;
    }
    if (settings._auth) {
      return `Basic ${settings._auth}`;
    }
  }
  return undefined;
};

export interface RegistryTls {
  /** Certificates to trust besides the system's: the content of `ca`, or of the file `cafile` names. */
  ca?: string;
  /** False when `strict-ssl=false`. */
  rejectUnauthorized: boolean;
}

/** How to verify a registry's certificate. */
export const tlsFor = (settings: NpmSettings, read: (file: string) => string | undefined): RegistryTls => {
  const ca = settings.ca || (settings.cafile ? read(settings.cafile) : undefined);
  return {
    ...(ca ? {ca: ca.replace(/\\n/g, '\n')} : {}),
    rejectUnauthorized: !/^(false|0)$/i.test(settings['strict-ssl'] ?? '')
  };
};

export interface RegistryAccess {
  /** The registry's address, ending in a slash. */
  registry: string;
  headers: Record<string, string>;
  tls: RegistryTls;
}

/** Everything a request for a package (or, without one, a search) needs. */
export const registryAccess = (
  settings: NpmSettings,
  read: (file: string) => string | undefined,
  packageName = ''
): RegistryAccess => {
  const registry = registryFor(settings, packageName);
  const authorization = authorizationFor(settings, registry);
  return {registry, headers: authorization ? {authorization} : {}, tls: tlsFor(settings, read)};
};
