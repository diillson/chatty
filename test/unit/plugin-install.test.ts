/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable @typescript-eslint/no-unsafe-return */

import test from 'ava';
import proxyquireLib from 'proxyquire';

const proxyquire = proxyquireLib.noCallThru();

interface Call {
  env: Record<string, string | undefined>;
}

const load = (calls: Call[], outcome: {err?: Error; stderr?: string} = {}) =>
  proxyquire('../../app/plugins/install', {
    child_process: {
      execFile(
        _file: string,
        _args: string[],
        options: Call,
        cb: (err: Error | null, stdout: string, stderr: string) => void
      ) {
        calls.push(options);
        cb(outcome.err ?? null, '', outcome.stderr ?? '');
      }
    },
    // The app's own dependencies, which the tests do not install.
    ms: () => 1,
    queue: class {
      push(job: (end: () => void) => void) {
        job(() => undefined);
      }
    },
    '../config/paths': {yarn: '/app/bin/yarn-standalone.js', plugs: {base: '/plugins', cache: '/plugins/cache'}}
  });

test.serial('install() hands the installer the environment npm configuration lives in', async (t) => {
  const calls: Call[] = [];
  const {install} = load(calls);
  process.env.NPM_CONFIG_USERCONFIG = '/etc/corp-npmrc';
  process.env.CHATTY_TEST_PROXY = 'http://proxy.example.com:3128';
  try {
    await new Promise<void>((resolve) => install(() => resolve()));
  } finally {
    delete process.env.NPM_CONFIG_USERCONFIG;
    delete process.env.CHATTY_TEST_PROXY;
  }
  t.is(calls.length, 1);
  const {env} = calls[0];
  t.is(env.NPM_CONFIG_USERCONFIG, '/etc/corp-npmrc');
  t.is(env.CHATTY_TEST_PROXY, 'http://proxy.example.com:3128');
  t.is(env.HOME, process.env.HOME);
  // A registry that asks for credentials gets the ones written for it.
  t.is(env.npm_config_always_auth, 'true');
  t.is(env.NODE_ENV, 'production');
  t.is(env.ELECTRON_RUN_AS_NODE, 'true');
});

test.serial('install() reports why the installer failed, not its warnings', async (t) => {
  const stderr = [
    'warning package.json: No license field',
    '(node:1) [DEP0040] DeprecationWarning: The `punycode` module is deprecated.',
    '(Use `node --trace-deprecation ...` to show where the warning was created)',
    'error An unexpected error occurred: "https://npm.example.com/repo/corp-theme: auth required".',
    'info Visit https://yarnpkg.com/en/docs/cli/install for documentation about this command.'
  ].join('\n');
  const {install} = load([], {err: new Error('Command failed'), stderr});
  const reason = await new Promise<string | null>((resolve) => install(resolve));
  t.is(reason, 'An unexpected error occurred: "https://npm.example.com/repo/corp-theme: auth required".');
});

test('failureReason() falls back to what is left when nothing is marked as an error', (t) => {
  const {failureReason} = load([]);
  t.is(failureReason('warning plugins: No license field\nspawn ENOENT\n'), 'spawn ENOENT');
  t.is(failureReason('warning plugins: No license field'), 'warning plugins: No license field');
  t.is(failureReason(''), '');
});
