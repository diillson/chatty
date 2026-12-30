import {writeFileSync} from 'fs';

type WriteFile = (path: string, data: string, options: {encoding: 'utf8'; flag: string}) => void;

/**
 * What a new configuration file holds: every setting with its default, so
 * that all of them are in sight the first time the file is opened. `$schema`
 * is left out, as it names a file beside the defaults and not beside this one.
 */
export const starterConfig = (defaultRaw: string): string => {
  const settings = JSON.parse(defaultRaw) as Record<string, unknown>;
  delete settings.$schema;
  return `${JSON.stringify(settings, null, 2)}\n`;
};

/**
 * Writes the configuration file when there is none, as on a first launch.
 * Preferences then has a file to open, the Language menu one to write to and
 * the `chatty` command one to add plugins to. A file that is already there is
 * never touched, whatever it holds. Returns whether the file was written.
 */
export const ensureConfigFile = (path: string, defaultRaw: string, write: WriteFile = writeFileSync): boolean => {
  try {
    // `wx` fails when the path exists, so nothing is ever overwritten.
    write(path, starterConfig(defaultRaw), {encoding: 'utf8', flag: 'wx'});
    return true;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'EEXIST') {
      return false;
    }
    throw err;
  }
};
