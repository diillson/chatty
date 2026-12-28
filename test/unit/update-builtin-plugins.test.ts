import {resolve} from 'path';

import test from 'ava';

// The script is plain JavaScript run without a build; tests run from the repo's root.

const {newer} = require(resolve('bin/update-builtin-plugins.js')) as {
  newer: (candidate: string, current: string) => boolean;
};

test('newer() compares plain versions as numbers', (t) => {
  t.true(newer('0.3.2', '0.3.1'));
  t.true(newer('0.10.0', '0.9.9'));
  t.true(newer('1.0.0', '0.99.99'));
  t.false(newer('0.3.1', '0.3.1'));
  t.false(newer('0.3.0', '0.3.1'));
});

test('newer() never moves to a pre-release or to something that is not a version', (t) => {
  t.false(newer('0.4.0-beta.1', '0.3.1'));
  t.false(newer('latest', '0.3.1'));
});
