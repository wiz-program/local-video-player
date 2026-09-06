# Local Video Player

ローカル PC 上の動画フォルダをブラウザから閲覧・再生する Web アプリです。

## 背景

MacBook 標準の QuickTime Player や Finder からの再生では、次のような不便さを感じていました。

- **フォルダが深いと探しにくい** — 階層の奥にある動画を毎回 Finder で辿るのが面倒
- **ライブラリ感がない** — 散らばった動画フォルダを一覧で眺められない
- **フォーマットに弱い** — `.mkv` や `.avi` など、QuickTime がそのまま開けないファイルがある
- **ブラウザの操作感が使えない** — シークや拡張機能（再生速度変更など）を活かしにくい

「指定したフォルダ配下の動画を、ブラウザ上のライブラリ UI からサッと選んで再生したい」—— そのための個人用ローカルサーバーです。  
FastAPI が動画フォルダをスキャンし、React が YouTube に近いレイアウトで階層付きライブラリとストリーミングプレイヤーを提供します。

## 機能

- 指定フォルダ配下の動画を再帰的にスキャン
- **YouTube 風の再生画面** — プレイヤーの下にメディアライブラリが続き、一覧へ戻らず次の動画を選べる
- フォルダ階層をアコーディオン形式で表示
- 再生中の動画をライブラリ上でハイライトし、親フォルダを自動で開く
- ブラウザ上での動画ストリーミング再生（シーク対応）
- 日本語ファイル名・パスに対応
- パストラバーサル攻撃（`../` など）の防止

## 画面レイアウト

フロントエンドは YouTube のホーム／視聴ページに近い構成です。

| 画面 | ルート | 内容 |
|------|--------|------|
| ホーム | `/` | メディアライブラリ（フォルダ階層のアコーディオン） |
| 再生 | `/watch/:encodedPath` | 上部にプレイヤー、その下に同じメディアライブラリ |

再生画面では、YouTube の関連動画／再生リストのようにライブラリがプレイヤー直下に残ります。再生中のファイルは `NOW` として強調され、その親フォルダは自動展開されます。ヘッダーのタイトルからホームに戻れます。

## 対応フォーマット

`.mp4` / `.mkv` / `.mov` / `.avi` / `.webm`

## 技術スタック

| レイヤー | 技術 |
|---------|------|
| バックエンド | Python 3.12+, FastAPI, uv |
| フロントエンド | React 19, TypeScript, Vite, Tailwind CSS |
| 通信 | REST API（開発時は Vite プロキシ経由） |

## 前提条件

- [Python 3.12+](https://www.python.org/)
- [uv](https://docs.astral.sh/uv/)（Python パッケージ管理）
- [Node.js 18+](https://nodejs.org/)（フロントエンド用）

## セットアップ

### 1. リポジトリのクローン

```bash
git clone https://github.com/wiz-program/local-video-player.git
cd local-video-player
```

### 2. 環境変数の設定

リポジトリには `backend/.env.example` が同梱されています。  
`.example` を除いた `.env` としてコピーし、自分の環境に合わせて値を書き換えてください。

```bash
cd backend
cp .env.example .env
```

`.env` を開き、`VIDEO_DIR` に再生したい動画フォルダの**絶対パス**を指定します。

```bash
# backend/.env
VIDEO_DIR=/path/to/your/videos
```

> **例（macOS）:** `VIDEO_DIR=/Users/yourname/Movies`

> `.env` は git 管理外です。`.env.example` はテンプレートとしてリポジトリに含まれています。

### 3. バックエンドの起動

```bash
cd backend
uv sync
uv run fastapi dev main.py
```

API ドキュメント: http://localhost:8000/docs

### 4. フロントエンドの起動

別ターミナルで:

```bash
cd frontend
npm install
npm run dev
```

ブラウザで http://localhost:5173 を開きます。

## プロジェクト構成

```
local-video-player/
├── backend/
│   ├── main.py          # FastAPI アプリ（動画一覧・ストリーミング API）
│   ├── pyproject.toml
│   ├── .env.example     # 環境変数のテンプレート（cp で .env にコピーして使用）
│   └── .env             # 実際の設定ファイル（git 管理外）
├── frontend/
│   ├── src/
│   │   ├── components/  # Layout, MediaLibrary, FolderAccordion, VideoPlayer
│   │   ├── pages/       # HomePage, PlayerPage
│   │   └── utils/       # フォルダツリー・パス処理
│   ├── vite.config.ts   # /api → localhost:8000 へのプロキシ設定
│   └── package.json
└── README.md
```

## API

| メソッド | エンドポイント | 説明 |
|---------|---------------|------|
| `GET` | `/api/v1/videos` | 動画フォルダ一覧（階層構造）を取得 |
| `GET` | `/api/v1/videos/play?path=<相対パス>` | 動画ファイルをストリーミング配信 |

### レスポンス例（`/api/v1/videos`）

```json
[
  {
    "folder": "映画/洋画",
    "files": ["action.mp4", "drama.mkv"]
  },
  {
    "folder": "ルート直下",
    "files": ["sample.mp4"]
  }
]
```

## 開発コマンド

### バックエンド

```bash
cd backend
uv run fastapi dev main.py
```

### フロントエンド

```bash
cd frontend
npm run dev      # 開発サーバー起動
npm run build    # 本番ビルド
npm run lint     # ESLint
npm run preview  # ビルド成果物のプレビュー
```

## 注意事項

- このアプリは**ローカル開発・個人利用**を想定しています。CORS は開発用に全オリジンを許可しています。
- `VIDEO_DIR` に指定したフォルダ配下のファイルのみアクセス可能です。
- 本番環境で公開する場合は、認証・HTTPS・CORS 制限などのセキュリティ対策を追加してください。

## ライセンス

未設定（必要に応じて追加してください）
