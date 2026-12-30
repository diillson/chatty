import test from 'ava';

import {parseProfileCommand} from '../../app/utils/profile-command';

const profiles = ['default', 'work', 'ssh:prod'];

test('parseProfileCommand() reads each command a profile has', (t) => {
  t.deepEqual(parseProfileCommand('tab:new:work', profiles), {base: 'tab:new', profile: 'work'});
  t.deepEqual(parseProfileCommand('window:new:work', profiles), {base: 'window:new', profile: 'work'});
  t.deepEqual(parseProfileCommand('pane:splitRight:work', profiles), {base: 'pane:splitRight', profile: 'work'});
  t.deepEqual(parseProfileCommand('pane:splitDown:work', profiles), {base: 'pane:splitDown', profile: 'work'});
});

test('parseProfileCommand() takes a profile name with colons whole', (t) => {
  t.deepEqual(parseProfileCommand('tab:new:ssh:prod', profiles), {base: 'tab:new', profile: 'ssh:prod'});
});

test('parseProfileCommand() ignores a profile that is not configured', (t) => {
  t.is(parseProfileCommand('tab:new:gone', profiles), null);
  t.is(parseProfileCommand('tab:new:', profiles), null);
});

test('parseProfileCommand() ignores every other command', (t) => {
  t.is(parseProfileCommand('tab:new', profiles), null);
  t.is(parseProfileCommand('tab:jump:1', profiles), null);
  t.is(parseProfileCommand('window:devtools', profiles), null);
});
