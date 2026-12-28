// Moves the plugins Chatty ships with (builtin-plugins.json) to the newest
// version npm has: the version and the sha512 of its tarball, computed here
// from the tarball itself. Run by .github/workflows/builtin-plugins.yml, which
// opens the pull request; `node bin/update-builtin-plugins.js` does the same
// by hand. Nothing but Node is needed.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const file = path.resolve(__dirname, '..', 'builtin-plugins.json');
const REGISTRY = 'https://registry.npmjs.org';

/** A plain x.y.z version as numbers; null for anything else (a pre-release, a tag). */
const parse = (version) => {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  return match ? match.slice(1).map(Number) : null;
};

const newer = (candidate, current) => {
  const a = parse(candidate);
  const b = parse(current);
  if (!a || !b) {
    return false;
  }
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) {
      return a[i] > b[i];
    }
  }
  return false;
};

const get = async (url) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${url}: HTTP ${res.status}`);
  }
  return res;
};

const main = async () => {
  const plugins = JSON.parse(fs.readFileSync(file, 'utf8'));
  const moved = [];
  for (const plugin of plugins) {
    const {name} = plugin;
    const latest = (await (await get(`${REGISTRY}/${name}/latest`)).json()).version;
    if (!newer(latest, plugin.version)) {
      console.log(`${name}@${plugin.version}: up to date`);
      continue;
    }
    const tarball = Buffer.from(await (await get(`${REGISTRY}/${name}/-/${name}-${latest}.tgz`)).arrayBuffer());
    const integrity = `sha512-${crypto.createHash('sha512').update(tarball).digest('base64')}`;
    console.log(`${name}: ${plugin.version} -> ${latest}`);
    moved.push(`${name} ${latest}`);
    plugin.version = latest;
    plugin.integrity = integrity;
  }
  if (moved.length > 0) {
    fs.writeFileSync(file, `${JSON.stringify(plugins, null, 2)}\n`);
  }
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `moved=${moved.join(', ')}\n`);
  }
};

if (require.main === module) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}

module.exports = {newer};
