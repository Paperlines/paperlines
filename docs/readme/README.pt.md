<div align="center">

<a href="https://paperlines.github.io/paperlines/"><img src="../../src/assets/logo-128.png" alt="Logotipo do Paperlines" width="112" height="112" /></a>

<h1>Paperlines<br />&#8203;<sup><sub><em>Nanos gigantum humeris insidentes</em></sub></sup></h1>

**Seus artigos, suas notas e como eles se citam, em um só app local.**

Um gerenciador de referências gratuito e de código aberto para macOS, Windows e Linux: seus artigos, suas notas e um mapa vivo de como eles se citam, em um só app no seu próprio computador.

<!-- the release workflow points these buttons at each new version -->
<a href="https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.dmg"><img src="../assets/readme/download-macos.svg" alt="Baixar para macOS (Apple Silicon)" height="52" /></a> <a href="https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64-setup.exe"><img src="../assets/readme/download-windows.svg" alt="Baixar para Windows" height="52" /></a> <a href="https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_amd64.AppImage"><img src="../assets/readme/download-linux.svg" alt="Baixar para Linux (AppImage)" height="52" /></a>

[![Última versão](https://img.shields.io/github/v/release/Paperlines/paperlines?color=0e7490)](https://github.com/Paperlines/paperlines/releases/latest) [![Downloads](https://img.shields.io/github/downloads/Paperlines/paperlines/total?color=0e7490)](https://github.com/Paperlines/paperlines/releases) [![CI](https://github.com/Paperlines/paperlines/actions/workflows/ci.yml/badge.svg)](https://github.com/Paperlines/paperlines/actions/workflows/ci.yml) [![Licença: AGPL v3+](https://img.shields.io/badge/licence-AGPL--3.0--or--later-0e7490)](../../LICENSE) [![Último commit](https://img.shields.io/github/last-commit/Paperlines/paperlines?color=0e7490)](https://github.com/Paperlines/paperlines/commits/main) [![Estrelas](https://img.shields.io/github/stars/Paperlines/paperlines?style=social)](https://github.com/Paperlines/paperlines/stargazers)

[**Baixar**](#download) · [Recursos](#why-paperlines) · [Linha de comando e MCP](#command-line-and-ai-assistants) · [Perguntas frequentes](#questions-people-ask) · [Contribuir](../../.github/CONTRIBUTING.md)

Gratuito · Código aberto · Sem conta · Sem nuvem · Sem telemetria

[English](../../README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · **Português (Brasil)** · [Русский](README.ru.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md)

</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/hero-dark.png" />
    <img src="../assets/readme/hero-light.png" alt="Paperlines: a biblioteca, uma nota de artigo com fórmulas e links, e o leitor de PDF lado a lado" width="100%" />
  </picture>
</p>

<a id="why-paperlines"></a>

## Por que o Paperlines

A leitura de pesquisa acontece em três lugares ao mesmo tempo: um gerenciador de referências, um app de notas e uma pilha de PDFs. O Paperlines reúne tudo em uma só janela, no seu próprio computador.

- **Reunir.** Solte PDFs, EPUBs ou pastas inteiras, cole um DOI, um ID do arXiv ou do PubMed, ou importe BibTeX, RIS, CSL-JSON ou a sua biblioteca do Zotero. Os metadados são completados a partir do Crossref e do OpenAlex, e você revisa tudo antes de salvar.
- **Ler e anotar.** Um leitor de PDF rápido, com destaques em cores que significam algo (ideia-chave, método, discordo…), sublinhados e seleções de área. “Citar na nota” leva um destaque para a sua nota, com um link de volta à página.
- **Escrever notas que se conectam.** Cada artigo tem uma nota; também há notas livres e notas de projeto. Markdown com `[[links]]`, citações `@citekey`, backlinks, tabelas e fórmulas em LaTeX, renderizados enquanto você digita.
- **Ver como os artigos se conectam.** As listas de referências são buscadas uma vez e guardadas em cache; o grafo de citações mostra quais dos *seus* artigos citam quais, e se atualiza offline conforme você adiciona mais.
- **Citar em qualquer lugar.** Cerca de 80 estilos de citação, arquivos BibTeX sempre atualizados para o LaTeX e exportação de tudo, inclusive a biblioteca inteira em uma única pasta.
- **Seu.** Um arquivo SQLite e seus PDFs, em uma pasta que você escolhe. Backups diários, restauração com um clique. Nada sai do seu computador, exceto as buscas que você pedir.

## Um grafo de citações para pensar

<p align="center">
  <img src="../assets/readme/graph.png" alt="O grafo de citações no layout Árvore, com os artigos-chave de um projeto em etapas numeradas" width="100%" />
</p>

- Os artigos flutuam em um layout de forças ao vivo: arraste um e os vizinhos o acompanham; passe o mouse para destacar o que ele cita (azul) e o que o cita (laranja).
- Preenchidos com a cor do projeto, com borda conforme o status de leitura. Filtros por anos, etiquetas, projetos, status e um grafo local em torno de um artigo.
- **Artigos-chave (espinha):** marque os artigos em que um projeto se apoia, etapa por etapa. O layout **Árvore** faz o resto da área crescer a partir deles; **Círculo** agrupa tudo por projeto e ano.
- **Conexões tipificadas**, segundo o seu julgamento: um artigo *estende*, *contradiz*, *replica* ou *aplica o método* de outro, com uma nota e um destaque como evidência.

## Descubra o que ler em seguida

<p align="center">
  <img src="../assets/readme/citing.png" alt="As citações de um artigo e os artigos que o citam, ordenados do mais citado ao menos citado" width="100%" />
</p>

- **Artigos que citam este:** para qualquer artigo, os 2.000 trabalhos mais citados que o citam, em todo o OpenAlex. Ordene por **mais conectados** para ver os que também citam outros artigos da sua biblioteca, em geral as melhores próximas leituras.
- **Busca online** no OpenAlex, Semantic Scholar, arXiv, PubMed, Crossref, Europe PMC, DataCite e DOAJ ao mesmo tempo, reunida em uma única lista que marca o que você já tem. Tudo gratuito.
- Duplicatas são encontradas e mescladas sem perder nenhuma nota ou destaque.

## Salve artigos pelo navegador

<p align="center">
  <a href="https://chromewebstore.google.com/detail/paperlines/ooldfogehieegmochobljichkajignkf"><img src="../assets/readme/extension.png" alt="A extensão do Paperlines na página de um artigo, pronta para salvar o artigo e o PDF" width="100%" /></a>
</p>

- **Um clique no artigo:** na página de uma revista, no arXiv, no PubMed ou em um link de DOI, o botão do Paperlines mostra o artigo encontrado (título, autores, ano, periódico, identificadores) e o salva, com o PDF.
- **Sabe o que você já tem:** avisa quando o artigo já está na sua biblioteca; um artigo que você tem sem PDF recebe o PDF em vez de uma duplicata.
- **Suas assinaturas funcionam:** o PDF é baixado com o seu próprio login no navegador.
- **Privada:** só lê uma página quando você clica e entrega o que encontra ao Paperlines no seu computador, nunca a um servidor. Funciona até com o app fechado.
- **Funciona no** Google Chrome, Microsoft Edge, Brave, Arc, Vivaldi e Chromium.

**👉 [Adicione o Paperlines ao seu navegador](https://chromewebstore.google.com/detail/paperlines/ooldfogehieegmochobljichkajignkf)** e depois clique em **Conectar** em **Configurações → Extensão do navegador** no app.

## Traga o seu próprio assistente de IA

<p align="center">
  <img src="../assets/readme/assistants.png" alt="Configurações → Assistentes de IA com as três skills do Paperlines" width="80%" />
</p>

- **Painel do assistente (⌘J):** converse com o seu próprio Claude Code ou Codex sobre o artigo, o PDF ou a nota que você tem aberto. Ele fica somente leitura até você permitir edições, e cada mudança que ele faz é mostrada.
- **Conexão com um clique** para Claude Code, Claude Desktop, Codex, Antigravity, Gemini CLI, Grok e Cursor, pelo servidor MCP integrado, com três skills: trabalhar com os seus artigos, escrever notas de artigo estruturadas (cada ponto ligado ao seu destaque no PDF) e procurar os artigos que faltam para você.
- As sugestões chegam à caixa **Artigos sugeridos** de um projeto. Nada entra na sua biblioteca sem o seu clique.

<a id="download"></a>

## Baixar

<!-- the release workflow updates these links to each new version -->
| Plataforma | Instalador | Outros formatos |
| --- | --- | --- |
| **macOS**, Apple Silicon (M1 e posteriores) | [Paperlines_0.1.10_aarch64.dmg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.dmg) | [.pkg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.pkg) |
| **macOS**, Intel | [Paperlines_0.1.10_x64.dmg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64.dmg) | [.pkg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64.pkg) |
| **Windows** 10/11, x64 | [Paperlines_0.1.10_x64-setup.exe](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64-setup.exe) (sem precisar de administrador) | [.msi](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64_en-US.msi) |
| **Linux**, x86_64 | [Paperlines_0.1.10_amd64.AppImage](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_amd64.AppImage) | [.deb](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_amd64.deb) · [.rpm](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines-0.1.10-1.x86_64.rpm) · [CLI](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/paperlines-x86_64-unknown-linux-gnu) |
| **Linux**, aarch64 | [Paperlines_0.1.10_aarch64.AppImage](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.AppImage) | [.deb](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_arm64.deb) · [.rpm](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines-0.1.10-1.aarch64.rpm) · [CLI](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/paperlines-aarch64-unknown-linux-gnu) |
| **NixOS** | `nix profile install github:Paperlines/paperlines` | veja as notas abaixo |

Todos os arquivos estão na [página de versões](https://github.com/Paperlines/paperlines/releases/latest). Os pacotes para Linux exigem glibc 2.35 ou mais recente (Ubuntu 22.04, Debian 12, Fedora 36 e posteriores).

**Extensão do navegador (Chrome, Edge, Brave, Arc, Vivaldi):** salve o artigo que você está lendo, e o PDF dele, com um clique. [Adicione-a pela Chrome Web Store](https://chromewebstore.google.com/detail/paperlines/ooldfogehieegmochobljichkajignkf) e depois clique em **Conectar** em **Configurações → Extensão do navegador** no app. Um [.zip](https://github.com/Paperlines/paperlines/releases/latest/download/paperlines-browser-extension.zip) também está disponível para navegadores sem a loja.

### Atualizações, dentro do app

<p align="center">
  <img src="../assets/readme/update.png" alt="A janela de atualização: as novidades, quem fez, Atualizar agora ou Depois" width="420" />
</p>

Quando sai uma nova versão, o Paperlines avisa na próxima vez que abrir: as novidades, quem trabalhou nela e **Atualizar agora** ou **Depois**. As atualizações são assinadas e verificadas antes de serem instaladas. O app para macOS, os instaladores do Windows e o AppImage se atualizam sozinhos; as instalações `.deb`, `.rpm` e Nix se atualizam pelo gerenciador de pacotes. Desative a verificação em Configurações → Geral; o modo offline nunca verifica.

<details>
<summary>Notas por plataforma: macOS, primeira abertura no Windows, Linux, NixOS, COSMIC/Wayland</summary>

**macOS.** Abra o `.dmg` e arraste o Paperlines para Aplicativos. Os downloads são assinados e notarizados pela Apple, então abrem sem aviso. Para o comando `paperlines`, use **Configurações → Linha de comando**, ou instale o `.pkg`: ele coloca o app em Aplicativos e o comando em `/usr/local/bin`. Para desinstalar, apague o app (e `/usr/local/bin/paperlines`); sua biblioteca continua onde está.

**Primeira abertura no Windows.** Se o Windows mostrar “O Windows protegeu o computador”, clique em **Mais informações → Executar assim mesmo**. Versões assinadas para Windows estão a caminho ([política de assinatura de código](../code-signing.md)).

**Linux.** Os pacotes `.deb` e `.rpm` instalam a CLI como `paperlines`. Para o AppImage, coloque o arquivo separado `paperlines-<triple>` no seu PATH, ou use **Configurações → Linha de comando → Instalar ferramenta de linha de comando**.

**NixOS.** O repositório é um flake que compila o app e a CLI a partir do código-fonte (x86_64 e aarch64):

```sh
nix run github:Paperlines/paperlines            # try it
nix profile install github:Paperlines/paperlines
```

Em uma configuração do NixOS ou do home-manager, adicione o flake como entrada e use o overlay dele:

```nix
nixpkgs.overlays = [ inputs.paperlines.overlays.default ];
environment.systemPackages = [ pkgs.paperlines ];   # or home.packages
```

Isso instala o app com a entrada de desktop e o ícone, além do comando `paperlines`. Observações:
- As chaves de API vão para o Secret Service. Ative um (`services.gnome.gnome-keyring.enable = true;`, ou KeePassXC); sem ele, elas ficam em um arquivo criptografado.
- O AppImage não roda no NixOS como está; use o flake (ou `appimage-run`).

**COSMIC (e outros desktops Wayland).** Feito para o COSMIC, mas ainda não testado nele, então relatos são bem-vindos:
- O claro/escuro segue a configuração do desktop (lida do portal de desktop XDG, que COSMIC, GNOME e KDE usam), inclusive quando muda com o app aberto. O tema **Sistema** nas Configurações significa isso.
- A janela tem um ID de app próprio, então o dock mostra o ícone certo e agrupa a janela com o seu lançador.
- No driver da NVIDIA sob Wayland, o renderizador DMA-BUF do WebKitGTK é desativado automaticamente (nele a janela aparece em branco). Defina `WEBKIT_DISABLE_DMABUF_RENDERER=0` para mantê-lo ativo.
- Os diálogos de arquivo são os do GTK. A janela não tem barra de título nem barra de menus do sistema: a barra superior do próprio Paperlines tem os botões da janela, e você a arrasta para mover a janela.

</details>

<a id="command-line-and-ai-assistants"></a>

## Linha de comando e assistentes de IA

O comando `paperlines` trabalha na mesma biblioteca do app. O `.pkg` do macOS o instala; nos outros sistemas, use **Configurações → Linha de comando → Instalar ferramenta de linha de comando**.

<details>
<summary>Comandos</summary>

O `.pkg` do macOS o instala para você. Caso contrário, use **Configurações → Linha de comando → Instalar ferramenta de linha de comando**. No macOS, isso vincula a CLI incluída no app a `~/.local/bin/paperlines`. Depois:

```sh
paperlines search 'tag:ml year:>=2020 attention'
paperlines show vaswani2017attention          # metadata, counts and the paper note
paperlines note devlin2019bert --add 'Masked LM pre-training'
paperlines cites devlin2019bert               # library papers it cites (also: cited-by)
paperlines add paper.pdf 10.1038/nature14539 refs.bib --fetch-refs
paperlines export -f bibtex --project Thesis -o thesis.bib
paperlines export-notes ~/notes-export
paperlines fetch-refs                         # every paper without a reference list
paperlines doctor [--fix]                     # integrity, files, edges, search index
paperlines backup [--list | --restore FILE --yes]
paperlines cite vaswani2017attention --style ieee   # -b for a reference list; `paperlines styles` lists styles
paperlines rm KEY... / paperlines trash [list | restore KEY... | empty [--older-than DAYS]]
paperlines citing vaswani2017attention -s connected   # papers anywhere citing it (also: cited, newest)
paperlines relate chen2022 extends smith2021 --note "same loss"   # also: unrelate, relations [KEY], relation-types
paperlines duplicates [--merge | --dismiss]
paperlines find-pdf [KEY...]                  # open-access PDFs via OpenAlex
paperlines import-zotero [~/Zotero] / paperlines import-dump library.json
paperlines auto-export add -f bibtex thesis.bib [--project Thesis]
paperlines paths [--set-library DIR]
```

Todo comando aceita `--json`. `--library DIR` ou `PAPERLINES_LIBRARY=DIR` seleciona outra biblioteca. A CLI, o app e o servidor MCP compartilham uma única implementação (`crates/ops`), então os resultados são idênticos.

</details>

<details>
<summary>Servidor MCP para Claude Code, Claude Desktop e outros</summary>

```sh
claude mcp add paperlines -- paperlines mcp
```

Claude Desktop: adicione isto ao `claude_desktop_config.json`:

```json
{ "mcpServers": { "paperlines": { "command": "paperlines", "args": ["mcp"] } } }
```

Ferramentas: `search_library`, `get_item`, `get_paper_note`, `list_citations`, `find_citing_papers`, `list_relations`, `export_bibliography` (todas somente leitura; `find_citing_papers` usa a rede, a menos que a resposta esteja em cache), `add_bullet` (acrescenta um ponto a uma nota de artigo) e `add_relation` (registra uma conexão tipificada que o usuário pediu). O servidor só se comunica por stdin e stdout.

</details>

<a id="questions-people-ask"></a>

## Perguntas frequentes

<details>
<summary>Preciso de uma conta? Alguma coisa vai para a nuvem?</summary>

Sem conta, sem nuvem, sem telemetria. A biblioteca é uma pasta no seu computador. As únicas requisições de rede são as buscas de metadados, referências e artigos que citam (Crossref, OpenAlex, Semantic Scholar, arXiv) quando você adiciona artigos ou as pede, que enviam identificadores como um DOI, e uma requisição ao GitHub quando o app abre, para ver se saiu uma versão nova. **Configurações → Modo offline** desativa tudo isso.

</details>

<details>
<summary>Posso migrar do Zotero?</summary>

Sim. **Adicionar → Importar do Zotero** traz os artigos com seus PDFs, coleções (como projetos), etiquetas, notas e destaques. O banco de dados do Zotero é copiado primeiro e nunca alterado, então você pode continuar usando os dois.

</details>

<details>
<summary>Onde ficam meus dados e como faço backup?</summary>

| | macOS | Linux |
| --- | --- | --- |
| Biblioteca (banco de dados, `pdfs/`, `backups/`; pode ser movida em **Configurações → Biblioteca**) | `~/Library/Application Support/Paperlines/` | `$XDG_DATA_HOME/paperlines/` (padrão `~/.local/share/paperlines/`) |
| Configuração (alternativa para as chaves de API) | `~/Library/Application Support/Paperlines/` | `$XDG_CONFIG_HOME/paperlines/` |
| Cache | `~/Library/Caches/Paperlines/` | `$XDG_CACHE_HOME/paperlines/` |

- **A biblioteca** é um arquivo SQLite (WAL, FTS5) mais PDFs guardados por hash de conteúdo. Os arquivos originais são copiados, nunca alterados.
- **Pastas na nuvem.** Se você mantém a biblioteca no iCloud Drive ou no Dropbox, feche o app antes da sincronização. Um cliente de nuvem não deve sincronizar um banco SQLite aberto.
- **Chaves de API.** As chaves (Semantic Scholar e OpenAlex, ambas opcionais) vão para o Chaveiro do macOS ou para o Secret Service do Linux. Sem um Secret Service, vão para um arquivo criptografado na pasta de configuração.

Um backup é feito todo dia e antes de cada atualização; **Configurações → Biblioteca** restaura um com um clique, e `paperlines backup` faz o mesmo pelo terminal.

</details>

<details>
<summary>Funciona com LaTeX?</summary>

Sim. Copie citações em cerca de 80 estilos, exporte BibTeX, CSL-JSON ou RIS e use **Manter este arquivo atualizado** para reescrever um arquivo `.bib` sempre que a biblioteca mudar, como o Better BibTeX.

</details>

<details>
<summary>Tudo o que o Paperlines faz</summary>

- **Biblioteca.** Adicione artigos soltando PDFs, EPUBs ou pastas, ou a partir de DOIs, IDs do arXiv e arquivos BibTeX, RIS ou CSL-JSON. Cada arquivo aparece por título e autor, não por nome de arquivo. Os metadados vêm do arquivo (informações do PDF, dados do pacote EPUB) e são completados pelo Crossref ou OpenAlex. Um PDF sem DOI é identificado pelo texto da primeira página. Você revisa tudo antes de salvar. A biblioteca é uma tabela ordenável (título, criador, ano, data de adição), e todos os campos bibliográficos são editáveis: volume, número, páginas, editora, local, ISBN/ISSN, edição, série e editores.
- **Importar do Zotero.** Traz os artigos com seus PDFs, coleções (como projetos), etiquetas, notas e destaques. O banco de dados do Zotero é copiado primeiro e nunca alterado. Um despejo JSON deste app também pode ser importado.
- **Duplicatas e Lixeira.** Uma visão de Duplicatas encontra artigos com o mesmo PDF, ou com título quase igual no mesmo ano. Mescle-os em um só, mantendo todas as notas, destaques, etiquetas e arquivos. Excluir move os artigos para a Lixeira (com Desfazer); ela se esvazia sozinha após 30 dias (configurável).
- **Pesquisa.** A pesquisa em texto completo abrange títulos, autores, resumos, notas e destaques, com qualificadores: `tag:ml/nlp project:"Thesis" author:hinton year:>=2020 is:unread has:pdf cites:<citekey> cited-by:<citekey>`, e `-` exclui um termo. As pesquisas podem ser salvas.
- **Organizar.** Etiquetas coloridas e hierárquicas (renomear e mesclar), projetos, status de leitura, avaliações e uma paleta de comandos (⌘K / Ctrl+K).
- **Ler.** Um leitor PDF.js com destaques, sublinhados e seleções de área. As cores dos destaques carregam significados (amarelo = ideia-chave, e assim por diante). “Citar na nota” copia um destaque para a nota do artigo, com um link de volta à página. “Exportar PDF com destaques” grava uma cópia; o original nunca é modificado.
- **Adição rápida.** Cole um DOI, um ID do arXiv ou do PubMed, ou um título no campo da barra superior e pressione Enter para revisar e adicionar; o botão no fim dele tem as outras formas de entrada (arquivos, pastas, BibTeX, Zotero, uma exportação de biblioteca, busca online).
- **Notas de artigo.** Cada artigo tem uma nota. O cabeçalho (título, autores, datas) é gerado a partir do artigo; o corpo são os seus pontos. As notas são em Markdown, com `[[links]]` para outras notas e artigos (digitar `[[` os sugere e oferece uma nova nota quando nada corresponde; seguir o link cria a nota), `@citekey`, fórmulas e backlinks. As fórmulas são em LaTeX: `$…$` na linha e `$$…$$` para uma fórmula centralizada, também em várias linhas, renderizadas com KaTeX. Dentro de uma fórmula, digitar `\` completa comandos com o símbolo deles (`\al` → `\alpha` α), e a barra de ferramentas do editor tem títulos e subtítulos, negrito, itálico, tachado e código, listas com marcadores, numeradas e de tarefas, e citações (com atalhos: ⌘B, ⌘I, ⌘E, ⌘⇧X, ⌘⇧8/7/9, ⌘⌥1–3; cada botão alterna, e Enter continua uma lista), um botão de link, botões de fórmula na linha e em bloco, e uma paleta **Ω** de letras gregas, operadores, relações, setas, símbolos de conjuntos e de lógica, e acentos. Pré-visualização ao vivo: o Markdown e as fórmulas são renderizados enquanto você digita, exceto onde você está editando. As notas livres e as notas de projeto funcionam do mesmo jeito.
- **Busca online.** Uma só busca no OpenAlex, Semantic Scholar, arXiv, PubMed, Crossref, Europe PMC (ciências da vida, com texto completo gratuito), DataCite (conjuntos de dados, software e preprints) e DOAJ (periódicos de acesso aberto), reunida em uma única lista ordenada; ative e desative as fontes, veja quais artigos você já tem e mapeie os resultados em um grafo de projeto. Tudo gratuito; só o OpenAlex e o Semantic Scholar aceitam uma chave opcional.
- **Grafo de citações.** As listas de referências são buscadas uma vez (OpenAlex, depois Semantic Scholar, ou o seu próprio servidor GROBID) e guardadas em cache; o OpenCitations, um índice aberto de citações, acrescenta as referências que eles deixaram passar e assume quando nenhum dos dois conhece um artigo. Só os artigos da sua biblioteca aparecem no grafo. Os artigos adicionados depois são ligados offline a partir do cache. Você pode adicionar ou remover links à mão, e o recálculo respeita essas decisões.
- **Visão em grafo.** Os artigos são caixas arredondadas rotuladas pelo primeiro autor e ano (“Smith ’21”), ou pontos. Um layout de forças ao vivo: os artigos flutuam e se assentam, arrastar um puxa os vizinhos, os rótulos surgem conforme você dá zoom e passar o mouse destaca as citações de um artigo (azul: ele cita, laranja: o cita) e esmaece o resto. Os artigos são preenchidos com a cor do projeto e têm borda conforme o status de leitura; a seleção e o foco do teclado desenham um contorno em volta da caixa, e uma pequena legenda no canvas explica as cores. A engrenagem acopla as configurações do grafo ao lado dele (alargando-o antes se o painel for estreito): **Filtros** (busca, artigos sem ligação, anos, etiqueta, projeto, status, grafo local em torno do artigo selecionado), **Grupos** (cor por projeto, etiqueta ou status; anel de status; legenda), **Exibição** (caixas ou pontos, layout de forças ou por ano, rótulos, setas, esmaecimento do texto, tamanho dos nós, espessura dos links, minimapa) e **Forças** (centro, repulsão, força dos links, distância dos links). Passar o mouse sobre um artigo mostra o cartão da nota; clique para fixá-lo e editá-lo; clique duplo ou Enter abre o PDF.
- **Conexões tipificadas.** Registre como os artigos se relacionam, segundo o seu julgamento: um *estende*, *contradiz*, *replica* ou *aplica o método* de outro, ou um tipo que você define (por ex., *apoia* / *apoiado por*). Cada conexão se lê corretamente a partir dos dois artigos (“Estende” / “Estendido por”), pode levar uma nota e um destaque do PDF como evidência e aparece no grafo como um link colorido e rotulado, que pode ser filtrado por tipo. Adicione-as pela aba Citações de um artigo, pelo menu de contexto, por ⌘K, ou no grafo arrastando com ⌥ de um artigo até outro. Também `paperlines relate chen2022 extends smith2021` e as ferramentas MCP `list_relations` / `add_relation`.
- **Artigos que citam este.** Para qualquer artigo com DOI ou ID do arXiv, veja quem o cita, em todo o OpenAlex (Semantic Scholar como alternativa): os 2.000 mais citados, ordenáveis por citações, data ou **mais conectados**, isto é, os artigos que também citam outros artigos da sua biblioteca, em geral as melhores próximas leituras. Filtre, marque quais já estão na sua biblioteca e adicione os que quiser pela revisão de importação. Guardado por uma semana; `paperlines citing` e o servidor MCP fazem o mesmo.
- **Artigos-chave (espinha).** Marque os artigos em que um projeto se apoia, etapa por etapa: a ideia e depois o que se construiu sobre ela. Uma etapa pode ter vários artigos (dois grupos que chegaram à mesma descoberta ao mesmo tempo). Monte-a no diálogo do projeto ou clicando com o botão direito em um artigo → *Adicionar à espinha*. O grafo desenha os artigos-chave como caixas âmbar numeradas por etapa (①, ②…), ligadas por um caminho dourado. Mais dois layouts a usam: **Árvore** cresce da esquerda para a direita a partir da espinha, cada etapa sendo uma caixa nomeada no tronco e cada outro artigo pendurado no artigo-chave mais próximo; **Círculo** põe todos os artigos em um anel, agrupados por projeto e ordenados por ano (pontos acima de 150 artigos). Também `paperlines spine "Thesis" add smith2018 --step 1`.
- **Painel do assistente.** ⌘J (ou o botão do assistente) abre uma conversa com o seu próprio **Claude Code** ou **Codex**, conectado com a sua própria conta, então não há chave de API para configurar. O painel oferece os agentes que você conectou em Configurações ▸ Assistentes de IA; alterne entre eles pelo cabeçalho (trocar inicia uma nova conversa). Ele só vê a sua biblioteca do Paperlines, pelas mesmas ferramentas do servidor MCP. Sabe qual artigo, PDF ou nota você tem aberto e sugere o que perguntar sobre ele. Seus passos se recolhem em uma linha que você pode abrir, e os links `@citekey` e de destaques nas respostas abrem o artigo ou a página. Ele fica **Somente leitura** até você mudá-lo para **Pode editar**; então pode escrever notas, destaques, conexões e sugestões (nunca exclui nada), e cada mudança que faz é mostrada na conversa.
- **Aparência.** Configurações ▸ Aparência: tema, cor de destaque (verde-azulado, azul, violeta, verde, âmbar, rosa), layout (barra lateral e assistente de cada lado: Clássico, Espelhado, ambos à esquerda, ambos à direita), ícones finos ou normais, e rótulos opcionais sob os ícones da barra superior.
- **Assistentes de IA.** Configurações → Assistentes de IA conecta o servidor MCP integrado ao Claude Code, Claude Desktop, Codex, Antigravity, Gemini CLI, Grok e Cursor com um clique (editando a configuração própria de cada assistente, ou usando o comando `mcp add` dele, sem mexer no resto), e instala três skills: **paperlines** (trabalhar com os seus artigos), **paperlines-notes** (escrever notas de artigo no seu formato Ideia-chave / Método / Por que importa, ou argumento por argumento: ela destaca no PDF a frase por trás de cada argumento, na cor do seu significado, e liga cada ponto da nota ao respectivo destaque; também sínteses de projeto e rascunhos de trabalhos relacionados; ela mostra o texto e pergunta antes de salvar, e nunca sobrescreve) e **paperlines-scout** (encontrar os artigos que faltam para você). O assistente vê os seus projetos e sobre o que é a sua biblioteca, lê o PDF de um artigo, destaca trechos citando-os (o leitor os coloca na página na próxima vez que o PDF for aberto) e pode criar notas ou acrescentar a elas. O app incorpora o que ele mudou sempre que a janela volta ao primeiro plano. Pergunte a ele o que ler em seguida: ele sugere artigos com os motivos (citados por vários artigos do seu projeto, citando vários deles, relacionados, ou que combinam com um tema) e os coloca na caixa **Artigos sugeridos** do projeto, onde você adiciona ou dispensa cada um; nada entra na sua biblioteca sem o seu clique, e os artigos dispensados nunca voltam. Também `paperlines suggest --project NAME [--topic …] [--post]` e `paperlines projects`.
- **Abas e layouts.** PDFs, notas e o grafo abrem em abas. Três layouts: só a biblioteca, biblioteca com leitor e só o leitor.
- **Citar.** Copie uma citação (⌘⇧C) ou uma entrada de bibliografia (⌘⇧B) em qualquer um dos cerca de 80 estilos CSL integrados (APA, Chicago, IEEE, Nature, Vancouver…). Ela é colada como texto formatado no Word ou no Google Docs. **Encontrar PDF de acesso aberto** busca uma cópia legal pelo OpenAlex.
- **Exportar.** BibTeX, CSL-JSON, RIS, uma lista de referências em Markdown, uma bibliografia formatada (HTML, em qualquer estilo) e uma pasta de notas em Markdown. **Biblioteca inteira** grava uma pasta, `library.json` mais `pdfs/`, com tudo: os artigos e seus PDFs, notas, destaques, etiquetas, projetos com suas cores e artigos-chave, o grafo de citações (inclusive os links definidos à mão) e as conexões tipificadas com suas evidências. **Adicionar ▸ Importar biblioteca…** a traz para outra biblioteca (em outro computador, ou mesclada a uma existente: os artigos que já estão lá são ignorados). Também `paperlines export-library DIR` e `paperlines import-dump FOLDER`. **Manter este arquivo atualizado** reescreve um arquivo `.bib` (ou outro) sempre que a biblioteca muda, como o Better BibTeX, para que os projetos em LaTeX fiquem em dia.
- **Ajuda onde você precisa.** Os botões ⓘ nas Configurações e ao lado da pesquisa, da Lixeira e das Duplicatas explicam cada opção.
- **Segurança.** Um backup diário com restauração com um clique, um backup antes de cada atualização do esquema, transações em todo lugar e `doctor`.
- **Linha de comando e MCP.** A CLI `paperlines` e um servidor MCP para que o Claude Code ou o Claude Desktop possam pesquisar a sua biblioteca e acrescentar pontos às notas de artigo. Roda localmente por stdio, nunca pela rede.

O único acesso à rede são as buscas de metadados, referências e artigos que citam (Crossref, OpenAlex, Semantic Scholar, arXiv), e só quando você adiciona artigos ou as pede, mais uma requisição ao GitHub quando o app abre para ver se saiu uma versão nova (Configurações → Geral a desativa). Só identificadores (DOI, ID do arXiv) são enviados. Uma chave de API gratuita do OpenAlex (Configurações → Citações) dá a você uma cota diária própria; sem ela, as buscas dividem uma pequena cota com a sua rede. **Configurações → Modo offline** desativa tudo isso.

</details>

## Compilar a partir do código-fonte

Pré-requisitos:

- Node 26+, pnpm 12.21 (versão exata em `package.json`), Rust via rustup (versão fixada em `rust-toolchain.toml`)
- **macOS:** Xcode Command Line Tools (`xcode-select --install`)
- **Debian/Ubuntu:** `sudo apt install libwebkit2gtk-4.1-dev libgtk-3-dev libayatana-appindicator3-dev librsvg2-dev libsecret-1-dev patchelf build-essential curl file`
- **Fedora:** `sudo dnf install webkit2gtk4.1-devel gtk3-devel libappindicator-gtk3-devel librsvg2-devel libsecret-devel openssl-devel`
- **Arch:** `sudo pacman -S webkit2gtk-4.1 gtk3 libappindicator-gtk3 librsvg libsecret base-devel`

```sh
pnpm install
pnpm tauri dev        # run the app (builds the CLI sidecar first)
pnpm tauri build      # macOS: .app + .dmg; Linux: .deb, .rpm, AppImage
pnpm build:pkg        # macOS: the .pkg installer, from the .app built above
```

Para um build universal do macOS, rode `rustup target add x86_64-apple-darwin aarch64-apple-darwin` e depois `pnpm tauri build --target universal-apple-darwin`.

As verificações, a arquitetura e as convenções estão em [docs/development.md](../development.md) e [docs/architecture.md](../architecture.md).

## Saiba mais

- [Novidades](../CHANGELOG.md): as mudanças de cada versão
- [Desenvolvimento](../development.md): verificações, versões, assinatura, Nix, Windows, renomeação
- [Política de assinatura de código](../code-signing.md): o que é assinado e por quem
- [Arquitetura](../architecture.md): como o código é organizado e por quê
- [Contribuir](../../.github/CONTRIBUTING.md): como ajudar

## Comunidade

Relatos de bugs, ideias e pull requests são bem-vindos: [abra uma issue](https://github.com/Paperlines/paperlines/issues) ou leia o [CONTRIBUTING.md](../../.github/CONTRIBUTING.md) para começar. Obrigado a todos que contribuíram:

<a href="https://github.com/Paperlines/paperlines/graphs/contributors"><img src="https://contrib.rocks/image?repo=Paperlines/paperlines" alt="Contribuidores" /></a>

Se o Paperlines ajuda a sua pesquisa, uma ⭐ no GitHub ajuda outros pesquisadores a encontrá-lo.

## Citar o Paperlines

<details>
<summary>BibTeX</summary>

```bibtex
@software{paperlines,
  author  = {{The Paperlines contributors} and Yoav Yosif-Or},
  title   = {{Paperlines}: a local-first reference manager},
  year    = {2026},
  url     = {https://github.com/Paperlines/paperlines},
  license = {AGPL-3.0-or-later}
}
```

**Ajuda e sobre → Citar Paperlines** no app dá a entrada com a sua versão exata, e em APA.

</details>

## Licença

Copyright © 2026 os contribuidores do Paperlines e Yoav Yosif-Or. O Paperlines é software livre sob a [GNU Affero General Public License v3.0 ou posterior](../../LICENSE): você pode usá-lo, estudá-lo, compartilhá-lo e modificá-lo, e, se distribuir uma versão modificada (inclusive executando-a como serviço de rede), deve compartilhar as suas alterações sob a mesma licença.

<sub>Claude, Codex, Gemini, Antigravity, Grok e Cursor são marcas de seus respectivos proprietários. Os nomes e ícones deles aparecem apenas para mostrar com quais ferramentas o Paperlines funciona, não como endosso. Os ícones dos assistentes vêm do [Lobe Icons](https://github.com/lobehub/lobe-icons) (licença MIT, veja `src/assets/agents/LICENSE-lobe-icons.txt`).</sub>

---

<p align="center">
  Criado por <a href="https://github.com/yoav-yosifor"><strong>Yoav Yosif-Or</strong></a>
</p>
