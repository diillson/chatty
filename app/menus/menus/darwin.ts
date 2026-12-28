// This menu label is overrided by OSX to be the appName
// The label is set to appName here so it matches actual behavior
import {app} from 'electron';
import type {BrowserWindow, MenuItemConstructorOptions} from 'electron';

import {t} from '../../i18n';
import {checkForUpdatesNow} from '../../updater';

import languageMenu from './language';

const darwinMenu = (
  commandKeys: Record<string, string>,
  execCommand: (command: string, focusedWindow?: BrowserWindow) => void,
  showAbout: () => void
): MenuItemConstructorOptions => {
  return {
    label: `${app.name}`,
    submenu: [
      {
        label: t('menu.about'),
        click() {
          showAbout();
        }
      },
      {
        label: t('menu.checkForUpdates'),
        click() {
          void checkForUpdatesNow();
        }
      },
      {
        type: 'separator'
      },
      {
        label: t('menu.preferences'),
        accelerator: commandKeys['window:preferences'],
        click() {
          execCommand('window:preferences');
        }
      },
      languageMenu(),
      {
        type: 'separator'
      },
      {
        role: 'services',
        label: t('menu.services'),
        submenu: []
      },
      {
        type: 'separator'
      },
      {
        role: 'hide',
        label: t('menu.hide')
      },
      {
        role: 'hideOthers',
        label: t('menu.hideOthers')
      },
      {
        role: 'unhide',
        label: t('menu.unhide')
      },
      {
        type: 'separator'
      },
      {
        role: 'quit',
        label: t('menu.quitApp')
      }
    ]
  };
};

export default darwinMenu;
