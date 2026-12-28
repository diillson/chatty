import type {MenuItemConstructorOptions} from 'electron';

import {getLanguageSetting, setLanguageSetting} from '../../config';
import {languages, t} from '../../i18n';
import type {LanguageSetting} from '../../i18n';

// Language of Chatty's own words. The choice is written to the `language`
// setting; each language is listed under its own name, so that it can be
// found from any other.
const languageMenu = (): MenuItemConstructorOptions => {
  const current = getLanguageSetting();
  const choice = (setting: LanguageSetting, label: string): MenuItemConstructorOptions => ({
    label,
    type: 'radio',
    checked: current === setting,
    click() {
      if (getLanguageSetting() !== setting) {
        setLanguageSetting(setting);
      }
    }
  });
  return {
    label: t('menu.language'),
    submenu: [
      choice('auto', t('menu.languageAuto')),
      {type: 'separator'},
      ...languages.map(({code, name}) => choice(code, name))
    ]
  };
};

export default languageMenu;
