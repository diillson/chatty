// The words Chatty shows, in English. Every other language has the same keys.
// `{0}`, `{1}` stand for values given at the point of use.

const en = {
  // Menu bar
  'menu.shell': 'Shell',
  'menu.file': 'File',
  'menu.edit': 'Edit',
  'menu.view': 'View',
  'menu.tools': 'Tools',
  'menu.window': 'Window',
  'menu.help': 'Help',

  // Application menu
  'menu.about': 'About Chatty',
  'menu.checkForUpdates': 'Check for Updates…',
  'menu.preferences': 'Preferences...',
  'menu.language': 'Language',
  'menu.languageAuto': 'System Default',
  'menu.services': 'Services',
  'menu.hide': 'Hide Chatty',
  'menu.hideOthers': 'Hide Others',
  'menu.unhide': 'Show All',
  'menu.quitApp': 'Quit Chatty',

  // Shell / File
  'menu.newTab': 'New Tab',
  'menu.newWindow': 'New Window',
  'menu.splitDown': 'Split Down',
  'menu.splitRight': 'Split Right',
  'menu.close': 'Close',
  'menu.closeWindow': 'Close Window',
  'menu.quit': 'Quit',

  // Edit
  'menu.undo': 'Undo',
  'menu.redo': 'Redo',
  'menu.cut': 'Cut',
  'menu.copy': 'Copy',
  'menu.paste': 'Paste',
  'menu.selectAll': 'Select All',
  'menu.moveTo': 'Move to...',
  'menu.delete': 'Delete...',
  'menu.previousWord': 'Previous word',
  'menu.nextWord': 'Next word',
  'menu.lineBeginning': 'Line beginning',
  'menu.lineEnd': 'Line end',
  'menu.clearBuffer': 'Clear Buffer',
  'menu.search': 'Search',

  // View
  'menu.reload': 'Reload',
  'menu.fullReload': 'Full Reload',
  'menu.devTools': 'Developer Tools',
  'menu.zoomReset': 'Reset Zoom Level',
  'menu.zoomIn': 'Zoom In',
  'menu.zoomOut': 'Zoom Out',

  // Tools
  'menu.updatePlugins': 'Update plugins',
  'menu.installCli': 'Install Chatty CLI command in PATH',
  'menu.contextMenuAdd': 'Add Chatty to system context menu',
  'menu.contextMenuRemove': 'Remove Chatty from system context menu',

  // Window
  'menu.minimize': 'Minimize',
  'menu.zoom': 'Zoom',
  'menu.selectTab': 'Select Tab',
  'menu.previousTab': 'Previous',
  'menu.nextTab': 'Next',
  'menu.lastTab': 'Last',
  'menu.selectPane': 'Select Pane',
  'menu.previousPane': 'Previous',
  'menu.nextPane': 'Next',
  'menu.front': 'Bring All to Front',
  'menu.keepOnTop': 'Toggle Always on Top',
  'menu.fullScreen': 'Toggle Full Screen',

  // Help
  'menu.website': '{0} Website',
  'menu.reportIssue': 'Report Issue',
  'issue.tooLarge':
    'There is too much data to send to GitHub directly. The data will be copied to the clipboard, ' +
    'please paste it into the GitHub issue page that will open.',

  // Buttons
  'button.ok': 'OK',
  'button.cancel': 'Cancel',

  // About
  'about.title': 'About {0}',
  'about.renderers': 'Renderers: {0}',
  'about.plugins': 'Plugins: {0}',
  'about.noPlugins': 'none',
  'about.tagline': 'The terminal with the ChatCLI agent built in.',
  'about.credits1': 'Built on the open-source terminal created by Guillermo Rauch',
  'about.credits2': '(© Vercel, Inc.) and maintained by QUINE Global. MIT License.',

  // Updates
  'update.available': 'Chatty {0} is available',
  'update.download': 'Download',
  'update.restart': 'Restart to update',
  'update.whatsNew': "What's new",
  'update.copy': 'Copy',
  'update.dismiss': 'Dismiss',
  'update.upToDate': 'Chatty is up to date',
  'update.version': 'Version {0}',
  'update.current': 'You have version {0}.',
  'update.openDownloadPage': 'Open the download page',
  'update.later': 'Later',
  'update.checkFailed': 'Could not check for updates',

  // Configuration
  'config.warning': 'Configuration warning',
  'config.deprecatedCss': 'Your configuration uses some deprecated CSS classes ({0})',
  'config.updated': 'Configuration updated',
  'config.reloaded': 'Chatty configuration reloaded!',
  'config.loadError': 'Error loading config: {0}',
  'config.missingKey': 'Error reading configuration: `config` key is missing',
  'config.parseError': "Couldn't parse config file. Using default config instead.",
  'config.languageNotSaved': 'The language was not saved',
  'config.languageNotSavedDetail': 'Fix the configuration file and choose the language again ({0})',
  'shell.changed': 'Shell configuration changed!',
  'shell.changedDetail': 'Open a new tab or window to start using the new shell',

  // Plugins
  'plugins.warning': 'Plugin warning!',
  'plugins.deprecatedKeymaps': '"{0}" use deprecated "extendKeymaps" handler',
  'plugins.updateInProgress': 'Plugin update in progress',
  'plugins.updateError': 'Error updating plugins.',
  'plugins.updated': 'Plugins Updated',
  'plugins.updatedDetail': 'Restart the app or hot-reload with "{0}" > "{1}" to enjoy the updates!',
  'plugins.noChanges': 'No changes!',
  'plugins.error': 'Plugin error!',
  'plugins.noApi': 'Plugin "{0}" does not expose any extension API methods',
  'plugins.loadFailed': 'Plugin "{0}" failed to load ({1})',
  'plugins.crashed': '"{0}" has encountered an error. Check Developer Tools for details.',
  'plugins.decorating': '"{0}" when decorating {1}',
  'plugins.invalidReturnType': '"{0}": invalid return type for `{1}`',
  'plugins.writeError': 'An error occurred writing to {0}',

  // Plugins, in a window
  'plugins.windowError': 'Plugin error',
  'plugins.windowErrorDetail': 'Error occurred. Check Developer Tools for details',
  'plugins.errorIn': '{0}: Error occurred in `{1}`. Check Developer Tools for details.',
  'plugins.noRender':
    '{0}: Invalid return value of `{1}`. No `render` method found. Please return a `React.Component`.',
  'plugins.decoratingDisabled':
    'Plugins decorating {0} has been disabled because of a plugin crash. Check Developer Tools for details.',
  'plugins.loadError': 'Plugin load error',
  'plugins.loadErrorDetail': '"{0}" failed to load in the renderer process. Check Developer Tools for details.',
  'plugins.objectExpected': '{0}: Invalid return value of `{1}` (object expected).',
  'plugins.invalidReturn': '{0}: Invalid return value of `{1}`.',

  // Command line tool
  'cli.installed': 'Chatty CLI installed',
  'cli.restartComputer': 'You may need to restart your computer to complete this installation process.',
  'cli.installFailed': 'Chatty CLI installation failed',
  'cli.pathFailed': 'Failed to add Chatty CLI path to user PATH {0}',
  'cli.symlinkCreated': 'Symlink created at {0}',
  'cli.unsupportedPlatform': 'Unsupported platform {0}',
  'cli.fileExists': 'File already exists: {0}',
  'cli.symlinkFailed': 'Symlink creation failed: {0}',
  'cli.mkdirFailed': 'Failed to create directory {0} - {1}',
  'cli.needPrivileges': 'You need to grant elevated privileges to add Chatty CLI to PATH\nOr you can run\n{0}',
  'cli.copyCommand': 'Copy Command',
  'contextMenu.openHere': 'Open &Chatty here',

  // Window
  'tab.new': 'New Tab',
  'open.failed': 'Unable to open path',
  'open.missing': '"{0}" doesn\'t exist.',
  'search.placeholder': 'Search',
  'search.matchCase': 'Match Case',
  'search.wholeWord': 'Match Whole Word',
  'search.regex': 'Use Regular Expression',
  'search.noResults': 'No results',
  'search.count': '{0} of {1}',
  'search.previous': 'Previous Match',
  'search.next': 'Next Match',
  'search.close': 'Close'
};

export default en;
