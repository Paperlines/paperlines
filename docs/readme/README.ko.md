<div align="center">

<a href="https://paperlines.github.io/paperlines/"><img src="../../src/assets/logo-128.png" alt="Paperlines 로고" width="112" height="112" /></a>

<h1>Paperlines<br />&#8203;<sup><sub><em>Nanos gigantum humeris insidentes</em></sub></sup></h1>

**논문, 노트, 그리고 논문들이 서로 인용하는 관계를 하나의 로컬 앱에서.**

macOS, Windows, Linux용 무료 오픈 소스 참고문헌 관리 프로그램이에요. 논문, 노트, 그리고 논문들이 서로 인용하는 관계를 보여 주는 실시간 지도를 내 컴퓨터의 앱 하나에 담았어요.

<!-- the release workflow points these buttons at each new version -->
<a href="https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.dmg"><img src="../assets/readme/download-macos.svg" alt="macOS용 다운로드 (Apple Silicon)" height="52" /></a> <a href="https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64-setup.exe"><img src="../assets/readme/download-windows.svg" alt="Windows용 다운로드" height="52" /></a> <a href="https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_amd64.AppImage"><img src="../assets/readme/download-linux.svg" alt="Linux용 다운로드 (AppImage)" height="52" /></a>

[![최신 릴리스](https://img.shields.io/github/v/release/Paperlines/paperlines?color=0e7490)](https://github.com/Paperlines/paperlines/releases/latest) [![다운로드 수](https://img.shields.io/github/downloads/Paperlines/paperlines/total?color=0e7490)](https://github.com/Paperlines/paperlines/releases) [![CI](https://github.com/Paperlines/paperlines/actions/workflows/ci.yml/badge.svg)](https://github.com/Paperlines/paperlines/actions/workflows/ci.yml) [![라이선스: AGPL v3+](https://img.shields.io/badge/licence-AGPL--3.0--or--later-0e7490)](../../LICENSE) [![마지막 커밋](https://img.shields.io/github/last-commit/Paperlines/paperlines?color=0e7490)](https://github.com/Paperlines/paperlines/commits/main) [![스타](https://img.shields.io/github/stars/Paperlines/paperlines?style=social)](https://github.com/Paperlines/paperlines/stargazers)

[**다운로드**](#download) · [기능](#why-paperlines) · [명령줄과 MCP](#command-line-and-ai-assistants) · [자주 묻는 질문](#questions-people-ask) · [기여하기](../../.github/CONTRIBUTING.md)

무료 · 오픈 소스 · 계정 불필요 · 클라우드 없음 · 텔레메트리 없음

[English](../../README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Português (Brasil)](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · **한국어** · [हिन्दी](README.hi.md)

</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/hero-dark.png" />
    <img src="../assets/readme/hero-light.png" alt="Paperlines: 라이브러리, 수식과 링크가 있는 논문 노트, PDF 리더를 나란히 배치한 화면" width="100%" />
  </picture>
</p>

<a id="why-paperlines"></a>

## Paperlines를 쓰는 이유

연구를 위한 읽기는 참고문헌 관리 프로그램, 노트 앱, 쌓여 가는 PDF라는 세 곳에서 동시에 이뤄져요. Paperlines는 이 셋을 내 컴퓨터의 창 하나에 모아 줘요.

- **모으기.** PDF, EPUB, 폴더째로 끌어다 놓거나, DOI, arXiv ID, PubMed ID를 붙여넣거나, BibTeX, RIS, CSL-JSON, Zotero 라이브러리를 가져올 수 있어요. 메타데이터는 Crossref와 OpenAlex에서 보완하고, 저장하기 전에 모든 내용을 직접 검토해요.
- **읽고 주석 달기.** 빠른 PDF 리더에서 의미 있는 색(핵심 아이디어, 방법, 반론…)으로 하이라이트하고, 밑줄과 영역 선택도 쓸 수 있어요. "노트에 인용"을 누르면 하이라이트가 해당 페이지로 가는 링크와 함께 노트에 들어가요.
- **연결되는 노트 쓰기.** 모든 논문에 노트가 있고, 자유 노트와 프로젝트 노트도 만들 수 있어요. `[[links]]`, `@citekey` 인용, 백링크, 표, LaTeX 수식을 지원하는 Markdown이고, 입력하는 동안 바로 렌더링돼요.
- **논문의 연결 보기.** 참고문헌 목록은 한 번 가져와 캐시해 둬요. 인용 그래프는 *내* 논문 중 어느 것이 어느 것을 인용하는지 보여 주고, 논문을 추가하면 오프라인에서도 갱신돼요.
- **어디서든 인용.** 약 80가지 인용 스타일, LaTeX용으로 항상 최신 상태인 BibTeX 파일, 라이브러리 전체를 폴더 하나로 내보내는 것까지 모든 것을 내보낼 수 있어요.
- **내 것.** SQLite 파일 하나와 PDF가 내가 고른 폴더에 저장돼요. 매일 백업하고 한 번의 클릭으로 복원해요. 내가 요청한 조회 외에는 아무것도 컴퓨터 밖으로 나가지 않아요.

## 생각을 돕는 인용 그래프

<p align="center">
  <img src="../assets/readme/graph.png" alt="트리 레이아웃의 인용 그래프. 프로젝트의 핵심 논문이 번호가 붙은 단계로 배치되어 있어요" width="100%" />
</p>

- 논문이 실시간 힘 기반 레이아웃에서 움직여요. 하나를 끌면 이웃한 논문이 따라오고, 마우스를 올리면 그 논문이 인용하는 논문(파랑)과 그 논문을 인용하는 논문(주황)이 밝게 표시돼요.
- 채우기는 프로젝트 색, 테두리는 읽기 상태예요. 연도, 태그, 프로젝트, 상태별 필터와 논문 하나를 중심으로 한 로컬 그래프가 있어요.
- **핵심 논문(스파인):** 프로젝트가 기대고 있는 논문을 단계별로 표시해요. **트리** 레이아웃은 여기서 시작해 나머지 분야를 뻗어 나가게 하고, **원형**은 모든 논문을 프로젝트와 연도별로 묶어요.
- **유형이 있는 연결**을 내 판단대로 기록해요. 한 논문이 다른 논문을 *확장*하거나, *반박*하거나, *재현*하거나, *방법을 적용*한다는 식으로요. 메모와 근거가 되는 하이라이트를 붙일 수 있어요.

## 다음에 읽을 논문 찾기

<p align="center">
  <img src="../assets/readme/citing.png" alt="한 논문의 인용 목록과 그 논문을 인용한 논문들을 피인용 수 순으로 정렬한 화면" width="100%" />
</p>

- **이 논문을 인용한 논문:** 어떤 논문이든 OpenAlex 전체에서 그 논문을 인용한 논문 중 피인용 수 상위 2,000편을 보여 줘요. **연결이 많은 순**으로 정렬하면 내 라이브러리의 다른 논문도 인용하는 논문이 먼저 나오는데, 대개 다음에 읽기 가장 좋은 논문이에요.
- **온라인 검색**은 OpenAlex, Semantic Scholar, arXiv, PubMed, Crossref, Europe PMC, DataCite, DOAJ를 한 번에 검색해 하나의 목록으로 합치고, 이미 가진 논문에는 표시를 해 줘요. 모두 무료예요.
- 중복은 노트나 하이라이트를 잃지 않고 찾아서 병합해요.

## 브라우저에서 논문 저장하기

<p align="center">
  <a href="https://chromewebstore.google.com/detail/paperlines/ooldfogehieegmochobljichkajignkf"><img src="../assets/readme/extension.png" alt="논문 페이지에서 논문과 PDF를 저장할 준비가 된 Paperlines 확장 프로그램" width="100%" /></a>
</p>

- **논문 페이지에서 클릭 한 번:** 학술지 페이지, arXiv, PubMed, DOI 링크에서 Paperlines 버튼이 찾아낸 논문(제목, 저자, 연도, 학술지, 식별자)을 보여 주고 PDF와 함께 저장해요.
- **내 라이브러리를 알아요:** 이미 라이브러리에 있는 논문이면 알려 주고, PDF 없이 가지고 있는 논문에는 중복을 만드는 대신 PDF를 붙여 줘요.
- **구독도 그대로 쓸 수 있어요:** PDF는 내 브라우저의 로그인으로 다운로드해요.
- **프라이버시:** 클릭했을 때만 페이지를 읽고, 찾은 정보는 서버가 아니라 내 컴퓨터의 Paperlines에 전달해요. 앱이 닫혀 있어도 동작해요.
- **지원 브라우저:** Google Chrome, Microsoft Edge, Brave, Arc, Vivaldi, Chromium.

**👉 [브라우저에 Paperlines 추가하기](https://chromewebstore.google.com/detail/paperlines/ooldfogehieegmochobljichkajignkf)**, 그런 다음 앱의 **설정 → 브라우저 확장 프로그램**에서 **연결**을 클릭하세요.

## 내 AI 어시스턴트 사용하기

<p align="center">
  <img src="../assets/readme/assistants.png" alt="설정 → AI 어시스턴트와 Paperlines의 스킬 3개" width="80%" />
</p>

- **어시스턴트 패널(⌘J):** 열려 있는 논문, PDF, 노트에 대해 내 Claude Code나 Codex와 대화할 수 있어요. 편집을 허용하기 전에는 읽기 전용이고, 어시스턴트가 한 모든 변경은 그대로 표시돼요.
- 내장 MCP 서버를 통해 Claude Code, Claude Desktop, Codex, Antigravity, Gemini CLI, Grok, Cursor에 **한 번의 클릭으로 연결**하고, 스킬 3개를 함께 설치해요. 논문 다루기, 구조화된 논문 노트 쓰기(각 항목이 PDF의 하이라이트에 연결돼요), 내가 놓친 논문 찾기예요.
- 추천은 프로젝트의 **추천 논문** 받은편지함에 들어와요. 내가 클릭하기 전에는 아무것도 라이브러리에 들어오지 않아요.

<a id="download"></a>

## 다운로드

<!-- the release workflow updates these links to each new version -->
| 플랫폼 | 설치 파일 | 기타 형식 |
| --- | --- | --- |
| **macOS**, Apple Silicon (M1 이후) | [Paperlines_0.1.10_aarch64.dmg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.dmg) | [.pkg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.pkg) |
| **macOS**, Intel | [Paperlines_0.1.10_x64.dmg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64.dmg) | [.pkg](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64.pkg) |
| **Windows** 10/11, x64 | [Paperlines_0.1.10_x64-setup.exe](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64-setup.exe) (관리자 권한 불필요) | [.msi](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_x64_en-US.msi) |
| **Linux**, x86_64 | [Paperlines_0.1.10_amd64.AppImage](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_amd64.AppImage) | [.deb](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_amd64.deb) · [.rpm](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines-0.1.10-1.x86_64.rpm) · [CLI](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/paperlines-x86_64-unknown-linux-gnu) |
| **Linux**, aarch64 | [Paperlines_0.1.10_aarch64.AppImage](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_aarch64.AppImage) | [.deb](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines_0.1.10_arm64.deb) · [.rpm](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/Paperlines-0.1.10-1.aarch64.rpm) · [CLI](https://github.com/Paperlines/paperlines/releases/download/v0.1.10/paperlines-aarch64-unknown-linux-gnu) |
| **NixOS** | `nix profile install github:Paperlines/paperlines` | 아래 참고 사항 확인 |

모든 파일은 [릴리스 페이지](https://github.com/Paperlines/paperlines/releases/latest)에 있어요. Linux 패키지에는 glibc 2.35 이상이 필요해요(Ubuntu 22.04, Debian 12, Fedora 36 이후).

**브라우저 확장 프로그램(Chrome, Edge, Brave, Arc, Vivaldi):** 읽고 있는 논문과 그 PDF를 클릭 한 번으로 저장해요. [Chrome 웹 스토어에서 추가](https://chromewebstore.google.com/detail/paperlines/ooldfogehieegmochobljichkajignkf)한 다음, 앱의 **설정 → 브라우저 확장 프로그램**에서 **연결**을 클릭하세요. 스토어를 쓰지 않는 브라우저를 위한 [.zip](https://github.com/Paperlines/paperlines/releases/latest/download/paperlines-browser-extension.zip)도 있어요.

### 앱 안에서 업데이트하기

<p align="center">
  <img src="../assets/readme/update.png" alt="업데이트 대화상자: 새로운 기능, 만든 사람, 지금 업데이트 또는 나중에" width="420" />
</p>

새 버전이 나오면 Paperlines가 다음에 열릴 때 알려 줘요. 새로운 기능, 만든 사람, 그리고 **지금 업데이트**와 **나중에** 중 선택할 수 있어요. 업데이트는 서명되어 있고 설치하기 전에 검증해요. macOS 앱, Windows 설치 파일, AppImage는 스스로 업데이트하고, `.deb`, `.rpm`, Nix로 설치한 경우에는 패키지 관리자로 업데이트해요. 설정 → 일반에서 확인을 끌 수 있고, 오프라인 모드에서는 확인하지 않아요.

<details>
<summary>플랫폼별 참고 사항: macOS, Windows에서 처음 열기, Linux, NixOS, COSMIC/Wayland</summary>

**macOS.** `.dmg`를 열고 Paperlines를 응용 프로그램 폴더로 끌어다 놓으세요. 다운로드 파일은 Apple의 서명과 공증을 거쳤기 때문에 경고 없이 열려요. `paperlines` 명령을 쓰려면 **설정 → 명령줄**을 사용하거나 `.pkg`로 설치하세요. `.pkg`는 앱을 응용 프로그램 폴더에, 명령을 `/usr/local/bin`에 설치해요. 제거하려면 앱(과 `/usr/local/bin/paperlines`)을 삭제하면 되고, 라이브러리는 그대로 남아요.

**Windows에서 처음 열기.** Windows에 "Windows의 PC 보호"가 표시되면 **추가 정보 → 실행**을 클릭하세요. 서명된 Windows 빌드도 준비 중이에요([코드 서명 정책](../code-signing.md)).

**Linux.** `.deb`와 `.rpm` 패키지는 CLI를 `paperlines`로 설치해요. AppImage라면 별도 파일인 `paperlines-<triple>`을 PATH에 두거나 **설정 → 명령줄 → 명령줄 도구 설치**를 사용하세요.

**NixOS.** 이 저장소는 앱과 CLI를 소스에서 빌드하는 flake예요(x86_64와 aarch64).

```sh
nix run github:Paperlines/paperlines            # try it
nix profile install github:Paperlines/paperlines
```

NixOS나 home-manager 설정에서는 flake를 input으로 추가하고 그 overlay를 사용하세요.

```nix
nixpkgs.overlays = [ inputs.paperlines.overlays.default ];
environment.systemPackages = [ pkgs.paperlines ];   # or home.packages
```

이렇게 하면 앱이 데스크톱 항목과 아이콘, 그리고 `paperlines` 명령과 함께 설치돼요. 참고 사항:
- API 키는 Secret Service에 저장돼요. 하나를 켜 두세요(`services.gnome.gnome-keyring.enable = true;` 또는 KeePassXC). 없으면 대신 암호화된 파일에 보관해요.
- AppImage는 NixOS에서 그대로는 실행되지 않아요. flake(또는 `appimage-run`)를 사용하세요.

**COSMIC(및 다른 Wayland 데스크톱).** COSMIC용으로 만들었지만 아직 테스트하지 못했으니 제보를 환영해요.
- 라이트/다크는 데스크톱 설정을 따라요(COSMIC, GNOME, KDE가 쓰는 XDG 데스크톱 포털에서 읽어요). 앱이 열려 있는 동안 바꿔도 반영돼요. 설정의 **시스템** 테마가 바로 이것을 뜻해요.
- 창에 올바른 앱 ID가 있어서 독에 맞는 아이콘이 표시되고, 창이 실행기와 함께 묶여요.
- Wayland의 NVIDIA 드라이버에서는 WebKitGTK의 DMA-BUF 렌더러가 자동으로 꺼져요(켜 두면 빈 창이 표시돼요). 계속 켜 두려면 `WEBKIT_DISABLE_DMABUF_RENDERER=0`으로 설정하세요.
- 파일 대화상자는 GTK의 것이에요. 창에는 시스템 제목 표시줄이나 메뉴 막대가 없어요. Paperlines의 자체 상단 바에 창 버튼이 있고, 이 바를 끌어서 창을 옮겨요.

</details>

<a id="command-line-and-ai-assistants"></a>

## 명령줄과 AI 어시스턴트

`paperlines` 명령은 앱과 같은 라이브러리를 다뤄요. macOS의 `.pkg`가 설치해 주고, 다른 환경에서는 **설정 → 명령줄 → 명령줄 도구 설치**를 사용하세요.

<details>
<summary>명령</summary>

macOS의 `.pkg`는 자동으로 설치해 줘요. 그 외에는 **설정 → 명령줄 → 명령줄 도구 설치**를 사용하세요. macOS에서는 앱에 포함된 CLI를 `~/.local/bin/paperlines`에 링크해요. 그런 다음:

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

모든 명령에서 `--json`을 쓸 수 있어요. `--library DIR` 또는 `PAPERLINES_LIBRARY=DIR`로 다른 라이브러리를 선택해요. CLI, 앱, MCP 서버는 같은 구현(`crates/ops`)을 공유하기 때문에 결과가 똑같아요.

</details>

<details>
<summary>Claude Code, Claude Desktop 등을 위한 MCP 서버</summary>

```sh
claude mcp add paperlines -- paperlines mcp
```

Claude Desktop에서는 `claude_desktop_config.json`에 다음을 추가하세요.

```json
{ "mcpServers": { "paperlines": { "command": "paperlines", "args": ["mcp"] } } }
```

도구: `search_library`, `get_item`, `get_paper_note`, `list_citations`, `find_citing_papers`, `list_relations`, `export_bibliography`(모두 읽기 전용이고, `find_citing_papers`는 결과가 캐시되어 있지 않으면 네트워크를 사용해요), `add_bullet`(논문 노트에 글머리 기호 항목 하나를 추가), `add_relation`(사용자가 요청한 유형이 있는 연결을 기록). 서버는 stdin과 stdout으로만 통신해요.

</details>

<a id="questions-people-ask"></a>

## 자주 묻는 질문

<details>
<summary>계정이 필요한가요? 클라우드로 전송되는 것이 있나요?</summary>

계정도, 클라우드도, 텔레메트리도 없어요. 라이브러리는 내 컴퓨터의 폴더예요. 네트워크 요청은 논문을 추가하거나 요청할 때 하는 메타데이터, 참고문헌, 피인용 논문 조회(Crossref, OpenAlex, Semantic Scholar, arXiv)로, DOI 같은 식별자를 보내는 것과, 앱을 열 때 새 버전이 나왔는지 확인하기 위해 GitHub에 보내는 요청 한 번뿐이에요. **설정 → 오프라인 모드**를 켜면 이 모두를 끌 수 있어요.

</details>

<details>
<summary>Zotero에서 옮길 수 있나요?</summary>

네. **추가 → Zotero에서 가져오기**로 논문을 PDF, 컬렉션(프로젝트로), 태그, 노트, 하이라이트와 함께 가져와요. Zotero의 데이터베이스는 먼저 복사해서 쓰고 절대 바꾸지 않기 때문에 둘을 계속 함께 쓸 수 있어요.

</details>

<details>
<summary>내 데이터는 어디에 있고 어떻게 백업하나요?</summary>

| | macOS | Linux |
| --- | --- | --- |
| 라이브러리(데이터베이스, `pdfs/`, `backups/`. **설정 → 라이브러리**에서 옮길 수 있어요) | `~/Library/Application Support/Paperlines/` | `$XDG_DATA_HOME/paperlines/` (기본값 `~/.local/share/paperlines/`) |
| 설정(API 키 대체 저장 위치) | `~/Library/Application Support/Paperlines/` | `$XDG_CONFIG_HOME/paperlines/` |
| 캐시 | `~/Library/Caches/Paperlines/` | `$XDG_CACHE_HOME/paperlines/` |

- **라이브러리**는 SQLite 파일 하나(WAL, FTS5)와 내용 해시로 저장한 PDF로 이뤄져요. 원본 파일은 복사해서 가져오고 절대 바꾸지 않아요.
- **클라우드 폴더.** 라이브러리를 iCloud Drive나 Dropbox에 두는 경우 동기화하기 전에 앱을 종료하세요. 클라우드 클라이언트가 열려 있는 SQLite 데이터베이스를 동기화하면 안 돼요.
- **API 키.** 키(Semantic Scholar와 OpenAlex, 둘 다 선택 사항)는 macOS 키체인이나 Linux Secret Service에 저장돼요. Secret Service가 없으면 설정 폴더의 암호화된 파일에 저장돼요.

백업은 매일, 그리고 업그레이드할 때마다 만들어져요. **설정 → 라이브러리**에서 한 번의 클릭으로 복원할 수 있고, 터미널에서는 `paperlines backup`으로 같은 일을 할 수 있어요.

</details>

<details>
<summary>LaTeX와 함께 쓸 수 있나요?</summary>

네. 약 80가지 스타일로 인용을 복사하고, BibTeX, CSL-JSON, RIS로 내보내고, **이 파일을 계속 업데이트**를 쓰면 Better BibTeX처럼 라이브러리가 바뀔 때마다 `.bib` 파일을 다시 써요.

</details>

<details>
<summary>Paperlines가 하는 모든 일</summary>

- **라이브러리.** PDF, EPUB, 폴더를 끌어다 놓거나 DOI, arXiv ID, BibTeX, RIS, CSL-JSON 파일로 논문을 추가해요. 각 파일은 파일 이름이 아니라 제목과 저자로 표시돼요. 메타데이터는 파일(PDF 정보, EPUB 패키지 데이터)에서 가져오고 Crossref나 OpenAlex로 보완해요. DOI가 없는 PDF는 첫 페이지 텍스트로 찾아요. 저장하기 전에 모든 내용을 직접 검토해요. 라이브러리는 정렬할 수 있는 표(제목, 작성자, 연도, 추가한 날짜)이고, 권, 호, 쪽수, 출판사, 출판지, ISBN/ISSN, 판, 총서, 편집자까지 모든 서지 항목을 편집할 수 있어요.
- **Zotero에서 가져오기.** 논문을 PDF, 컬렉션(프로젝트로), 태그, 노트, 하이라이트와 함께 가져와요. Zotero의 데이터베이스는 먼저 복사해서 쓰고 절대 바꾸지 않아요. 이 앱에서 만든 JSON 덤프도 가져올 수 있어요.
- **중복과 휴지통.** 중복 보기에서는 PDF가 같거나, 같은 연도에 제목이 거의 같은 논문을 찾아요. 모든 노트, 하이라이트, 태그, 파일을 그대로 유지한 채 하나로 병합할 수 있어요. 삭제하면 논문이 휴지통으로 이동하고(실행 취소 가능), 30일 뒤(변경 가능)에 자동으로 비워져요.
- **검색.** 전체 텍스트 검색은 제목, 저자, 초록, 노트, 하이라이트를 대상으로 하고 한정자를 쓸 수 있어요. `tag:ml/nlp project:"Thesis" author:hinton year:>=2020 is:unread has:pdf cites:<citekey> cited-by:<citekey>`처럼요. `-`는 해당 단어를 제외해요. 검색은 저장할 수 있어요.
- **정리.** 색이 있는 계층형 태그(이름 변경과 병합 가능), 프로젝트, 읽기 상태, 평점, 그리고 명령 팔레트(⌘K / Ctrl+K).
- **읽기.** 하이라이트, 밑줄, 영역 선택을 지원하는 PDF.js 리더예요. 하이라이트 색에는 의미가 있어요(노랑 = 핵심 아이디어 등). "노트에 인용"은 하이라이트를 해당 페이지로 가는 링크와 함께 논문 노트에 복사해요. "주석이 달린 PDF 내보내기"는 사본을 만들고 원본은 절대 바꾸지 않아요.
- **빠른 추가.** 상단 바의 입력란에 DOI, arXiv ID, PubMed ID나 제목을 붙여넣고 Enter를 누르면 검토한 뒤 추가할 수 있어요. 입력란 끝의 버튼에는 다른 방법(파일, 폴더, BibTeX, Zotero, 라이브러리 내보내기 파일, 온라인 검색)이 있어요.
- **논문 노트.** 모든 논문에는 노트가 하나 있어요. 머리말(제목, 저자, 날짜)은 논문에서 자동으로 만들어지고, 본문은 내가 쓴 글머리 기호 항목이에요. 노트는 Markdown이고, 다른 노트와 논문으로 가는 `[[links]]`(`[[`를 입력하면 후보가 나오고, 일치하는 것이 없으면 새 노트를 제안하며, 그 링크를 따라가면 노트가 만들어져요), `@citekey`, 수식, 백링크를 지원해요. 수식은 LaTeX로, 인라인은 `$…$`, 가운데 정렬 수식은 `$$…$$`(여러 줄도 가능)로 쓰고 KaTeX로 렌더링해요. 수식 안에서 `\`를 입력하면 명령이 기호와 함께 자동 완성되고(`\al` → `\alpha` α), 편집기 도구 모음에는 제목과 소제목, 굵게, 기울임, 취소선, 코드, 글머리 기호·번호·체크 목록과 인용(단축키: ⌘B, ⌘I, ⌘E, ⌘⇧X, ⌘⇧8/7/9, ⌘⌥1–3. 각 버튼은 켜고 끌 수 있고, Enter를 누르면 목록이 이어져요), 링크 버튼, 인라인 수식과 블록 수식 버튼, 그리고 그리스 문자, 연산자, 관계, 화살표, 집합과 논리 기호, 악센트를 모은 **Ω** 팔레트가 있어요. 실시간 미리보기: 편집 중인 부분을 빼고 Markdown과 수식이 입력하는 동안 렌더링돼요. 자유 노트와 프로젝트 노트도 똑같이 동작해요.
- **온라인 검색.** OpenAlex, Semantic Scholar, arXiv, PubMed, Crossref, Europe PMC(생명과학, 무료 전문 제공), DataCite(데이터셋, 소프트웨어, 프리프린트), DOAJ(오픈 액세스 학술지)를 한 번에 검색해 순위가 매겨진 하나의 목록으로 합쳐요. 소스를 켜고 끌 수 있고, 이미 가진 논문을 확인할 수 있으며, 결과를 프로젝트 그래프에 매핑할 수 있어요. 모두 무료이고, 선택 사항인 키를 받는 것은 OpenAlex와 Semantic Scholar뿐이에요.
- **인용 그래프.** 참고문헌 목록은 한 번만 가져와(OpenAlex, 그다음 Semantic Scholar, 또는 내 GROBID 서버) 캐시해 둬요. 공개 인용 색인인 OpenCitations는 이들이 놓친 참고문헌을 보태고, 둘 다 모르는 논문이 있을 때 그 자리를 대신해요. 그래프에는 내 라이브러리에 있는 논문만 나타나요. 나중에 추가한 논문은 캐시에서 오프라인으로 연결돼요. 링크는 직접 추가하거나 제거할 수 있고, 다시 계산해도 그 결정은 유지돼요.
- **그래프 보기.** 논문은 제1저자와 연도로 이름 붙인 둥근 상자("Smith ’21")나 점으로 표시돼요. 실시간 힘 기반 레이아웃이라 논문이 떠다니다 자리를 잡고, 하나를 끌면 이웃한 논문이 딸려 오고, 확대하면 라벨이 나타나고, 마우스를 올리면 그 논문의 인용(파랑: 인용함, 주황: 인용됨)이 밝아지고 나머지는 흐려져요. 논문은 프로젝트 색으로 채워지고 테두리는 읽기 상태를 나타내며, 선택과 키보드 포커스는 상자 둘레에 윤곽선을 그리고, 캔버스의 작은 범례가 색의 의미를 알려 줘요. 톱니바퀴 버튼은 그래프 설정을 그래프 옆에 고정해요(창이 좁으면 먼저 넓혀요). **필터**(검색, 연결되지 않은 논문, 연도, 태그, 프로젝트, 상태, 선택한 논문 중심의 로컬 그래프), **그룹**(프로젝트, 태그, 상태별 색상, 상태 링, 범례), **표시**(상자 또는 점, 힘 기반 또는 연도별 레이아웃, 라벨, 화살표, 텍스트 페이드, 노드 크기, 링크 두께, 개요 지도), **힘**(중심, 반발, 링크 힘, 링크 거리)이 있어요. 논문에 마우스를 올리면 노트 카드가 나타나고, 클릭하면 고정하고 편집할 수 있으며, 더블 클릭하거나 Enter를 누르면 PDF가 열려요.
- **유형이 있는 연결.** 논문들이 어떤 관계인지 내 판단대로 기록해요. 한 논문이 다른 논문을 *확장*하거나, *반박*하거나, *재현*하거나, *방법을 적용*한다는 식이고, 직접 정의한 유형(예: *뒷받침함* / *뒷받침됨*)도 쓸 수 있어요. 각 연결은 어느 논문에서 봐도 올바르게 읽히고("확장함" / "확장됨"), 메모와 근거가 되는 PDF 하이라이트를 붙일 수 있고, 그래프에서는 유형별로 걸러 낼 수 있는 색이 있는 라벨 링크로 표시돼요. 논문의 인용 탭, 오른쪽 클릭 메뉴, ⌘K에서 추가하거나, 그래프에서 ⌥를 누른 채 한 논문에서 다른 논문으로 끌어서 추가해요. `paperlines relate chen2022 extends smith2021`과 MCP 도구 `list_relations` / `add_relation`로도 할 수 있어요.
- **이 논문을 인용한 논문.** DOI나 arXiv ID가 있는 논문이라면 OpenAlex 전체(대체 수단으로 Semantic Scholar)에서 누가 그 논문을 인용했는지 볼 수 있어요. 피인용 수 상위 2,000편을 피인용 수, 날짜, 또는 **연결이 많은 순**으로 정렬할 수 있는데, 마지막은 내 라이브러리의 다른 논문도 인용하는 논문을 뜻하고 대개 다음에 읽기 가장 좋은 논문이에요. 필터를 걸고, 이미 라이브러리에 있는 논문을 확인하고, 원하는 논문은 가져오기 검토를 거쳐 추가해요. 일주일 동안 보관돼요. `paperlines citing`과 MCP 서버로도 같은 일을 할 수 있어요.
- **핵심 논문(스파인).** 프로젝트가 기대고 있는 논문을 단계별로 표시해요. 먼저 아이디어, 그다음 그 위에 쌓인 논문 순이에요. 한 단계에 논문이 여러 편 들어갈 수 있어요(같은 발견을 동시에 한 두 그룹처럼). 프로젝트 대화상자에서 만들거나, 논문을 오른쪽 클릭 → *스파인에 추가*로 만들어요. 그래프는 핵심 논문을 단계 번호(①, ②…)가 붙은 호박색 상자로 그리고 금색 경로로 이어요. 이를 활용하는 레이아웃이 두 가지 더 있어요. **트리**는 스파인에서 왼쪽에서 오른쪽으로 뻗어 나가며, 각 단계는 줄기 위의 이름 붙은 상자가 되고 나머지 논문은 가장 가까운 핵심 논문에 매달려요. **원형**은 모든 논문을 하나의 고리에 놓고 프로젝트별로 묶어 연도순으로 정렬해요(논문이 150편을 넘으면 점으로 표시). `paperlines spine "Thesis" add smith2018 --step 1`로도 할 수 있어요.
- **어시스턴트 패널.** ⌘J(또는 어시스턴트 버튼)로 내 계정으로 로그인한 내 **Claude Code**나 **Codex**와의 대화를 열어요. API 키를 설정할 필요가 없어요. 패널에는 설정 ▸ AI 어시스턴트에서 연결한 에이전트가 나타나고, 헤더에서 전환할 수 있어요(전환하면 새 대화가 시작돼요). 어시스턴트는 MCP 서버와 같은 도구를 통해 내 Paperlines 라이브러리만 볼 수 있어요. 지금 열려 있는 논문, PDF, 노트를 알고 있고, 그것에 대해 물어볼 만한 것을 제안해요. 진행 단계는 한 줄로 접혀 있다가 펼칠 수 있고, 답변 속의 `@citekey`와 하이라이트 링크를 누르면 논문이나 해당 페이지가 열려요. **편집 가능**으로 바꾸기 전에는 **읽기 전용**이에요. 바꾸면 노트, 하이라이트, 연결, 추천을 쓸 수 있고(삭제는 하지 않아요), 어시스턴트가 한 모든 변경이 대화에 표시돼요.
- **화면 모양.** 설정 ▸ 화면 모양: 테마, 강조 색(청록, 파랑, 보라, 초록, 호박, 장미), 레이아웃(사이드바와 어시스턴트를 어느 쪽에 둘지: 클래식, 미러, 둘 다 왼쪽, 둘 다 오른쪽), 얇은 아이콘 또는 보통 아이콘, 상단 바 아이콘 아래의 선택적 라벨.
- **AI 어시스턴트.** 설정 → AI 어시스턴트에서 내장 MCP 서버를 Claude Code, Claude Desktop, Codex, Antigravity, Gemini CLI, Grok, Cursor에 한 번의 클릭으로 연결하고(각 어시스턴트 자체의 설정 파일을 편집하거나 그 어시스턴트의 `mcp add` 명령을 쓰며, 나머지 내용은 그대로 둬요), 스킬 3개를 설치해요. **paperlines**(논문 다루기), **paperlines-notes**(핵심 아이디어 / 방법 / 왜 중요한가 형식이나 논증별로 논문 노트 쓰기. 각 논증의 근거 문장을 PDF에서 그 의미에 맞는 색으로 하이라이트하고, 노트의 각 항목을 그 하이라이트에 연결해요. 프로젝트 종합과 관련 연구 초안도 쓰고, 저장하기 전에 글을 보여 주고 확인을 받으며, 덮어쓰지 않아요), **paperlines-scout**(내가 놓친 논문 찾기)예요. 어시스턴트는 내 프로젝트와 라이브러리의 주제를 파악하고, 논문의 PDF를 읽고, 구절을 인용해서 하이라이트하고(다음에 그 PDF를 열 때 리더가 페이지에 배치해요), 노트를 만들거나 덧붙일 수 있어요. 앱은 창이 다시 앞으로 올 때마다 어시스턴트가 바꾼 내용을 반영해요. 다음에 읽을 논문을 물어보면 이유(내 프로젝트의 여러 논문이 인용함, 그중 여러 편을 인용함, 관련 있음, 주제와 일치함)와 함께 논문을 추천하고 프로젝트의 **추천 논문** 받은편지함에 넣어 줘요. 거기서 하나씩 추가하거나 무시하고, 내가 클릭하기 전에는 아무것도 라이브러리에 들어오지 않으며, 무시한 논문은 다시 나오지 않아요. `paperlines suggest --project NAME [--topic …] [--post]`와 `paperlines projects`도 있어요.
- **탭과 레이아웃.** PDF, 노트, 그래프가 탭으로 열려요. 레이아웃은 세 가지예요. 라이브러리만, 라이브러리와 리더, 리더만.
- **인용.** 내장된 약 80가지 CSL 스타일(APA, Chicago, IEEE, Nature, Vancouver…)로 인용(⌘⇧C)이나 참고문헌 항목(⌘⇧B)을 복사해요. Word나 Google Docs에는 서식 있는 텍스트로 붙여넣어져요. **오픈 액세스 PDF 찾기**는 OpenAlex를 통해 합법적인 사본을 가져와요.
- **내보내기.** BibTeX, CSL-JSON, RIS, Markdown 참고문헌 목록, 서식이 적용된 참고문헌(HTML, 모든 스타일), Markdown 노트 폴더. **라이브러리 전체**는 `library.json`과 `pdfs/`로 이뤄진 폴더 하나에 모든 것을 써요. 논문과 PDF, 노트, 하이라이트, 태그, 색과 핵심 논문이 있는 프로젝트, 인용 그래프(직접 지정한 링크 포함), 근거가 있는 유형이 있는 연결까지예요. **추가 ▸ 라이브러리 가져오기…**로 다른 라이브러리에 가져와요(다른 컴퓨터든, 기존 라이브러리에 병합하든 가능하고, 이미 있는 논문은 건너뛰어요). `paperlines export-library DIR`과 `paperlines import-dump FOLDER`로도 할 수 있어요. **이 파일을 계속 업데이트**는 Better BibTeX처럼 라이브러리가 바뀔 때마다 `.bib`(또는 다른) 파일을 다시 써서 LaTeX 프로젝트가 항상 최신 상태로 유지돼요.
- **필요한 곳에서 도움말.** 설정과 검색, 휴지통, 중복 옆의 ⓘ 버튼이 각 옵션을 설명해요.
- **안전.** 한 번의 클릭으로 복원할 수 있는 매일의 백업, 스키마 업그레이드 전의 백업, 모든 곳에서의 트랜잭션, 그리고 `doctor`.
- **명령줄과 MCP.** `paperlines` CLI와, Claude Code나 Claude Desktop이 내 라이브러리를 검색하고 논문 노트에 글머리 기호 항목을 추가할 수 있는 MCP 서버. stdio로 로컬에서 실행되고 네트워크로는 실행되지 않아요.

네트워크 접속은 논문을 추가하거나 요청할 때만 하는 메타데이터, 참고문헌, 피인용 논문 조회(Crossref, OpenAlex, Semantic Scholar, arXiv)와, 앱을 열 때 새 버전이 나왔는지 확인하는 GitHub 요청 한 번(설정 → 일반에서 끌 수 있어요)뿐이에요. 식별자(DOI, arXiv ID)만 전송돼요. 무료 OpenAlex API 키(설정 → 인용)가 있으면 내 전용 일일 사용량을 받고, 없으면 같은 네트워크의 다른 사용자와 적은 사용량을 나눠 써요. **설정 → 오프라인 모드**를 켜면 이 모두를 끌 수 있어요.

</details>

## 소스에서 빌드하기

사전 요구 사항:

- Node 26 이상, pnpm 12.21(정확한 버전은 `package.json`에 있어요), rustup으로 설치한 Rust(버전은 `rust-toolchain.toml`에 고정돼 있어요)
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

macOS 유니버설 빌드를 만들려면 `rustup target add x86_64-apple-darwin aarch64-apple-darwin`을 실행한 다음 `pnpm tauri build --target universal-apple-darwin`을 실행하세요.

검사, 아키텍처, 규칙은 [docs/development.md](../development.md)와 [docs/architecture.md](../architecture.md)에 있어요.

## 더 알아보기

- [새로운 기능](../CHANGELOG.md): 모든 버전의 변경 사항
- [개발](../development.md): 검사, 릴리스, 서명, Nix, Windows, 이름 변경
- [코드 서명 정책](../code-signing.md): 무엇을 누가 서명하는지
- [아키텍처](../architecture.md): 코드가 어떻게 구성되어 있고 그 이유가 무엇인지
- [기여하기](../../.github/CONTRIBUTING.md): 도움을 주는 방법

## 커뮤니티

버그 제보, 아이디어, 풀 리퀘스트를 환영해요. [이슈를 열거나](https://github.com/Paperlines/paperlines/issues) [CONTRIBUTING.md](../../.github/CONTRIBUTING.md)를 읽고 시작하세요. 기여해 주신 모든 분께 감사드려요.

<a href="https://github.com/Paperlines/paperlines/graphs/contributors"><img src="https://contrib.rocks/image?repo=Paperlines/paperlines" alt="기여자" /></a>

Paperlines가 연구에 도움이 되었다면 GitHub에서 ⭐를 눌러 주세요. 다른 연구자들이 Paperlines를 찾는 데 도움이 돼요.

## Paperlines 인용하기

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

앱의 **도움말 및 정보 → 논문에서 Paperlines 인용하기**에서 정확한 버전이 들어간 항목과 APA 형식을 받을 수 있어요.

</details>

## 라이선스

Copyright © 2026 the Paperlines contributors and Yoav Yosif-Or. Paperlines는 [GNU Affero General Public License v3.0 이상](../../LICENSE)에 따른 자유 소프트웨어예요. 누구나 사용하고, 연구하고, 공유하고, 수정할 수 있으며, 수정한 버전을 배포하는 경우(네트워크 서비스로 실행하는 것 포함) 변경 내용을 같은 라이선스로 공개해야 해요.

<sub>Claude, Codex, Gemini, Antigravity, Grok, Cursor는 각 소유자의 상표예요. 이 이름과 아이콘은 Paperlines가 어떤 도구와 함께 동작하는지 보여 주려는 목적으로만 표시했고, 보증을 뜻하지 않아요. 어시스턴트 아이콘은 [Lobe Icons](https://github.com/lobehub/lobe-icons)(MIT 라이선스, `src/assets/agents/LICENSE-lobe-icons.txt` 참조)에서 가져왔어요.</sub>

---

<p align="center">
  제작: <a href="https://github.com/yoav-yosifor"><strong>Yoav Yosif-Or</strong></a>
</p>
