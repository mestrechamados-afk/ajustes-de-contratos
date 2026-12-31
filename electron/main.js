// Ajustes de Contratos — janela do app para Windows, macOS e Linux.
// A calculadora é a mesma página de web/index.html; tudo roda localmente.
const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');

app.setAppUserModelId('br.app.ajustesdecontratos');

let janela = null;

function criarJanela() {
  janela = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 420,
    minHeight: 600,
    title: 'Ajustes de Contratos',
    backgroundColor: '#f3f3f0',
    icon: path.join(__dirname, '..', 'web', 'icons', 'icon-512.png'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  janela.loadFile(path.join(__dirname, '..', 'web', 'index.html'));

  // Links externos abrem no navegador do sistema, nunca dentro do app.
  janela.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  janela.webContents.on('will-navigate', (evento, url) => {
    if (!url.startsWith('file:')) {
      evento.preventDefault();
      if (/^https?:\/\//.test(url)) shell.openExternal(url);
    }
  });

  janela.on('closed', () => { janela = null; });
}

function montarMenu() {
  const modelo = [
    {
      label: 'Arquivo',
      submenu: [{ role: 'quit', label: 'Sair' }]
    },
    {
      label: 'Editar',
      submenu: [
        { role: 'undo', label: 'Desfazer' },
        { role: 'redo', label: 'Refazer' },
        { type: 'separator' },
        { role: 'cut', label: 'Recortar' },
        { role: 'copy', label: 'Copiar' },
        { role: 'paste', label: 'Colar' },
        { role: 'selectAll', label: 'Selecionar tudo' }
      ]
    },
    {
      label: 'Exibir',
      submenu: [
        { role: 'reload', label: 'Recarregar' },
        { type: 'separator' },
        { role: 'resetZoom', label: 'Tamanho original' },
        { role: 'zoomIn', label: 'Aumentar' },
        { role: 'zoomOut', label: 'Diminuir' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: 'Tela cheia' }
      ]
    },
    {
      label: 'Ajuda',
      submenu: [
        {
          label: 'Sobre o Ajustes de Contratos',
          click: () => dialog.showMessageBox(janela, {
            type: 'info',
            title: 'Sobre',
            message: `Ajustes de Contratos ${app.getVersion()}`,
            detail: 'Calculadora de ajuste de contratos para a reforma tributária (CBS/IBS). Estimativa para planejamento: confirme com o seu contador. Os dados ficam só neste computador.'
          })
        }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(modelo));
}

// Uma instância só: abrir de novo traz a janela para a frente.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (janela) {
      if (janela.isMinimized()) janela.restore();
      janela.focus();
    }
  });

  app.whenReady().then(() => {
    montarMenu();
    criarJanela();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) criarJanela();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
