# Ajustes de Contratos

Calculadora de ajuste de contratos para a reforma tributária (EC 132/2023 e LC 214/2025): contratos **fechados até 28/02/2027 e faturados a partir de 01/03/2027**.

Ela compara o contrato pelas regras antigas (com PIS/Cofins) com o faturamento em 2027 (CBS cheia, IBS de teste de 0,1%, ISS e ICMS inteiros) e mostra o valor da nota que mantém a receita líquida da empresa.

## O que faz

- Lucro Real, Lucro Presumido e Simples Nacional (CBS dentro do DAS ou por fora).
- Empreitada de construção civil (redução de 50%), outros serviços e material ou produto.
- Cálculo pelo total ou item a item, com quantos itens forem precisos.
- Créditos novos do fornecedor: T2 (SG&A) e T3 (matéria-prima), pelo custo ou com o crédito pronto.
- Passo a passo do cálculo, comparação e reequilíbrio.
- Dados da empresa, do cliente e do contrato ou pedido.
- Salva em **PDF** e **Excel**, e copia um resumo em texto.
- Funciona sem internet. Os dados ficam só no aparelho de quem usa.

> Estimativa para planejamento e negociação. A alíquota de referência da CBS de 2027 ainda é estimada. Confirme com o seu contador antes de emitir notas ou assinar aditivos.

## Como usar

**No navegador:** abra o endereço do GitHub Pages do repositório (`https://SEU-USUARIO.github.io/ajustes-de-contratos/`). No Chrome ou no Edge, o botão **Instalar app** (ou o ícone de instalar na barra de endereço) instala a calculadora como um app, que abre sem internet. No celular, use "Adicionar à tela inicial".

**No Windows:** baixe o instalador `Ajustes-de-Contratos-Setup-<versão>.exe` na página **Releases** do repositório e execute. O instalador não tem assinatura digital, então o Windows pode mostrar "O Windows protegeu o computador": clique em **Mais informações** e depois em **Executar assim mesmo**.

## Publicação automática

Dois fluxos do GitHub Actions publicam tudo sozinhos:

| Fluxo | Quando roda | O que faz |
|---|---|---|
| `site.yml` | a cada envio para a branch `main` | publica a pasta `web/` no GitHub Pages |
| `instalador.yml` | a cada envio para a `main` | se ainda não existe a Release `v<versão>` do `package.json`, gera o instalador do Windows e cria a Release |

Para lançar uma versão nova do instalador, aumente `"version"` no `package.json` (por exemplo, de `1.0.0` para `1.0.1`) e envie. O site é atualizado a cada envio, mesmo sem mudar a versão.

**Uma vez só, depois do primeiro envio:** em **Settings > Pages**, escolha **Source: GitHub Actions**. Depois, em **Actions**, rode de novo o fluxo "Site (GitHub Pages)" se ele tiver falhado antes dessa configuração.

## Primeiro envio para o GitHub

1. Crie um repositório vazio no GitHub chamado `ajustes-de-contratos` (sem README, sem .gitignore).
2. Envie esta pasta, de um destes jeitos:
   - **GitHub Desktop:** *File > Add local repository*, escolha esta pasta, aceite criar o repositório, faça o commit e clique em *Publish repository*.
   - **Git na linha de comando** (instale em https://git-scm.com):

     ```powershell
     git init -b main
     git add .
     git commit -m "Primeira versão do Ajustes de Contratos"
     git remote add origin https://github.com/SEU-USUARIO/ajustes-de-contratos.git
     git push -u origin main
     ```

3. Faça a configuração do Pages descrita acima. Em alguns minutos o site e a Release ficam prontos.

## Desenvolvimento

Precisa do Node.js 20 ou mais novo.

```powershell
npm install          # instala Electron, electron-builder e as bibliotecas
npm start            # abre o app de computador
npm run web          # serve a versão web em http://localhost:8080
npm run dist:win     # gera o instalador do Windows em dist/
```

Outros comandos:

- `npm run vendor`: copia jsPDF, jsPDF-AutoTable, SheetJS e a fonte Hanken Grotesk de `node_modules` para `web/vendor` e `web/fonts`. Rode depois de atualizar essas bibliotecas.
- `npm run icons`: gera de novo os ícones em `web/icons` e `build/icon.png` (Windows).
- `npm run dist:mac` e `npm run dist:linux`: instaladores para macOS e Linux, rodando nesses sistemas.

## Estrutura

```
web/                 a calculadora (também é o site e o conteúdo do app)
  index.html         página única: interface, cálculo e exportação
  manifest.webmanifest, sw.js   app instalável e uso offline (PWA)
  vendor/  fonts/  icons/       bibliotecas, fonte e ícones locais
electron/main.js     janela do app de computador
scripts/             vendor.js (copia bibliotecas) e icons.ps1 (gera ícones)
build/icon.png       ícone do instalador
.github/workflows/   publicação automática (site e instalador)
```

Ao mudar arquivos de `web/` que não sejam o `index.html`, aumente o nome do cache em `web/sw.js` (`ajustes-de-contratos-v1` → `v2`) para os apps instalados receberem a atualização.

## Licença

Ainda sem licença definida. Escolha uma em *Add file > Create new file > LICENSE* no GitHub antes de tornar o repositório público, se quiser permitir o uso por outras pessoas.
