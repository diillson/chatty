import type {BrowserWindow, MenuItemConstructorOptions} from 'electron';

import {t} from '../../i18n';

const viewMenu = (
  commandKeys: Record<string, string>,
  execCommand: (command: string, focusedWindow?: BrowserWindow) => void
): MenuItemConstructorOptions => {
  return {
    label: t('menu.view'),
    submenu: [
      {
        label: t('menu.reload'),
        accelerator: commandKeys['window:reload'],
        click(item, focusedWindow) {
          execCommand('window:reload', focusedWindow as BrowserWindow);
        }
      },
      {
        label: t('menu.fullReload'),
        accelerator: commandKeys['window:reloadFull'],
        click(item, focusedWindow) {
          execCommand('window:reloadFull', focusedWindow as BrowserWindow);
        }
      },
      {
        label: t('menu.devTools'),
        accelerator: commandKeys['window:devtools'],
        click: (item, focusedWindow) => {
          execCommand('window:devtools', focusedWindow as BrowserWindow);
        }
      },
      {
        type: 'separator'
      },
      {
        label: t('menu.zoomReset'),
        accelerator: commandKeys['zoom:reset'],
        click(item, focusedWindow) {
          execCommand('zoom:reset', focusedWindow as BrowserWindow);
        }
      },
      {
        label: t('menu.zoomIn'),
        accelerator: commandKeys['zoom:in'],
        click(item, focusedWindow) {
          execCommand('zoom:in', focusedWindow as BrowserWindow);
        }
      },
      {
        label: t('menu.zoomOut'),
        accelerator: commandKeys['zoom:out'],
        click(item, focusedWindow) {
          execCommand('zoom:out', focusedWindow as BrowserWindow);
        }
      }
    ]
  };
};

export default viewMenu;
