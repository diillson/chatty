import cp from 'child_process';

import ms from 'ms';
import Queue from 'queue';

import {yarn, plugs} from '../config/paths';

/**
 * Why an install failed, from what the installer printed: its `error` lines,
 * without the warnings (a missing license field, a deprecation in Node) that
 * come before them and say nothing about the failure.
 */
export const failureReason = (stderr: string): string => {
  const lines = stderr
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const errors = lines.filter((line) => /^error\b/i.test(line)).map((line) => line.replace(/^error:?\s*/i, ''));
  if (errors.length > 0) {
    return errors.join('\n');
  }
  const rest = lines.filter((line) => !/^(warning|info)\b/i.test(line) && !/^\(.*\)$|DeprecationWarning/.test(line));
  return (rest.length > 0 ? rest : lines).join('\n');
};

export const install = (fn: (err: string | null) => void) => {
  // autostart: queue 7's start() throws while the queue is running.
  const spawnQueue = new Queue({concurrency: 1, autostart: true});
  function yarnFn(args: string[], cb: (err: string | null) => void) {
    // The installer reads the user's npm configuration by itself (the
    // registry, its certificate, a proxy) and needs the environment for
    // it: the home directory, NPM_CONFIG_USERCONFIG, npm_config_*, proxy
    // and certificate variables. Unlike npm, it only sends a registry's
    // credentials when told to always do so, and a registry that asks for
    // them answers 401 otherwise; they only ever go to the registry they
    // are written for.
    const env = {
      ...process.env,
      npm_config_always_auth: 'true',
      NODE_ENV: 'production',
      ELECTRON_RUN_AS_NODE: 'true'
    };
    spawnQueue.push((end) => {
      const cmd = [process.execPath, yarn].concat(args).join(' ');
      console.log('Launching yarn:', cmd);

      cp.execFile(
        process.execPath,
        [yarn].concat(args),
        {
          cwd: plugs.base,
          env,
          timeout: ms('5m'),
          maxBuffer: 1024 * 1024
        },
        (err, stdout, stderr) => {
          if (err) {
            console.error('[plugins] install failed:', stderr || err.message);
            cb(failureReason(stderr) || err.message);
          } else {
            cb(null);
          }
          end?.();
        }
      );
    });
  }

  yarnFn(['install', '--no-emoji', '--no-lockfile', '--cache-folder', plugs.cache], (err) => {
    if (err) {
      return fn(err);
    }
    fn(null);
  });
};
