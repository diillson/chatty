import type {BrowserWindow, MenuItemConstructorOptions} from 'electron';

import {t} from '../../i18n';

const windowMenu = (
  commandKeys: Record<string, string>,
  execCommand: (command: string, focusedWindow?: BrowserWindow) => void
): MenuItemConstructorOptions => {
  // Generating tab:jump array
  const tabJump: MenuItemConstructorOptions[] = [];
  for (let i = 1; i <= 9; i++) {
    // 9 is a special number because it means 'last'
    const target = i === 9 ? 'last' : `${i}`;
    tabJump.push({
      label: i === 9 ? t('menu.lastTab') : target,
      accelerator: commandKeys[`tab:jump:${target}`]
    });
  }

  return {
    role: 'window',
    label: t('menu.window'),
    submenu: [
      {
        role: 'minimize',
        label: t('menu.minimize'),
        accelerator: commandKeys['window:minimize']
      },
      {
        type: 'separator'
      },
      {
        // It's the same thing as clicking the green traffc-light on macOS
        role: 'zoom',
        label: t('menu.zoom'),
        accelerator: commandKeys['window:zoom']
      },
      {
        label: t('menu.selectTab'),
        submenu: [
          {
            label: t('menu.previousTab'),
            accelerator: commandKeys['tab:prev'],
            click: (item, focusedWindow) => {
              execCommand('tab:prev', focusedWindow as BrowserWindow);
            }
          },
          {
            label: t('menu.nextTab'),
            accelerator: commandKeys['tab:next'],
            click: (item, focusedWindow) => {
              execCommand('tab:next', focusedWindow as BrowserWindow);
            }
          },
          {
            type: 'separator'
          },
          ...tabJump
        ]
      },
      {
        type: 'separator'
      },
      {
        label: t('menu.selectPane'),
        submenu: [
          {
            label: t('menu.previousPane'),
            accelerator: commandKeys['pane:prev'],
            click: (item, focusedWindow) => {
              execCommand('pane:prev', focusedWindow as BrowserWindow);
            }
          },
          {
            label: t('menu.nextPane'),
            accelerator: commandKeys['pane:next'],
            click: (item, focusedWindow) => {
              execCommand('pane:next', focusedWindow as BrowserWindow);
            }
          }
        ]
      },
      {
        type: 'separator'
      },
      {
        role: 'front',
        label: t('menu.front')
      },
      {
        label: t('menu.keepOnTop'),
        click: (item, focusedWindow) => {
          execCommand('window:toggleKeepOnTop', focusedWindow as BrowserWindow);
        }
      },
      {
        role: 'togglefullscreen',
        label: t('menu.fullScreen'),
        accelerator: commandKeys['window:toggleFullScreen']
      }
    ]
  };
};

export default windowMenu;
