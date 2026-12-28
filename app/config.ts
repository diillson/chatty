import {readFileSync, writeFileSync} from 'fs';

import {app} from 'electron';

import {watch, type FSWatcher} from 'chokidar';

import type {parsedConfig, configOptions} from '../typings/config';

import {_import, getDefaultConfig} from './config/import';
import _openConfig from './config/open';
import {cfgPath, cfgDir} from './config/paths';
import {languageSetting, resolveLanguage, setLanguage, t} from './i18n';
import type {LanguageSetting} from './i18n';
import notify from './notify';
import {getColorMap} from './utils/colors';

const watchers: (() => unknown)[] = [];
let cfg: parsedConfig = {} as any;
let _watcher: FSWatcher;

export const getDeprecatedCSS = (config: configOptions) => {
  const deprecated: string[] = [];
  const deprecatedCSS = ['x-screen', 'x-row', 'cursor-node', '::selection'];
  deprecatedCSS.forEach((css) => {
    if (config.css?.includes(css) || config.termCSS?.includes(css)) {
      deprecated.push(css);
    }
  });
  return deprecated;
};

// The languages set in the system, by preference.
const systemLanguages = (): string[] => {
  const tags: string[] = [];
  try {
    tags.push(...app.getPreferredSystemLanguages());
  } catch (_err) {
    // the locale below is enough
  }
  try {
    tags.push(app.getLocale());
  } catch (_err) {
    // resolveLanguage() has its own fallback
  }
  return tags.filter(Boolean);
};

// Chatty's words follow the `language` setting, or the system on `auto`.
const applyLanguage = () => {
  setLanguage(resolveLanguage(cfg.config?.language, systemLanguages()));
};

export const getLanguageSetting = (): LanguageSetting => languageSetting(cfg.config?.language);

/**
 * Writes the `language` setting into the configuration file, as the Language
 * menu does. The file's watcher then reloads it, which redraws the menus and
 * tells the windows.
 */
export const setLanguageSetting = (setting: LanguageSetting) => {
  try {
    const userCfg = JSON.parse(readFileSync(cfgPath, 'utf8')) as {config?: Record<string, unknown>};
    userCfg.config = {...userCfg.config, language: setting};
    writeFileSync(cfgPath, JSON.stringify(userCfg, null, 2), 'utf8');
  } catch (err) {
    // A file that does not parse is the user's to fix; it is left as it is.
    notify(t('config.languageNotSaved'), t('config.languageNotSavedDetail', cfgPath), {error: err});
  }
};

const checkDeprecatedConfig = () => {
  if (!cfg.config) {
    return;
  }
  const deprecated = getDeprecatedCSS(cfg.config);
  if (deprecated.length === 0) {
    return;
  }
  const deprecatedStr = deprecated.join(', ');
  notify(t('config.warning'), t('config.deprecatedCss', deprecatedStr));
};

const _watch = () => {
  if (_watcher) {
    return;
  }

  const onChange = () => {
    // Need to wait 100ms to ensure that write is complete
    setTimeout(() => {
      cfg = _import();
      applyLanguage();
      notify(t('config.updated'), t('config.reloaded'));
      watchers.forEach((fn) => {
        fn();
      });
      checkDeprecatedConfig();
    }, 100);
  };

  _watcher = watch(cfgPath);
  _watcher.on('change', onChange);
  _watcher.on('error', (error) => {
    console.error('error watching config', error);
  });

  app.on('before-quit', () => {
    if (Object.keys(_watcher.getWatched()).length > 0) {
      _watcher.close().catch((err) => {
        console.warn(err);
      });
    }
  });
};

export const subscribe = (fn: () => unknown) => {
  watchers.push(fn);
  return () => {
    watchers.splice(watchers.indexOf(fn), 1);
  };
};

export const getConfigDir = () => {
  // expose config directory to load plugin from the right place
  return cfgDir;
};

export const getDefaultProfile = () => {
  return cfg.config.defaultProfile || cfg.config.profiles[0]?.name || 'default';
};

// get config for the default profile, keeping it for backward compatibility
export const getConfig = () => {
  return getProfileConfig(getDefaultProfile());
};

export const getProfiles = () => {
  return cfg.config.profiles;
};

export const getProfileConfig = (profileName: string): configOptions => {
  const {profiles, defaultProfile, ...baseConfig} = cfg.config;
  const profileConfig = profiles.find((p) => p.name === profileName)?.config || {};
  for (const key in profileConfig) {
    if (typeof baseConfig[key] === 'object' && !Array.isArray(baseConfig[key])) {
      baseConfig[key] = {...baseConfig[key], ...profileConfig[key]};
    } else {
      baseConfig[key] = profileConfig[key];
    }
  }
  return {...baseConfig, defaultProfile, profiles};
};

export const openConfig = () => {
  return _openConfig();
};

export const getPlugins = (): {plugins: string[]; localPlugins: string[]} => {
  return {
    plugins: cfg.plugins,
    localPlugins: cfg.localPlugins
  };
};

export const getKeymaps = () => {
  return cfg.keymaps;
};

export const setup = () => {
  // Until the file is read, the system's language: reading it may have something to say.
  applyLanguage();
  cfg = _import();
  applyLanguage();
  // Some systems only tell their languages once the app is ready.
  void app.whenReady().then(applyLanguage);
  _watch();
  checkDeprecatedConfig();
};

export {get as getWin, recordState as winRecord, defaults as windowDefaults} from './config/windows';

export const fixConfigDefaults = (decoratedConfig: configOptions) => {
  const defaultConfig = getDefaultConfig().config!;
  decoratedConfig.colors = getColorMap(decoratedConfig.colors) || {};
  // We must have default colors for xterm css.
  decoratedConfig.colors = {...defaultConfig.colors, ...decoratedConfig.colors};
  return decoratedConfig;
};

export const htermConfigTranslate = (config: configOptions) => {
  const cssReplacements: Record<string, string> = {
    'x-screen x-row([ {.[])': '.xterm-rows > div$1',
    '.cursor-node([ {.[])': '.terminal-cursor$1',
    '::selection([ {.[])': '.terminal .xterm-selection div$1',
    'x-screen a([ {.[])': '.terminal a$1',
    'x-row a([ {.[])': '.terminal a$1'
  };
  Object.keys(cssReplacements).forEach((pattern) => {
    const searchvalue = new RegExp(pattern, 'g');
    const newvalue = cssReplacements[pattern];
    config.css = config.css?.replace(searchvalue, newvalue);
    config.termCSS = config.termCSS?.replace(searchvalue, newvalue);
  });
  return config;
};
