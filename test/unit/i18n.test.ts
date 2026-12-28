import test from 'ava';

import {allCatalogs, getLanguage, languages, languageSetting, resolveLanguage, setLanguage, t} from '../../app/i18n';

test.afterEach(() => setLanguage('en'));

test('resolveLanguage() follows the language set in the system', (t_) => {
  t_.is(resolveLanguage('auto', ['pt-BR', 'en-US']), 'pt');
  t_.is(resolveLanguage(undefined, ['pt_PT']), 'pt');
  t_.is(resolveLanguage('auto', ['en-GB', 'pt-BR']), 'en');
});

test('resolveLanguage() skips languages there are no words for', (t_) => {
  t_.is(resolveLanguage('auto', ['de-DE', 'pt-BR']), 'pt');
  t_.is(resolveLanguage('auto', ['de-DE']), 'en');
  t_.is(resolveLanguage('auto', []), 'en');
});

test('resolveLanguage() lets the setting win over the system', (t_) => {
  t_.is(resolveLanguage('en', ['pt-BR']), 'en');
  t_.is(resolveLanguage('pt', ['en-US']), 'pt');
  // an unknown value is read as "auto"
  t_.is(resolveLanguage('xx', ['pt-BR']), 'pt');
  t_.is(resolveLanguage('toString', ['pt-BR']), 'pt');
});

test('languageSetting() reads anything unknown as auto', (t_) => {
  t_.is(languageSetting('pt'), 'pt');
  t_.is(languageSetting('auto'), 'auto');
  t_.is(languageSetting(undefined), 'auto');
  t_.is(languageSetting('klingon'), 'auto');
});

test('t() speaks the current language and fills in the values', (t_) => {
  t_.is(t('update.available', '1.2.3'), 'Chatty 1.2.3 is available');
  setLanguage('pt');
  t_.is(getLanguage(), 'pt');
  t_.is(t('update.available', '1.2.3'), 'Chatty 1.2.3 disponível');
  t_.is(
    t('plugins.updatedDetail', t('menu.view'), t('menu.reload')),
    'Reinicie o app ou recarregue em "Visualizar" > "Recarregar" para usar as atualizações!'
  );
});

test('every language has every message, with the same placeholders', (t_) => {
  const placeholders = (message: string) => (message.match(/\{\d+\}/g) ?? []).sort().join();
  const keys = Object.keys(allCatalogs.en).sort();
  for (const {code} of languages) {
    const catalog = allCatalogs[code];
    t_.deepEqual(Object.keys(catalog).sort(), keys, code);
    for (const key of keys as (keyof typeof allCatalogs.en)[]) {
      t_.truthy(catalog[key], `${code} ${key}`);
      t_.is(placeholders(catalog[key]), placeholders(allCatalogs.en[key]), `${code} ${key}`);
    }
  }
});

test('every language is offered under its own name', (t_) => {
  t_.deepEqual(languages.map((l) => l.code).sort(), Object.keys(allCatalogs).sort());
});
