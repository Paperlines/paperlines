<div align="center">

<a href="https://paperlines.github.io/paperlines/"><img src="../../src/assets/logo-128.png" alt="Logo di Paperlines" width="112" height="112" /></a>

<h1>Paperlines<br />&#8203;<sup><sub><em>Nanos gigantum humeris insidentes</em></sub></sup></h1>

**I tuoi articoli, le tue note e il modo in cui si citano a vicenda, in un’unica app locale.**

Un gestore di riferimenti bibliografici libero e gratuito per macOS, Windows e Linux: i tuoi articoli, le tue note e una mappa in tempo reale di come si citano a vicenda, in un’unica app sul tuo computer.

<!-- the release workflow points these buttons at each new version -->
<a href="https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.dmg"><img src="../assets/readme/download-macos.svg" alt="Scarica per macOS (Apple Silicon)" height="52" /></a> <a href="https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64-setup.exe"><img src="../assets/readme/download-windows.svg" alt="Scarica per Windows" height="52" /></a> <a href="https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_amd64.AppImage"><img src="../assets/readme/download-linux.svg" alt="Scarica per Linux (AppImage)" height="52" /></a>

[![Ultima versione](https://img.shields.io/github/v/release/Paperlines/paperlines?color=0e7490)](https://github.com/Paperlines/paperlines/releases/latest) [![Download](https://img.shields.io/github/downloads/Paperlines/paperlines/total?color=0e7490)](https://github.com/Paperlines/paperlines/releases) [![CI](https://github.com/Paperlines/paperlines/actions/workflows/ci.yml/badge.svg)](https://github.com/Paperlines/paperlines/actions/workflows/ci.yml) [![Licenza: AGPL v3+](https://img.shields.io/badge/licence-AGPL--3.0--or--later-0e7490)](../../LICENSE) [![Ultimo commit](https://img.shields.io/github/last-commit/Paperlines/paperlines?color=0e7490)](https://github.com/Paperlines/paperlines/commits/main) [![Stelle](https://img.shields.io/github/stars/Paperlines/paperlines?style=social)](https://github.com/Paperlines/paperlines/stargazers)

[**Scarica**](#download) · [Funzionalità](#why-paperlines) · [Riga di comando e MCP](#command-line-and-ai-assistants) · [FAQ](#questions-people-ask) · [Contribuire](../../.github/CONTRIBUTING.md)

Gratuito · Open source · Senza account · Senza cloud · Senza telemetria

[English](../../README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Italiano** · [Português (Brasil)](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md)

</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/hero-dark.png" />
    <img src="../assets/readme/hero-light.png" alt="Paperlines: la biblioteca, una nota di articolo con formule e collegamenti, e il lettore PDF affiancati" width="100%" />
  </picture>
</p>

<a id="why-paperlines"></a>

## Perché Paperlines

La lettura scientifica avviene in tre posti contemporaneamente: un gestore di riferimenti, un’app per le note e una pila di PDF. Paperlines li riunisce in un’unica finestra, sul tuo computer.

- **Raccogli.** Trascina PDF, EPUB o intere cartelle, incolla un DOI, un ID arXiv o PubMed, oppure importa BibTeX, RIS, CSL-JSON o la tua biblioteca Zotero. I metadati vengono completati da Crossref e OpenAlex, e controlli tutto prima del salvataggio.
- **Leggi e annota.** Un lettore PDF veloce con evidenziazioni in colori che hanno un significato (idea chiave, metodo, disaccordo…), sottolineature e selezioni di area. «Cita nella nota» inserisce un’evidenziazione nella tua nota con un collegamento alla pagina.
- **Scrivi note che si collegano.** Ogni articolo ha la sua nota; ci sono anche note libere e note di progetto. Markdown con `[[collegamenti]]`, citazioni `@citekey`, backlink, tabelle e formule LaTeX, rese mentre scrivi.
- **Vedi come si collegano gli articoli.** Gli elenchi di riferimenti vengono recuperati una volta e messi in cache; il grafo delle citazioni mostra quali dei *tuoi* articoli citano quali, e si aggiorna offline man mano che ne aggiungi.
- **Cita ovunque.** Circa 80 stili di citazione, file BibTeX sempre aggiornati per LaTeX, ed esportazione di tutto, compresa l’intera biblioteca in un’unica cartella.
- **Tua.** Un file SQLite e i tuoi PDF, in una cartella a tua scelta. Backup giornalieri, ripristino con un clic. Nulla lascia il tuo computer, tranne le ricerche che richiedi.

## Un grafo delle citazioni con cui ragionare

<p align="center">
  <img src="../assets/readme/graph.png" alt="Il grafo delle citazioni nella disposizione ad albero, con gli articoli chiave di un progetto in passaggi numerati" width="100%" />
</p>

- Gli articoli fluttuano in una disposizione a forze in tempo reale: trascinane uno e i vicini lo seguono, passaci sopra per evidenziare ciò che cita (blu) e ciò che lo cita (arancione).
- Riempiti con il colore del progetto, bordati in base allo stato di lettura. Filtri per anni, tag, progetti, stato, e un grafo locale attorno a un articolo.
- **Articoli chiave (dorsale):** segna gli articoli su cui si regge un progetto, passaggio dopo passaggio. La disposizione **Albero** fa crescere il resto del campo a partire da essi; **Cerchio** raggruppa tutto per progetto e anno.
- **Collegamenti tipizzati** secondo il tuo giudizio: un articolo *estende*, *contraddice*, *replica* o *applica il metodo di* un altro, con una nota e un’evidenziazione come prova.

## Trova cosa leggere dopo

<p align="center">
  <img src="../assets/readme/citing.png" alt="Le citazioni di un articolo e gli articoli che lo citano, ordinati dal più citato" width="100%" />
</p>

- **Articoli che lo citano:** per qualsiasi articolo, i 2.000 lavori più citati che lo citano, in tutto OpenAlex. Ordina per **più connessi** per vedere quelli che citano anche altri articoli della tua biblioteca, di solito le migliori letture successive.
- **Ricerca online** su OpenAlex, Semantic Scholar, arXiv, PubMed, Crossref, Europe PMC, DataCite e DOAJ contemporaneamente, unita in un’unica elenco che segnala ciò che hai già. Tutto gratuito.
- I duplicati vengono trovati e uniti senza perdere una nota o un’evidenziazione.

## Salva gli articoli dal browser

<p align="center">
  <a href="https://chromewebstore.google.com/detail/paperlines/ooldfogehieegmochobljichkajignkf"><img src="../assets/readme/extension.png" alt="L’estensione Paperlines su una pagina di articolo, pronta a salvare l’articolo e il suo PDF" width="100%" /></a>
</p>

- **Un clic dall’articolo:** nella pagina di una rivista, su arXiv, PubMed o in un link DOI, il pulsante Paperlines mostra l’articolo trovato (titolo, autori, anno, rivista, identificativi) e lo salva, insieme al suo PDF.
- **Sa cosa hai già:** ti segnala quando un articolo è già nella tua biblioteca; un articolo che hai senza PDF riceve il PDF invece di un duplicato.
- **I tuoi abbonamenti funzionano:** il PDF viene scaricato con il tuo accesso nel browser.
- **Privata:** legge una pagina solo quando fai clic, e passa ciò che trova a Paperlines sul tuo computer, mai a un server. Funziona anche con l’app chiusa.
- **Funziona con** Google Chrome, Microsoft Edge, Brave, Arc, Vivaldi e Chromium.

**👉 [Aggiungi Paperlines al tuo browser](https://chromewebstore.google.com/detail/paperlines/ooldfogehieegmochobljichkajignkf)**, poi fai clic su **Connetti** in **Impostazioni → Estensione del browser** nell’app.

## Porta il tuo assistente IA

<p align="center">
  <img src="../assets/readme/assistants.png" alt="Impostazioni → Assistenti IA con le tre competenze di Paperlines" width="80%" />
</p>

- **Pannello dell’assistente (⌘J):** chatta con il tuo Claude Code o Codex sull’articolo, il PDF o la nota che hai aperto. È in sola lettura finché non consenti le modifiche, e ogni cambiamento che fa viene mostrato.
- **Collegamenti con un clic** per Claude Code, Claude Desktop, Codex, Antigravity, Gemini CLI, Grok e Cursor, tramite il server MCP integrato, con tre competenze: lavorare con i tuoi articoli, scrivere note di articolo strutturate (ogni punto collegato alla sua evidenziazione nel PDF) e scovare gli articoli che ti mancano.
- I suggerimenti arrivano nella posta in arrivo **Articoli suggeriti** di un progetto. Nulla entra nella tua biblioteca senza un tuo clic.

<a id="download"></a>

## Scarica

<!-- the release workflow updates these links to each new version -->
| Piattaforma | Installer | Altri formati |
| --- | --- | --- |
| **macOS**, Apple Silicon (M1 e successivi) | [Paperlines_0.1.10_aarch64.dmg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.dmg) | [.pkg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.pkg) |
| **macOS**, Intel | [Paperlines_0.1.10_x64.dmg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64.dmg) | [.pkg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64.pkg) |
| **Windows** 10/11, x64 | [Paperlines_0.1.10_x64-setup.exe](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64-setup.exe) (senza privilegi di amministratore) | [.msi](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64_en-US.msi) |
| **Linux**, x86_64 | [Paperlines_0.1.10_amd64.AppImage](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_amd64.AppImage) | [.deb](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_amd64.deb) · [.rpm](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines-0.1.10-1.x86_64.rpm) · [CLI](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/paperlines-x86_64-unknown-linux-gnu) |
| **Linux**, aarch64 | [Paperlines_0.1.10_aarch64.AppImage](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.AppImage) | [.deb](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_arm64.deb) · [.rpm](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines-0.1.10-1.aarch64.rpm) · [CLI](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/paperlines-aarch64-unknown-linux-gnu) |
| **NixOS** | `nix profile install github:Paperlines/paperlines` | vedi le note qui sotto |

Tutti i file sono nella [pagina delle versioni](https://github.com/Paperlines/paperlines/releases/latest). I pacchetti Linux richiedono glibc 2.35 o successiva (Ubuntu 22.04, Debian 12, Fedora 36 e successive).

**Estensione del browser (Chrome, Edge, Brave, Arc, Vivaldi):** salva l’articolo che stai leggendo, e il suo PDF, con un clic. [Aggiungila dal Chrome Web Store](https://chromewebstore.google.com/detail/paperlines/ooldfogehieegmochobljichkajignkf), poi fai clic su **Connetti** in **Impostazioni → Estensione del browser** nell’app. È disponibile anche un [.zip](https://github.com/Paperlines/paperlines/releases/latest/download/paperlines-browser-extension.zip) per i browser senza store.

### Aggiornamenti, dall’interno dell’app

<p align="center">
  <img src="../assets/readme/update.png" alt="La finestra di aggiornamento: le novità, chi le ha realizzate, Aggiorna ora o Più tardi" width="420" />
</p>

Quando esce una nuova versione, Paperlines te lo segnala alla successiva apertura: le novità, chi ci ha lavorato, e **Aggiorna ora** o **Più tardi**. Gli aggiornamenti sono firmati e verificati prima dell’installazione. L’app macOS, gli installer Windows e l’AppImage si aggiornano da soli; le installazioni `.deb`, `.rpm` e Nix si aggiornano tramite il loro gestore di pacchetti. Disattiva il controllo in Impostazioni → Generale; la modalità offline non controlla mai.

<details>
<summary>Note per piattaforma: macOS, primo avvio su Windows, Linux, NixOS, COSMIC/Wayland</summary>

**macOS.** Apri il `.dmg` e trascina Paperlines in Applicazioni. I download sono firmati e notarizzati da Apple, quindi si aprono senza avvisi. Per il comando `paperlines`, usa **Impostazioni → Riga di comando**, oppure installa invece il `.pkg`: mette l’app in Applicazioni e il comando in `/usr/local/bin`. Per disinstallare, elimina l’app (e `/usr/local/bin/paperlines`); la tua biblioteca resta dov’è.

**Primo avvio su Windows.** Se Windows mostra «Windows ha protetto il PC», fai clic su **Ulteriori informazioni → Esegui comunque**. Le build Windows firmate sono in arrivo ([politica di firma del codice](../code-signing.md)).

**Linux.** I pacchetti `.deb` e `.rpm` installano la CLI come `paperlines`. Per l’AppImage, metti il file separato `paperlines-<triple>` nel tuo PATH, oppure usa **Impostazioni → Riga di comando → Installa lo strumento da riga di comando**.

**NixOS.** Il repository è un flake che compila l’app e la CLI dai sorgenti (x86_64 e aarch64):

```sh
nix run github:Paperlines/paperlines            # try it
nix profile install github:Paperlines/paperlines
```

In una configurazione NixOS o home-manager, aggiungi il flake come input e usa il suo overlay:

```nix
nixpkgs.overlays = [ inputs.paperlines.overlays.default ];
environment.systemPackages = [ pkgs.paperlines ];   # or home.packages
```

Questo installa l’app con la sua voce del desktop e l’icona, e il comando `paperlines`. Note:
- Le chiavi API vanno nel Secret Service. Attivane uno (`services.gnome.gnome-keyring.enable = true;`, oppure KeePassXC); senza, vengono conservate in un file cifrato.
- L’AppImage non funziona così com’è su NixOS; usa il flake (o `appimage-run`).

**COSMIC (e altri desktop Wayland).** Pensato per COSMIC, ma non ancora testato su di esso: le segnalazioni sono benvenute.
- Chiaro/scuro segue l’impostazione del desktop (letta dal portale desktop XDG, usato da COSMIC, GNOME e KDE), anche quando cambia mentre l’app è aperta. Il tema **Sistema** nelle Impostazioni significa questo.
- La finestra ha un vero app ID, quindi il dock mostra l’icona giusta e raggruppa la finestra con il suo launcher.
- Con il driver NVIDIA su Wayland, il renderer DMA-BUF di WebKitGTK viene disattivato automaticamente (lì mostra una finestra vuota). Imposta `WEBKIT_DISABLE_DMABUF_RENDERER=0` per mantenerlo attivo.
- Le finestre di dialogo dei file sono quelle di GTK. La finestra non ha barra del titolo né barra dei menu di sistema: la barra superiore di Paperlines ha i pulsanti della finestra, e la si trascina per spostare la finestra.

</details>

<a id="command-line-and-ai-assistants"></a>

## Riga di comando e assistenti IA

Il comando `paperlines` lavora sulla stessa biblioteca dell’app. Il `.pkg` di macOS lo installa; altrove usa **Impostazioni → Riga di comando → Installa lo strumento da riga di comando**.

<details>
<summary>Comandi</summary>

Il `.pkg` di macOS lo installa per te. Altrimenti usa **Impostazioni → Riga di comando → Installa lo strumento da riga di comando**. Su macOS collega la CLI inclusa nell’app in `~/.local/bin/paperlines`. Poi:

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

Ogni comando accetta `--json`. `--library DIR` o `PAPERLINES_LIBRARY=DIR` seleziona un’altra biblioteca. La CLI, l’app e il server MCP condividono un’unica implementazione (`crates/ops`), quindi i loro risultati sono identici.

</details>

<details>
<summary>Server MCP per Claude Code, Claude Desktop e altri</summary>

```sh
claude mcp add paperlines -- paperlines mcp
```

Claude Desktop: aggiungi questo a `claude_desktop_config.json`:

```json
{ "mcpServers": { "paperlines": { "command": "paperlines", "args": ["mcp"] } } }
```

Strumenti: `search_library`, `get_item`, `get_paper_note`, `list_citations`, `find_citing_papers`, `list_relations`, `export_bibliography` (tutti in sola lettura; `find_citing_papers` usa la rete a meno che la risposta non sia in cache), `add_bullet` (aggiunge un punto a una nota di articolo) e `add_relation` (registra un collegamento tipizzato richiesto dall’utente). Il server comunica solo tramite stdin e stdout.

</details>

<a id="questions-people-ask"></a>

## Domande frequenti

<details>
<summary>Serve un account? Qualcosa va nel cloud?</summary>

Nessun account, nessun cloud, nessuna telemetria. La biblioteca è una cartella sul tuo computer. Le uniche richieste di rete sono le ricerche di metadati, riferimenti e articoli citanti (Crossref, OpenAlex, Semantic Scholar, arXiv) quando aggiungi articoli o le richiedi, che inviano identificativi come un DOI, e una richiesta a GitHub all’apertura dell’app, per vedere se è uscita una nuova versione. **Impostazioni → Modalità offline** disattiva tutto questo.

</details>

<details>
<summary>Posso passare da Zotero?</summary>

Sì. **Aggiungi → Importa da Zotero** porta gli articoli con i loro PDF, le raccolte (come progetti), i tag, le note e le evidenziazioni. Il database di Zotero viene prima copiato e mai modificato, quindi puoi continuare a usare entrambi.

</details>

<details>
<summary>Dove sono i miei dati e come li salvo?</summary>

| | macOS | Linux |
| --- | --- | --- |
| Biblioteca (database, `pdfs/`, `backups/`; spostabile in **Impostazioni → Biblioteca**) | `~/Library/Application Support/Paperlines/` | `$XDG_DATA_HOME/paperlines/` (predefinito `~/.local/share/paperlines/`) |
| Configurazione (alternativa per le chiavi API) | `~/Library/Application Support/Paperlines/` | `$XDG_CONFIG_HOME/paperlines/` |
| Cache | `~/Library/Caches/Paperlines/` | `$XDG_CACHE_HOME/paperlines/` |

- **La biblioteca** è un file SQLite (WAL, FTS5) più i PDF archiviati per hash del contenuto. I file originali vengono copiati, mai modificati.
- **Cartelle cloud.** Se tieni la biblioteca in iCloud Drive o Dropbox, chiudi l’app prima della sincronizzazione. Un client cloud non deve sincronizzare un database SQLite aperto.
- **Chiavi API.** Le chiavi (Semantic Scholar e OpenAlex, entrambe facoltative) vanno nel Portachiavi di macOS o nel Secret Service di Linux. Senza un Secret Service vanno in un file cifrato nella cartella di configurazione.

Un backup viene creato ogni giorno e prima di ogni aggiornamento; **Impostazioni → Biblioteca** ne ripristina uno con un clic, e `paperlines backup` fa lo stesso da un terminale.

</details>

<details>
<summary>Funziona con LaTeX?</summary>

Sì. Copia citazioni in circa 80 stili, esporta in BibTeX, CSL-JSON o RIS, e usa **Mantieni aggiornato questo file** per riscrivere un file `.bib` ogni volta che la biblioteca cambia, come Better BibTeX.

</details>

<details>
<summary>Tutto ciò che fa Paperlines</summary>

- **Biblioteca.** Aggiungi articoli trascinando PDF, EPUB o cartelle, oppure da DOI, ID arXiv e file BibTeX, RIS o CSL-JSON. Ogni file è elencato per titolo e autore, non per nome del file. I metadati vengono dal file (informazioni del PDF, dati del pacchetto EPUB) e sono completati tramite Crossref o OpenAlex. Un PDF senza DOI viene riconosciuto dal testo della prima pagina. Controlli tutto prima del salvataggio. La biblioteca è una tabella ordinabile (titolo, autore, anno, data di aggiunta), e tutti i campi bibliografici sono modificabili: volume, fascicolo, pagine, editore, luogo, ISBN/ISSN, edizione, collana e curatori.
- **Importazione da Zotero.** Porta gli articoli con i loro PDF, le raccolte (come progetti), i tag, le note e le evidenziazioni. Il database di Zotero viene prima copiato e mai modificato. Si importa anche un dump JSON di questa app.
- **Duplicati e Cestino.** Una vista Duplicati trova gli articoli con lo stesso PDF, o quasi lo stesso titolo nello stesso anno. Uniscili in uno solo, mantenendo ogni nota, evidenziazione, tag e file. Eliminare sposta gli articoli nel Cestino (con Annulla); si svuota da solo dopo 30 giorni (configurabile).
- **Ricerca.** La ricerca a testo pieno copre titoli, autori, abstract, note ed evidenziazioni, con qualificatori: `tag:ml/nlp project:"Thesis" author:hinton year:>=2020 is:unread has:pdf cites:<citekey> cited-by:<citekey>`, e `-` esclude un termine. Le ricerche possono essere salvate.
- **Organizza.** Tag colorati e gerarchici (rinomina e unione), progetti, stato di lettura, valutazioni e un riquadro comandi (⌘K / Ctrl+K).
- **Leggi.** Un lettore PDF.js con evidenziazioni, sottolineature e selezioni di area. I colori delle evidenziazioni hanno un significato (giallo = idea chiave, e così via). «Cita nella nota» copia un’evidenziazione nella nota dell’articolo con un collegamento alla pagina. «Esporta PDF con evidenziazioni» scrive una copia; l’originale non viene mai modificato.
- **Aggiunta rapida.** Incolla un DOI, un ID arXiv o PubMed, o un titolo nel campo della barra superiore e premi Invio per controllarlo e aggiungerlo; il pulsante alla sua estremità offre gli altri modi (file, cartelle, BibTeX, Zotero, un’esportazione della biblioteca, la ricerca online).
- **Note di articolo.** Ogni articolo ha una nota. La sua intestazione (titolo, autori, date) è generata dall’articolo; il corpo sono i tuoi punti. Le note sono in Markdown con `[[collegamenti]]` ad altre note e articoli (digitare `[[` li suggerisce, e propone una nuova nota quando nulla corrisponde; seguirlo crea la nota), `@citekey`, formule e backlink. Le formule sono in LaTeX: `$…$` in linea e `$$…$$` per una formula centrata, anche su più righe, rese con KaTeX. Dentro una formula, digitare `\` completa i comandi con il loro simbolo (`\al` → `\alpha` α), e la barra degli strumenti dell’editor offre titoli e sottotitoli, grassetto, corsivo, barrato e codice, elenchi puntati, numerati e di attività, e citazioni (con scorciatoie: ⌘B, ⌘I, ⌘E, ⌘⇧X, ⌘⇧8/7/9, ⌘⌥1–3; ogni pulsante commuta, e Invio continua un elenco), un pulsante di collegamento, pulsanti per formule in linea e a blocco, e una tavolozza **Ω** di lettere greche, operatori, relazioni, frecce, simboli di insiemi e di logica, e accenti. Anteprima in tempo reale: Markdown e formule vengono rese mentre scrivi, tranne dove stai modificando. Le note libere e le note di progetto funzionano allo stesso modo.
- **Ricerca online.** Un’unica ricerca su OpenAlex, Semantic Scholar, arXiv, PubMed, Crossref, Europe PMC (scienze della vita, con testo completo gratuito), DataCite (dataset, software e preprint) e DOAJ (riviste ad accesso aperto), unita in un unico elenco ordinato; attiva e disattiva le fonti, vedi quali articoli hai già, e mappa i risultati in un grafo di progetto. Tutto gratuito; solo OpenAlex e Semantic Scholar accettano una chiave facoltativa.
- **Grafo delle citazioni.** Gli elenchi di riferimenti vengono recuperati una volta (OpenAlex, poi Semantic Scholar, oppure il tuo server GROBID) e messi in cache; OpenCitations, un indice di citazioni aperto, aggiunge i riferimenti che gli altri hanno mancato e subentra quando nessuno dei due conosce un articolo. Nel grafo compaiono solo gli articoli della tua biblioteca. Gli articoli aggiunti in seguito vengono collegati offline dalla cache. Puoi aggiungere o rimuovere collegamenti a mano, e il ricalcolo rispetta queste decisioni.
- **Vista a grafo.** Gli articoli sono riquadri arrotondati etichettati con primo autore e anno («Smith ’21»), oppure punti. Una disposizione a forze in tempo reale: gli articoli fluttuano e si assestano, trascinarne uno trascina i vicini, le etichette compaiono con lo zoom, e il passaggio del mouse evidenzia le citazioni di un articolo (blu: cita, arancione: lo cita) e attenua il resto. Gli articoli sono riempiti con il colore del loro progetto e bordati in base allo stato di lettura; la selezione e il focus da tastiera disegnano un contorno attorno al riquadro, e una piccola legenda sulla tela spiega cosa significano i colori. L’ingranaggio aggancia le impostazioni del grafo accanto al grafo (allargandolo prima se il pannello è stretto): **Filtri** (ricerca, articoli non collegati, anni, tag, progetto, stato, grafo locale attorno all’articolo selezionato), **Gruppi** (colore per progetto, tag o stato; anello di stato; legenda), **Visualizzazione** (riquadri o punti, disposizione a forze o per anno, etichette, frecce, dissolvenza del testo, dimensione dei nodi, spessore dei collegamenti, mappa panoramica) e **Forze** (centro, repulsione, forza dei collegamenti, distanza dei collegamenti). Passare sopra un articolo mostra la sua scheda di nota; fai clic per fissarla e modificarla; doppio clic o Invio apre il PDF.
- **Collegamenti tipizzati.** Registra come si relazionano gli articoli, secondo il tuo giudizio: uno *estende*, *contraddice*, *replica* o *applica il metodo di* un altro, oppure un tipo che definisci tu (ad es. *sostiene* / *sostenuto da*). Ogni collegamento si legge correttamente da entrambi gli articoli («Estende» / «Esteso da»), può avere una nota e un’evidenziazione PDF come prova, e compare nel grafo come un collegamento colorato ed etichettato, filtrabile per tipo. Aggiungili dalla scheda Citazioni di un articolo, dal menu contestuale, con ⌘K, o nel grafo trascinando con ⌥ da un articolo a un altro. Anche `paperlines relate chen2022 extends smith2021` e gli strumenti MCP `list_relations` / `add_relation`.
- **Articoli che lo citano.** Per qualsiasi articolo con un DOI o un ID arXiv, vedi chi lo cita, in tutto OpenAlex (con Semantic Scholar come alternativa): i 2.000 più citati, ordinabili per citazioni, data o **più connessi**, cioè gli articoli che citano anche altri articoli della tua biblioteca, di solito le migliori letture successive. Filtra, segna quali sono già nella tua biblioteca, e aggiungi quelli che vuoi tramite la verifica di importazione. Conservato per una settimana; `paperlines citing` e il server MCP fanno lo stesso.
- **Articoli chiave (dorsale).** Segna gli articoli su cui si regge un progetto, passaggio dopo passaggio: l’idea, poi ciò che si è costruito su di essa. Un passaggio può contenere più articoli (due gruppi che hanno trovato la stessa cosa nello stesso momento). Costruiscila nella finestra del progetto o con clic destro su un articolo → *Aggiungi alla dorsale*. Il grafo disegna gli articoli chiave come riquadri ambra numerati per passaggio (①, ②…), uniti da un percorso dorato. Altre due disposizioni la usano: **Albero** cresce da sinistra a destra a partire dalla dorsale, con ogni passaggio come riquadro con nome sul tronco e ogni altro articolo appeso all’articolo chiave a cui è più vicino; **Cerchio** mette ogni articolo su un anello, raggruppato per progetto e ordinato per anno (punti oltre i 150 articoli). Anche `paperlines spine "Thesis" add smith2018 --step 1`.
- **Pannello dell’assistente.** ⌘J (o il pulsante dell’assistente) apre una chat con il tuo **Claude Code** o **Codex**, collegato con il tuo account, quindi non c’è nessuna chiave API da configurare. Il pannello offre gli agenti che hai collegato in Impostazioni ▸ Assistenti IA; passa dall’uno all’altro dall’intestazione (cambiare agente avvia una nuova chat). Vede solo la tua biblioteca Paperlines, con gli stessi strumenti del server MCP. Sa quale articolo, PDF o nota hai aperto e suggerisce cose da chiedere in merito. I suoi passaggi si comprimono in una riga che puoi aprire, e i collegamenti `@citekey` e alle evidenziazioni nelle sue risposte aprono l’articolo o la pagina. È in **Sola lettura** finché non lo imposti su **Può modificare**; allora può scrivere note, evidenziazioni, collegamenti e suggerimenti (non elimina mai nulla), e ogni cambiamento che fa viene mostrato nella chat.
- **Aspetto.** Impostazioni ▸ Aspetto: tema, colore d’accento (verde acqua, blu, viola, verde, ambra, rosa), disposizione (barra laterale e assistente su entrambi i lati: Classica, Speculare, entrambi a sinistra, entrambi a destra), icone sottili o normali, ed etichette facoltative sotto le icone della barra superiore.
- **Assistenti IA.** Impostazioni → Assistenti IA collega il server MCP integrato a Claude Code, Claude Desktop, Codex, Antigravity, Gemini CLI, Grok e Cursor con un clic (modifica la configurazione propria di ogni assistente, o usa il suo comando `mcp add`, lasciando intatto il resto), e installa tre competenze: **paperlines** (lavorare con i tuoi articoli), **paperlines-notes** (scrivere note di articolo nel tuo formato Idea chiave / Metodo / Perché conta, oppure argomento per argomento: evidenzia nel PDF la frase dietro ogni argomento, nel colore del suo significato, e collega ogni punto della nota alla sua evidenziazione; anche sintesi di progetto e bozze di stato dell’arte; mostra il testo e chiede prima di salvare, e non sovrascrive mai nulla) e **paperlines-scout** (trovare gli articoli che ti mancano). L’assistente vede i tuoi progetti e di cosa tratta la tua biblioteca, legge il PDF di un articolo, evidenzia i passaggi citandoli (il lettore li colloca sulla pagina la prossima volta che il PDF viene aperto), e può creare note o aggiungervi contenuto. L’app recepisce ciò che ha cambiato ogni volta che la sua finestra torna in primo piano. Chiedigli cosa leggere dopo: suggerisce articoli con le ragioni (citati da diversi articoli del tuo progetto, che ne citano diversi, correlati, o pertinenti a un argomento) e li mette nella posta in arrivo **Articoli suggeriti** del progetto, dove aggiungi o scarti ciascuno; nulla entra nella tua biblioteca senza un tuo clic, e gli articoli scartati non tornano mai. Anche `paperlines suggest --project NAME [--topic …] [--post]` e `paperlines projects`.
- **Schede e disposizioni.** PDF, note e grafo si aprono in schede. Tre disposizioni: solo biblioteca, biblioteca con lettore, e solo lettore.
- **Cita.** Copia una citazione (⌘⇧C) o una voce bibliografica (⌘⇧B) in uno qualsiasi dei circa 80 stili CSL integrati (APA, Chicago, IEEE, Nature, Vancouver…). Si incolla come testo formattato in Word o Google Docs. **Trova PDF ad accesso aperto** recupera una copia legale tramite OpenAlex.
- **Esporta.** BibTeX, CSL-JSON, RIS, un elenco di riferimenti in Markdown, una bibliografia formattata (HTML, in qualsiasi stile) e una cartella di note Markdown. **Intera biblioteca** scrive una cartella, `library.json` più `pdfs/`, con tutto: gli articoli e i loro PDF, le note, le evidenziazioni, i tag, i progetti con i loro colori e articoli chiave, il grafo delle citazioni (compresi i collegamenti impostati a mano) e i collegamenti tipizzati con le loro prove. **Aggiungi ▸ Importa biblioteca…** la porta in un’altra biblioteca (su un altro computer, o unita a una biblioteca esistente: gli articoli già presenti vengono saltati). Anche `paperlines export-library DIR` e `paperlines import-dump FOLDER`. **Mantieni aggiornato questo file** riscrive un file `.bib` (o altro) ogni volta che la biblioteca cambia, come Better BibTeX, così i progetti LaTeX restano aggiornati.
- **Aiuto dove serve.** I pulsanti ⓘ nelle Impostazioni e accanto a ricerca, Cestino e Duplicati spiegano ogni opzione.
- **Sicurezza.** Un backup giornaliero con ripristino con un clic, un backup prima di ogni aggiornamento dello schema, transazioni ovunque, e `doctor`.
- **Riga di comando e MCP.** La CLI `paperlines`, e un server MCP perché Claude Code o Claude Desktop possano cercare nella tua biblioteca e aggiungere punti alle note di articolo. Funziona in locale tramite stdio, mai sulla rete.

L’unico accesso alla rete riguarda le ricerche di metadati, riferimenti e articoli citanti (Crossref, OpenAlex, Semantic Scholar, arXiv), e solo quando aggiungi articoli o le richiedi, più una richiesta a GitHub all’apertura dell’app per vedere se è uscita una nuova versione (Impostazioni → Generale la disattiva). Vengono inviati solo identificativi (DOI, ID arXiv). Una chiave API OpenAlex gratuita (Impostazioni → Citazioni) ti dà una tua quota giornaliera; senza, le ricerche condividono una piccola quota con la tua rete. **Impostazioni → Modalità offline** disattiva tutto questo.

</details>

## Compilare dai sorgenti

Prerequisiti:

- Node 26+, pnpm 12.21 (versione esatta in `package.json`), Rust tramite rustup (versione fissata in `rust-toolchain.toml`)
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

Per una build macOS universale, esegui `rustup target add x86_64-apple-darwin aarch64-apple-darwin`, poi `pnpm tauri build --target universal-apple-darwin`.

Verifiche, architettura e convenzioni sono descritte in [docs/development.md](../development.md) e [docs/architecture.md](../architecture.md).

## Per saperne di più

- [Novità](../CHANGELOG.md): le modifiche di ogni versione
- [Sviluppo](../development.md): verifiche, rilasci, firma, Nix, Windows, ridenominazione
- [Politica di firma del codice](../code-signing.md): cosa viene firmato, e da chi
- [Architettura](../architecture.md): come è organizzato il codice e perché
- [Contribuire](../../.github/CONTRIBUTING.md): come dare una mano

## Community

Segnalazioni di bug, idee e pull request sono benvenute: [apri una issue](https://github.com/Paperlines/paperlines/issues) oppure leggi [CONTRIBUTING.md](../../.github/CONTRIBUTING.md) per iniziare. Grazie a tutti coloro che hanno contribuito:

<a href="https://github.com/Paperlines/paperlines/graphs/contributors"><img src="https://contrib.rocks/image?repo=Paperlines/paperlines" alt="Contributori" /></a>

Se Paperlines aiuta la tua ricerca, una ⭐ su GitHub aiuta altri ricercatori a trovarlo.

## Cita Paperlines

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

**Aiuto e informazioni → Cita Paperlines** nell’app fornisce la voce con la tua versione esatta, e in APA.

</details>

## Licenza

Copyright © 2026 i contributori di Paperlines e Yoav Yosif-Or. Paperlines è software libero sotto la [GNU Affero General Public License v3.0 o successiva](../../LICENSE): puoi usarlo, studiarlo, condividerlo e modificarlo, e se distribuisci una versione modificata (anche facendola funzionare come servizio di rete), devi condividere le tue modifiche con la stessa licenza.

<sub>Claude, Codex, Gemini, Antigravity, Grok e Cursor sono marchi dei rispettivi proprietari. I loro nomi e le loro icone compaiono solo per indicare con quali strumenti funziona Paperlines, non come un’approvazione. Le icone degli assistenti provengono da [Lobe Icons](https://github.com/lobehub/lobe-icons) (licenza MIT, vedi `src/assets/agents/LICENSE-lobe-icons.txt`).</sub>

---

<p align="center">
  Creato da <a href="https://github.com/yoav-yosifor"><strong>Yoav Yosif-Or</strong></a>
</p>
