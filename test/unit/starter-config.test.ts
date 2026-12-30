import {mkdtempSync, readFileSync, writeFileSync} from 'fs';
import {tmpdir} from 'os';
import {join} from 'path';

import test from 'ava';

import {ensureConfigFile, starterConfig} from '../../app/utils/starter-config';

const defaults = readFileSync(join(__dirname, '../../app/config/config-default.json'), 'utf8');

const newPath = () => join(mkdtempSync(join(tmpdir(), 'chatty-config-')), 'chatty.json');

test('starterConfig() holds every default and leaves $schema out', (t) => {
  const {$schema, ...expected} = JSON.parse(defaults);
  t.truthy($schema);
  t.deepEqual(JSON.parse(starterConfig(defaults)), expected);
});

test('ensureConfigFile() writes the file when there is none', (t) => {
  const path = newPath();
  t.true(ensureConfigFile(path, defaults));
  const written = JSON.parse(readFileSync(path, 'utf8'));
  t.is(written.config.fontSize, 13);
  t.deepEqual(written.plugins, []);
  t.deepEqual(written.localPlugins, []);
  t.deepEqual(written.keymaps, {});
  t.false('$schema' in written);
});

test('ensureConfigFile() leaves a file that is already there as it is', (t) => {
  const path = newPath();
  writeFileSync(path, '{"config": {"fontSize": 20}}');
  t.false(ensureConfigFile(path, defaults));
  t.is(readFileSync(path, 'utf8'), '{"config": {"fontSize": 20}}');
});

test('ensureConfigFile() leaves a file that does not parse as it is', (t) => {
  const path = newPath();
  writeFileSync(path, '{ not json');
  t.false(ensureConfigFile(path, defaults));
  t.is(readFileSync(path, 'utf8'), '{ not json');
});

test('ensureConfigFile() reports what kept the file from being written', (t) => {
  const failing = () => {
    throw Object.assign(new Error('read-only'), {code: 'EROFS'});
  };
  t.throws(() => ensureConfigFile('/nowhere/chatty.json', defaults, failing), {message: 'read-only'});
});
