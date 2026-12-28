import type {BaseWindow, MenuItemConstructorOptions} from 'electron';

import {t} from '../../i18n';

const shellMenu = (
  commandKeys: Record<string, string>,
  execCommand: (command: string, focusedWindow?: BaseWindow) => void,
  profiles: string[]
): MenuItemConstructorOptions => {
  const isMac = process.platform === 'darwin';

  return {
    label: isMac ? t('menu.shell') : t('menu.file'),
    submenu: [
      {
        label: t('menu.newTab'),
        accelerator: commandKeys['tab:new'],
        click(item, focusedWindow) {
          execCommand('tab:new', focusedWindow);
        }
      },
      {
        label: t('menu.newWindow'),
        accelerator: commandKeys['window:new'],
        click(item, focusedWindow) {
          execCommand('window:new', focusedWindow);
        }
      },
      {
        type: 'separator'
      },
      {
        label: t('menu.splitDown'),
        accelerator: commandKeys['pane:splitDown'],
        click(item, focusedWindow) {
          execCommand('pane:splitDown', focusedWindow);
        }
      },
      {
        label: t('menu.splitRight'),
        accelerator: commandKeys['pane:splitRight'],
        click(item, focusedWindow) {
          execCommand('pane:splitRight', focusedWindow);
        }
      },
      {
        type: 'separator'
      },
      ...profiles.map((profile): MenuItemConstructorOptions => ({
        label: profile,
        submenu: [
          {
            label: t('menu.newTab'),
            accelerator: commandKeys[`tab:new:${profile}`],
            click(item, focusedWindow) {
              execCommand(`tab:new:${profile}`, focusedWindow);
            }
          },
          {
            label: t('menu.newWindow'),
            accelerator: commandKeys[`window:new:${profile}`],
            click(item, focusedWindow) {
              execCommand(`window:new:${profile}`, focusedWindow);
            }
          },
          {
            type: 'separator'
          },
          {
            label: t('menu.splitDown'),
            accelerator: commandKeys[`pane:splitDown:${profile}`],
            click(item, focusedWindow) {
              execCommand(`pane:splitDown:${profile}`, focusedWindow);
            }
          },
          {
            label: t('menu.splitRight'),
            accelerator: commandKeys[`pane:splitRight:${profile}`],
            click(item, focusedWindow) {
              execCommand(`pane:splitRight:${profile}`, focusedWindow);
            }
          }
        ]
      })),
      {
        type: 'separator'
      },
      {
        label: t('menu.close'),
        accelerator: commandKeys['pane:close'],
        click(item, focusedWindow) {
          execCommand('pane:close', focusedWindow);
        }
      },
      {
        label: isMac ? t('menu.closeWindow') : t('menu.quit'),
        role: 'close',
        accelerator: commandKeys['window:close']
      }
    ]
  };
};

export default shellMenu;
