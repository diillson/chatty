import test from 'ava';

import {
  authorizationFor,
  loadNpmSettings,
  parseNpmrc,
  registryAccess,
  registryFor,
  settingsFromEnv,
  tlsFor,
  userConfigPath
} from '../../app/utils/npm-config';

const none = () => undefined;

test('parseNpmrc() reads settings, skipping comments and blank lines', (t) => {
  const settings = parseNpmrc(
    [
      '# a comment',
      '; another',
      '',
      'registry = https://npm.example.com/repo/',
      'strict-ssl=false',
      'cafile="/etc/ssl/corp.pem"',
      '//npm.example.com/repo/:_authToken=${NPM_TOKEN}',
      'ca[]=first',
      'ca[]=second',
      'not a setting'
    ].join('\r\n'),
    {NPM_TOKEN: 'abc'}
  );
  t.deepEqual(settings, {
    registry: 'https://npm.example.com/repo/',
    'strict-ssl': 'false',
    cafile: '/etc/ssl/corp.pem',
    '//npm.example.com/repo/:_authToken': 'abc',
    ca: 'first\nsecond'
  });
});

test('parseNpmrc() leaves a variable that is not set as written', (t) => {
  t.is(parseNpmrc('_authToken=${MISSING}')._authToken, '${MISSING}');
});

test('settingsFromEnv() reads npm_config_* the way npm names them', (t) => {
  t.deepEqual(
    settingsFromEnv({
      npm_config_registry: 'https://npm.example.com/',
      NPM_CONFIG_STRICT_SSL: 'false',
      npm_config__auth: 'dTpw',
      npm_config_cafile: '',
      HOME: '/home/u'
    }),
    {registry: 'https://npm.example.com/', 'strict-ssl': 'false', _auth: 'dTpw'}
  );
});

test('userConfigPath() is ~/.npmrc unless the environment names another file', (t) => {
  t.is(userConfigPath({}, '/home/u'), '/home/u/.npmrc');
  t.is(userConfigPath({}, 'C:\\Users\\u\\'), 'C:\\Users\\u/.npmrc');
  t.is(userConfigPath({NPM_CONFIG_USERCONFIG: '/etc/corp-npmrc'}, '/home/u'), '/etc/corp-npmrc');
  t.is(userConfigPath({npm_config_userconfig: '/etc/corp-npmrc'}, '/home/u'), '/etc/corp-npmrc');
});

test('loadNpmSettings() puts the environment over the file', (t) => {
  const read = (file: string) =>
    file === '/home/u/.npmrc' ? 'registry=https://file.example.com/\nstrict-ssl=false' : undefined;
  t.deepEqual(loadNpmSettings({npm_config_registry: 'https://env.example.com/'}, '/home/u', read), {
    registry: 'https://env.example.com/',
    'strict-ssl': 'false'
  });
  t.deepEqual(loadNpmSettings({}, '/home/other', read), {});
});

test('registryFor() uses the scope registry for a scoped package and the default otherwise', (t) => {
  const settings = {registry: 'https://npm.example.com/repo', '@corp:registry': 'https://npm.example.com/corp/'};
  t.is(registryFor(settings), 'https://npm.example.com/repo/');
  t.is(registryFor(settings, 'hyper-snazzy'), 'https://npm.example.com/repo/');
  t.is(registryFor(settings, '@corp/theme@1.0.0'), 'https://npm.example.com/corp/');
  t.is(registryFor(settings, '@other/theme'), 'https://npm.example.com/repo/');
  t.is(registryFor({}), 'https://registry.npmjs.org/');
});

test('authorizationFor() finds the credentials written for the registry', (t) => {
  const registry = 'https://npm.example.com/repo/npm/';
  t.is(authorizationFor({'//npm.example.com/repo/npm/:_authToken': 'tok'}, registry), 'Bearer tok');
  // Written for a parent path, or for the host.
  t.is(authorizationFor({'//npm.example.com/repo/:_authToken': 'tok'}, registry), 'Bearer tok');
  t.is(authorizationFor({'//npm.example.com/:_auth': 'dTpw'}, registry), 'Basic dTpw');
  // The closest one wins.
  t.is(
    authorizationFor(
      {'//npm.example.com/:_authToken': 'far', '//npm.example.com/repo/npm/:_authToken': 'near'},
      registry
    ),
    'Bearer near'
  );
  // A user name with a base64 password.
  t.is(
    authorizationFor(
      {'//npm.example.com/repo/npm/:username': 'user', '//npm.example.com/repo/npm/:_password': 'cGFzcw=='},
      registry
    ),
    `Basic ${Buffer.from('user:pass').toString('base64')}`
  );
});

test('authorizationFor() never hands credentials to another registry', (t) => {
  const settings = {
    registry: 'https://npm.example.com/repo/',
    '//npm.example.com/repo/:_authToken': 'tok',
    _auth: 'dTpw'
  };
  t.is(authorizationFor(settings, 'https://registry.npmjs.org/'), undefined);
  t.is(authorizationFor(settings, 'https://npm.example.com.evil.test/repo/'), undefined);
  t.is(authorizationFor(settings, 'https://npm.example.com/other/'), undefined);
  t.is(authorizationFor(settings, 'not a url'), undefined);
  t.is(authorizationFor({}, 'https://registry.npmjs.org/'), undefined);
});

test('authorizationFor() reads the old unscoped credentials as the default registry’s', (t) => {
  t.is(
    authorizationFor({registry: 'https://npm.example.com/repo/', _auth: 'dTpw'}, 'https://npm.example.com/repo/'),
    'Basic dTpw'
  );
  t.is(authorizationFor({_authToken: 'tok'}, 'https://registry.npmjs.org/'), 'Bearer tok');
});

test('tlsFor() takes the certificate from ca or cafile and honors strict-ssl', (t) => {
  t.deepEqual(tlsFor({}, none), {rejectUnauthorized: true});
  t.deepEqual(tlsFor({'strict-ssl': 'false'}, none), {rejectUnauthorized: false});
  t.deepEqual(tlsFor({'strict-ssl': 'true', ca: 'one\\ntwo'}, none), {ca: 'one\ntwo', rejectUnauthorized: true});
  t.deepEqual(
    tlsFor({cafile: '/etc/corp.pem'}, (file) => (file === '/etc/corp.pem' ? 'PEM' : undefined)),
    {
      ca: 'PEM',
      rejectUnauthorized: true
    }
  );
  // A cafile that cannot be read changes nothing.
  t.deepEqual(tlsFor({cafile: '/missing.pem'}, none), {rejectUnauthorized: true});
});

test('registryAccess() puts it together', (t) => {
  const settings = {registry: 'https://npm.example.com/repo', '//npm.example.com/repo/:_authToken': 'tok'};
  t.deepEqual(registryAccess(settings, none), {
    registry: 'https://npm.example.com/repo/',
    headers: {authorization: 'Bearer tok'},
    tls: {rejectUnauthorized: true}
  });
  t.deepEqual(registryAccess({}, none, 'hyper-snazzy'), {
    registry: 'https://registry.npmjs.org/',
    headers: {},
    tls: {rejectUnauthorized: true}
  });
});
