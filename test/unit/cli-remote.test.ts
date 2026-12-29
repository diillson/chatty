import test from 'ava';

import {KEYWORDS, listRemote, matching} from '../../cli/remote';

const pkg = (name: string, description = '') => ({name, description});

test('matching() keeps the packages that have every word, once each, by name', (t) => {
  const packages = [
    pkg('hyper-snazzy', 'A theme'),
    pkg('chatcli-plugin', 'ChatCLI inside your terminal'),
    pkg('hyper-snazzy', 'A theme')
  ];
  t.deepEqual(matching(packages), [packages[1], packages[0]]);
  t.deepEqual(matching(packages, 'chatcli-plugin'), [packages[1]]);
  t.deepEqual(matching(packages, 'TERMINAL chatcli'), [packages[1]]);
  t.deepEqual(matching(packages, 'nothing'), []);
});

test('listRemote() reads every page of every keyword from the npm registry', async (t) => {
  const urls: string[] = [];
  const fetchBody = (url: string) => Promise.resolve(page(url));
  const page = (url: string) => {
    urls.push(url);
    const {searchParams, host} = new URL(url);
    t.is(host, 'registry.npmjs.org');
    const keyword = searchParams.get('text')!.replace('keywords:', '');
    const from = Number(searchParams.get('from'));
    if (keyword !== 'hyper-plugin') {
      return JSON.stringify({total: 1, objects: [{package: {name: `only-${keyword}`}}]});
    }
    // Two pages: 250 packages, then the one being looked for.
    const objects =
      from === 0
        ? Array.from({length: 250}, (_v, i) => ({package: {name: `hyper-p${i}`, description: 'x'}}))
        : [{package: {name: 'chatcli-plugin', description: 'ChatCLI'}}];
    return JSON.stringify({total: 251, objects});
  };
  const all = await listRemote(fetchBody);
  t.is(all.length, 251 + KEYWORDS.length - 1);
  t.is(urls.length, KEYWORDS.length + 1);
  t.deepEqual(await listRemote(fetchBody, 'chatcli-plugin'), [{name: 'chatcli-plugin', description: 'ChatCLI'}]);
});

test('listRemote() searches the registry it is given, whatever its path', async (t) => {
  const urls: string[] = [];
  const fetchBody = (url: string) => {
    urls.push(url);
    return Promise.resolve(JSON.stringify({total: 1, objects: [{package: {name: 'corp-theme'}}]}));
  };
  const found = await listRemote(fetchBody, undefined, 'https://npm.example.com/repo/npm/');
  t.deepEqual(found, [{name: 'corp-theme', description: ''}]);
  t.is(urls.length, KEYWORDS.length);
  for (const url of urls) {
    t.true(url.startsWith('https://npm.example.com/repo/npm/-/v1/search?text='), url);
  }
});
