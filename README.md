# Slack Web Workspace Rail

Slackのブラウザ版に、デスクトップアプリと同じワークスペースレール（左端の縦一列）を常時表示し、キーボードで切り替えられるようにするChrome拡張です。

<img src="docs/screenshot.png" alt="左端に6つのワークスペースが縦一列で並ぶSlackのブラウザ画面" width="300">

*左端の縦一列がワークスペースレール。ワークスペース名とチャンネル名は例示用に差し替えています。*

## できること

- **1つのタブで全ワークスペースを扱える** — 左端にワークスペースのアイコンが縦一列で常に並びます。ワークスペースごとにタブを開き分ける必要がなくなります
- **キーボードだけで切り替えられる** — `Cmd+Option+↑/↓`（Windows・Linuxは `Ctrl+Alt+↑/↓`）で、画面に並んでいる順のまま上下に移動します。端まで行くと反対側へループします
- **切り替えが速い** — ページを開き直さず、Slack内部の切り替えを呼びます。デスクトップアプリと同じ体感です
- **ショートカットを変更できる** — 他の拡張やブラウザの操作とぶつかる場合、設定画面で好きな組み合わせに割り当て直せます

## 導入前と導入後

| | 導入前 | 導入後 |
|---|---|---|
| タブの数 | ワークスペースの数だけ開く | 1つ |
| 切り替え方 | タブを探してクリック | キーボードで上下 |
| 切り替えの速さ | タブごとに読み込みが走る | 画面内で即時 |

## インストール

1. このリポジトリをダウンロードする（`Code` → `Download ZIP`、または `git clone`）
2. Chromeで `chrome://extensions` を開く
3. 右上の「デベロッパーモード」を有効にする
4. 「パッケージ化されていない拡張機能を読み込む」を押し、このフォルダを選ぶ
5. Slackのタブを再読み込みする

レールが出ないときは `Cmd+Shift+S`（Windowsは `Ctrl+Shift+S`）を押してください。Slack標準のレール表示切り替えです。

## 使い方

| 操作 | Mac | Windows / Linux |
|---|---|---|
| 次のワークスペース（下へ） | `Cmd+Option+↓` | `Ctrl+Alt+↓` |
| 前のワークスペース（上へ） | `Cmd+Option+↑` | `Ctrl+Alt+↑` |
| レールの表示・非表示（Slack標準） | `Cmd+Shift+S` | `Ctrl+Shift+S` |

ショートカットの変更は `chrome://extensions` → この拡張の「詳細」→「拡張機能のオプション」から行います。枠をクリックして割り当てたいキーを押し、「保存」を押すだけです。変更はSlackのタブを再読み込みしなくてもすぐ反映されます。

## 仕組み

ファイルは4つだけです。外部への通信もデータ収集もありません。

| ファイル | 役割 |
|---|---|
| `content.js` | `navigator.userAgent` の末尾に `CrOS` を追記する。Slackはこの文字列があるときだけブラウザ版でレールを表示するため |
| `switcher.js` | ショートカットを `keydown` で捕まえて `preventDefault` し、レールのボタン `[data-qa="team_sidebar_item"]` をクリックする。現在地は `data-team-active="true"` で判定する |
| `defaults.js` | 実行環境ごとの既定ショートカットと表示名 |
| `options.js` / `options.html` | ショートカットの設定画面 |

`permissions` は設定を保存する `storage` のみです。

## 制限と注意

- Slackの非公開の挙動（ChromeOS判定と `data-qa` 属性）に依存しています。Slack側の変更で動かなくなることがあります
- 現状のまま提供します。サポートや継続的な保守は約束しません。壊れたら自由に直して使ってください
- macOS の Google Chrome で動作確認済みです。Windows・Linuxは未検証です（既定のショートカットを切り替えているだけで、仕組みは同じです）
- Chromeウェブストアには公開していません。読み込みは手順どおり「パッケージ化されていない拡張機能」として行ってください

## ライセンス

MIT

---

## English

A Chrome extension that keeps Slack’s workspace rail always visible in the browser and lets you switch workspaces from the keyboard.

- **One tab for every workspace.** Slack only shows the rail to ChromeOS user agents, so this appends `CrOS` to the user agent.
- **Keyboard switching.** `Cmd+Option+↑/↓` on macOS, `Ctrl+Alt+↑/↓` on Windows/Linux, wrapping at both ends. Rebind them in the extension options.
- **Instant.** It clicks the rail button in place instead of reloading the page.
- **Minimal.** Four scripts, no network calls, no data collection, and only the `storage` permission.

Install by loading the folder as an unpacked extension at `chrome://extensions`. Relies on Slack’s undocumented rail behavior and `data-qa` selectors, so it may break without warning. Provided as-is under the MIT License. Verified on macOS Chrome; Windows and Linux untested.
