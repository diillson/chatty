/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable @typescript-eslint/no-unsafe-return */

import test from 'ava';
import proxyquireLib from 'proxyquire';

const proxyquire = proxyquireLib.noCallThru();

const registry = {
  accessFor: (plugin: string) => ({
    registry: plugin.startsWith('@corp/') ? 'https://npm.example.com/corp/' : 'https://registry.npmjs.org/',
    headers: plugin.startsWith('@corp/') ? {authorization: 'Bearer tok'} : {},
    tls: {rejectUnauthorized: true}
  }),
  requestOptions: (access: {headers: Record<string, string>}) => ({headers: access.headers})
};

test('existsOnNpm() builds the url for non-scoped packages', (t) => {
  let getUrl: string;
  const {existsOnNpm} = proxyquire('../../cli/api', {
    got: {
      get(url: string) {
        getUrl = url;
        return Promise.resolve({
          body: {
            versions: []
          }
        });
      }
    },
    './registry': registry
  });

  return existsOnNpm('pkg').then(() => {
    t.is(getUrl, 'https://registry.npmjs.org/pkg');
  });
});

test('existsOnNpm() builds the url for scoped packages', (t) => {
  let getUrl: string;
  const {existsOnNpm} = proxyquire('../../cli/api', {
    got: {
      get(url: string) {
        getUrl = url;
        return Promise.resolve({
          body: {
            versions: []
          }
        });
      }
    },
    './registry': registry
  });

  return existsOnNpm('@scope/pkg').then(() => {
    t.is(getUrl, 'https://registry.npmjs.org/@scope%2fpkg');
  });
});

test('existsOnNpm() asks the registry npm is configured with, with its credentials', (t) => {
  let getUrl: string;
  let getOptions: {headers?: Record<string, string>};
  const {existsOnNpm} = proxyquire('../../cli/api', {
    got: {
      get(url: string, options: {headers?: Record<string, string>}) {
        getUrl = url;
        getOptions = options;
        return Promise.resolve({body: {versions: []}});
      }
    },
    './registry': registry
  });

  return existsOnNpm('@corp/theme').then(() => {
    t.is(getUrl, 'https://npm.example.com/corp/@corp%2ftheme');
    t.deepEqual(getOptions.headers, {authorization: 'Bearer tok'});
  });
});
