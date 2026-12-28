import type {BrowserWindow, MenuItemConstructorOptions} from 'electron';

import {t} from '../../i18n';

import languageMenu from './language';

const editMenu = (
  commandKeys: Record<string, string>,
  execCommand: (command: string, focusedWindow?: BrowserWindow) => void
) => {
  const submenu: MenuItemConstructorOptions[] = [
    {
      label: t('menu.undo'),
      accelerator: commandKeys['editor:undo'],
      enabled: false
    },
    {
      label: t('menu.redo'),
      accelerator: commandKeys['editor:redo'],
      enabled: false
    },
    {
      type: 'separator'
    },
    {
      label: t('menu.cut'),
      accelerator: commandKeys['editor:cut'],
      enabled: false
    },
    {
      role: 'copy',
      label: t('menu.copy'),
      command: 'editor:copy',
      accelerator: commandKeys['editor:copy'],
      registerAccelerator: true
    } as any,
    {
      role: 'paste',
      label: t('menu.paste'),
      accelerator: commandKeys['editor:paste'],
      registerAccelerator: true
    },
    {
      label: t('menu.selectAll'),
      accelerator: commandKeys['editor:selectAll'],
      click(item, focusedWindow) {
        execCommand('editor:selectAll', focusedWindow as BrowserWindow | undefined);
      }
    },
    {
      type: 'separator'
    },
    {
      label: t('menu.moveTo'),
      submenu: [
        {
          label: t('menu.previousWord'),
          accelerator: commandKeys['editor:movePreviousWord'],
          click(item, focusedWindow) {
            execCommand('editor:movePreviousWord', focusedWindow as BrowserWindow | undefined);
          }
        },
        {
          label: t('menu.nextWord'),
          accelerator: commandKeys['editor:moveNextWord'],
          click(item, focusedWindow) {
            execCommand('editor:moveNextWord', focusedWindow as BrowserWindow | undefined);
          }
        },
        {
          label: t('menu.lineBeginning'),
          accelerator: commandKeys['editor:moveBeginningLine'],
          click(item, focusedWindow) {
            execCommand('editor:moveBeginningLine', focusedWindow as BrowserWindow | undefined);
          }
        },
        {
          label: t('menu.lineEnd'),
          accelerator: commandKeys['editor:moveEndLine'],
          click(item, focusedWindow) {
            execCommand('editor:moveEndLine', focusedWindow as BrowserWindow | undefined);
          }
        }
      ]
    },
    {
      label: t('menu.delete'),
      submenu: [
        {
          label: t('menu.previousWord'),
          accelerator: commandKeys['editor:deletePreviousWord'],
          click(item, focusedWindow) {
            execCommand('editor:deletePreviousWord', focusedWindow as BrowserWindow | undefined);
          }
        },
        {
          label: t('menu.nextWord'),
          accelerator: commandKeys['editor:deleteNextWord'],
          click(item, focusedWindow) {
            execCommand('editor:deleteNextWord', focusedWindow as BrowserWindow | undefined);
          }
        },
        {
          label: t('menu.lineBeginning'),
          accelerator: commandKeys['editor:deleteBeginningLine'],
          click(item, focusedWindow) {
            execCommand('editor:deleteBeginningLine', focusedWindow as BrowserWindow | undefined);
          }
        },
        {
          label: t('menu.lineEnd'),
          accelerator: commandKeys['editor:deleteEndLine'],
          click(item, focusedWindow) {
            execCommand('editor:deleteEndLine', focusedWindow as BrowserWindow | undefined);
          }
        }
      ]
    },
    {
      type: 'separator'
    },
    {
      label: t('menu.clearBuffer'),
      accelerator: commandKeys['editor:clearBuffer'],
      click(item, focusedWindow) {
        execCommand('editor:clearBuffer', focusedWindow as BrowserWindow | undefined);
      }
    },
    {
      label: t('menu.search'),
      accelerator: commandKeys['editor:search'],
      click(item, focusedWindow) {
        execCommand('editor:search', focusedWindow as BrowserWindow | undefined);
      }
    }
  ];

  if (process.platform !== 'darwin') {
    submenu.push(
      {type: 'separator'},
      {
        label: t('menu.preferences'),
        accelerator: commandKeys['window:preferences'],
        click() {
          execCommand('window:preferences');
        }
      },
      languageMenu()
    );
  }

  return {
    label: t('menu.edit'),
    submenu
  };
};

export default editMenu;
