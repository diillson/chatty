import type en from './en';

const pt: Record<keyof typeof en, string> = {
  // Barra de menus
  'menu.shell': 'Shell',
  'menu.file': 'Arquivo',
  'menu.edit': 'Editar',
  'menu.view': 'Visualizar',
  'menu.tools': 'Ferramentas',
  'menu.window': 'Janela',
  'menu.help': 'Ajuda',

  // Menu do aplicativo
  'menu.about': 'Sobre o Chatty',
  'menu.checkForUpdates': 'Buscar Atualizações…',
  'menu.preferences': 'Preferências...',
  'menu.language': 'Idioma',
  'menu.languageAuto': 'Padrão do Sistema',
  'menu.services': 'Serviços',
  'menu.hide': 'Ocultar Chatty',
  'menu.hideOthers': 'Ocultar Outros',
  'menu.unhide': 'Mostrar Tudo',
  'menu.quitApp': 'Encerrar Chatty',

  // Shell / Arquivo
  'menu.newTab': 'Nova Aba',
  'menu.newWindow': 'Nova Janela',
  'menu.splitDown': 'Dividir para Baixo',
  'menu.splitRight': 'Dividir para a Direita',
  'menu.close': 'Fechar',
  'menu.closeWindow': 'Fechar Janela',
  'menu.quit': 'Sair',

  // Editar
  'menu.undo': 'Desfazer',
  'menu.redo': 'Refazer',
  'menu.cut': 'Recortar',
  'menu.copy': 'Copiar',
  'menu.paste': 'Colar',
  'menu.selectAll': 'Selecionar Tudo',
  'menu.moveTo': 'Mover para...',
  'menu.delete': 'Apagar...',
  'menu.previousWord': 'Palavra anterior',
  'menu.nextWord': 'Próxima palavra',
  'menu.lineBeginning': 'Início da linha',
  'menu.lineEnd': 'Fim da linha',
  'menu.clearBuffer': 'Limpar Buffer',
  'menu.search': 'Buscar',

  // Visualizar
  'menu.reload': 'Recarregar',
  'menu.fullReload': 'Recarregar por Completo',
  'menu.devTools': 'Ferramentas do Desenvolvedor',
  'menu.zoomReset': 'Redefinir Zoom',
  'menu.zoomIn': 'Aumentar Zoom',
  'menu.zoomOut': 'Diminuir Zoom',

  // Ferramentas
  'menu.updatePlugins': 'Atualizar plugins',
  'menu.installCli': 'Instalar o comando do Chatty no PATH',
  'menu.contextMenuAdd': 'Adicionar o Chatty ao menu de contexto do sistema',
  'menu.contextMenuRemove': 'Remover o Chatty do menu de contexto do sistema',

  // Janela
  'menu.minimize': 'Minimizar',
  'menu.zoom': 'Zoom',
  'menu.selectTab': 'Selecionar Aba',
  'menu.previousTab': 'Anterior',
  'menu.nextTab': 'Próxima',
  'menu.lastTab': 'Última',
  'menu.selectPane': 'Selecionar Painel',
  'menu.previousPane': 'Anterior',
  'menu.nextPane': 'Próximo',
  'menu.front': 'Trazer Todas para a Frente',
  'menu.keepOnTop': 'Alternar Sempre no Topo',
  'menu.fullScreen': 'Alternar Tela Cheia',

  // Ajuda
  'menu.website': 'Site do {0}',
  'menu.reportIssue': 'Relatar Problema',
  'issue.tooLarge':
    'Há dados demais para enviar direto ao GitHub. Eles serão copiados para a área de transferência: ' +
    'cole na página de problemas do GitHub que vai abrir.',

  // Botões
  'button.ok': 'OK',
  'button.cancel': 'Cancelar',

  // Sobre
  'about.title': 'Sobre o {0}',
  'about.renderers': 'Renderizadores: {0}',
  'about.plugins': 'Plugins: {0}',
  'about.noPlugins': 'nenhum',
  'about.tagline': 'O terminal com o agente ChatCLI embutido.',
  'about.credits1': 'Feito sobre o terminal de código aberto criado por Guillermo Rauch',
  'about.credits2': '(© Vercel, Inc.) e mantido pela QUINE Global. Licença MIT.',

  // Atualizações
  'update.available': 'Chatty {0} disponível',
  'update.download': 'Baixar',
  'update.restart': 'Reiniciar para atualizar',
  'update.whatsNew': 'Novidades',
  'update.copy': 'Copiar',
  'update.dismiss': 'Dispensar',
  'update.upToDate': 'O Chatty está atualizado',
  'update.version': 'Versão {0}',
  'update.current': 'Você tem a versão {0}.',
  'update.openDownloadPage': 'Abrir a página de download',
  'update.later': 'Depois',
  'update.checkFailed': 'Não foi possível buscar atualizações',

  // Configuração
  'config.warning': 'Aviso de configuração',
  'config.deprecatedCss': 'Sua configuração usa classes CSS obsoletas ({0})',
  'config.updated': 'Configuração atualizada',
  'config.reloaded': 'A configuração do Chatty foi recarregada!',
  'config.loadError': 'Erro ao carregar a configuração: {0}',
  'config.missingKey': 'Erro ao ler a configuração: falta a chave `config`',
  'config.parseError': 'Não foi possível ler o arquivo de configuração. Usando a configuração padrão.',
  'config.languageNotSaved': 'O idioma não foi salvo',
  'config.languageNotSavedDetail': 'Corrija o arquivo de configuração e escolha o idioma de novo ({0})',
  'shell.changed': 'A configuração do shell mudou!',
  'shell.changedDetail': 'Abra uma nova aba ou janela para usar o novo shell',

  // Plugins
  'plugins.warning': 'Aviso de plugin!',
  'plugins.deprecatedKeymaps': '"{0}" usa o manipulador obsoleto "extendKeymaps"',
  'plugins.updateInProgress': 'Atualização de plugins em andamento',
  'plugins.updateError': 'Erro ao atualizar os plugins.',
  'plugins.updated': 'Plugins atualizados',
  'plugins.updatedDetail': 'Reinicie o app ou recarregue em "{0}" > "{1}" para usar as atualizações!',
  'plugins.noChanges': 'Nenhuma mudança!',
  'plugins.error': 'Erro de plugin!',
  'plugins.noApi': 'O plugin "{0}" não expõe nenhum método da API de extensões',
  'plugins.loadFailed': 'O plugin "{0}" não carregou ({1})',
  'plugins.crashed': '"{0}" encontrou um erro. Veja os detalhes nas Ferramentas do Desenvolvedor.',
  'plugins.decorating': '"{0}" ao decorar {1}',
  'plugins.invalidReturnType': '"{0}": tipo de retorno inválido em `{1}`',
  'plugins.writeError': 'Ocorreu um erro ao gravar em {0}',

  // Plugins, numa janela
  'plugins.windowError': 'Erro de plugin',
  'plugins.windowErrorDetail': 'Ocorreu um erro. Veja os detalhes nas Ferramentas do Desenvolvedor',
  'plugins.errorIn': '{0}: ocorreu um erro em `{1}`. Veja os detalhes nas Ferramentas do Desenvolvedor.',
  'plugins.noRender': '{0}: valor de retorno inválido em `{1}`. Não há método `render`. Retorne um `React.Component`.',
  'plugins.decoratingDisabled':
    'Os plugins que decoram {0} foram desativados porque um plugin falhou. Veja os detalhes nas Ferramentas do Desenvolvedor.',
  'plugins.loadError': 'Erro ao carregar plugin',
  'plugins.loadErrorDetail': '"{0}" não carregou na janela. Veja os detalhes nas Ferramentas do Desenvolvedor.',
  'plugins.objectExpected': '{0}: valor de retorno inválido em `{1}` (esperado um objeto).',
  'plugins.invalidReturn': '{0}: valor de retorno inválido em `{1}`.',

  // Ferramenta de linha de comando
  'cli.installed': 'Comando do Chatty instalado',
  'cli.restartComputer': 'Talvez seja preciso reiniciar o computador para concluir a instalação.',
  'cli.installFailed': 'A instalação do comando do Chatty falhou',
  'cli.pathFailed': 'Não foi possível adicionar o comando do Chatty ao PATH do usuário {0}',
  'cli.symlinkCreated': 'Link simbólico criado em {0}',
  'cli.unsupportedPlatform': 'Plataforma não suportada: {0}',
  'cli.fileExists': 'O arquivo já existe: {0}',
  'cli.symlinkFailed': 'Não foi possível criar o link simbólico: {0}',
  'cli.mkdirFailed': 'Não foi possível criar o diretório {0} - {1}',
  'cli.needPrivileges':
    'É preciso conceder privilégios elevados para adicionar o comando do Chatty ao PATH\nOu você pode executar\n{0}',
  'cli.copyCommand': 'Copiar Comando',
  'contextMenu.openHere': 'Abrir o &Chatty aqui',

  // Janela
  'tab.new': 'Nova Aba',
  'open.failed': 'Não foi possível abrir o caminho',
  'open.missing': '"{0}" não existe.',
  'search.placeholder': 'Buscar',
  'search.matchCase': 'Diferenciar Maiúsculas',
  'search.wholeWord': 'Palavra Inteira',
  'search.regex': 'Usar Expressão Regular',
  'search.noResults': 'Sem resultados',
  'search.count': '{0} de {1}',
  'search.previous': 'Resultado Anterior',
  'search.next': 'Próximo Resultado',
  'search.close': 'Fechar'
};

export default pt;
