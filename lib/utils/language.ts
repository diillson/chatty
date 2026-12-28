import {require as remoteRequire} from '@electron/remote';

import {setLanguage} from '../../app/i18n';

const appI18n = remoteRequire('./i18n') as typeof import('../../app/i18n');

/**
 * Makes the window speak the language the app resolved, from the `language`
 * setting and the system. Done once on load, before anything has a message to
 * show, and again whenever the configuration changes.
 */
export const syncLanguage = () => {
  setLanguage(appI18n.getLanguage());
};

syncLanguage();
