import type {BrowserWindow, MenuItemConstructorOptions} from 'electron';

import {t} from '../../i18n';

const toolsMenu = (
  commands: Record<string, string>,
  execCommand: (command: string, focusedWindow?: BrowserWindow) => void
): MenuItemConstructorOptions => {
  return {
    label: t('menu.tools'),
    submenu: [
      {
        label: t('menu.updatePlugins'),
        accelerator: commands['plugins:update'],
        click() {
          execCommand('plugins:update');
        }
      },
      {
        label: t('menu.installCli'),
        click() {
          execCommand('cli:install');
        }
      },
      {
        type: 'separator'
      },
      ...(process.platform === 'win32'
        ? <MenuItemConstructorOptions[]>[
            {
              label: t('menu.contextMenuAdd'),
              click() {
                execCommand('systemContextMenu:add');
              }
            },
            {
              label: t('menu.contextMenuRemove'),
              click() {
                execCommand('systemContextMenu:remove');
              }
            },
            {
              type: 'separator'
            }
          ]
        : [])
    ]
  };
};

export default toolsMenu;
