import {readFileSync, mkdirpSync} from 'fs-extra';

import type {rawConfig} from '../../typings/config';
import {t} from '../i18n';
import notify from '../notify';
import {ensureConfigFile} from '../utils/starter-config';

import {_init} from './init';
import {defaultCfg, cfgPath, plugs, defaultPlatformKeyPath} from './paths';

let defaultConfig: rawConfig;

const _importConf = () => {
  // init plugin directories if not present
  mkdirpSync(plugs.base);
  mkdirpSync(plugs.local);

  let defaultCfgRaw = '{}';
  try {
    defaultCfgRaw = readFileSync(defaultCfg, 'utf8');
  } catch (err) {
    console.log(err);
  }
  const _defaultCfg = JSON.parse(defaultCfgRaw) as rawConfig;

  // Importing platform specific keymap
  let content = '{}';
  try {
    content = readFileSync(defaultPlatformKeyPath(), 'utf8');
  } catch (err) {
    console.error(err);
  }
  const mapping = JSON.parse(content) as Record<string, string | string[]>;
  _defaultCfg.keymaps = mapping;

  // A first launch has no configuration file yet: it starts from the defaults.
  try {
    ensureConfigFile(cfgPath, defaultCfgRaw);
  } catch (err) {
    console.error('could not create the configuration file', err);
  }

  // Import user config
  let userCfg: rawConfig;
  try {
    userCfg = JSON.parse(readFileSync(cfgPath, 'utf8'));
  } catch (_err) {
    notify(t('config.parseError'));
    userCfg = JSON.parse(defaultCfgRaw);
  }

  return {userCfg, defaultCfg: _defaultCfg};
};

export const _import = () => {
  const imported = _importConf();
  defaultConfig = imported.defaultCfg;
  const result = _init(imported.userCfg, imported.defaultCfg);
  return result;
};

export const getDefaultConfig = () => {
  if (!defaultConfig) {
    defaultConfig = _importConf().defaultCfg;
  }
  return defaultConfig;
};
