import os
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from fastapi import HTTPException
from fastapi.responses import FileResponse
import urllib.parse

# 1. ローカルの .env の中身を「勝手に環境変数化」する
load_dotenv()

app = FastAPI()

# フロントエンド（React）から通信できるようにするCORS設定
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # ローカル開発のためすべて許可
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. 環境変数から動画フォルダのベースパスを取得
VIDEO_DIR_STR = os.getenv("VIDEO_DIR")
if not VIDEO_DIR_STR:
    raise ValueError(".envファイルに VIDEO_DIR が設定されていません！")

# Pythonが使いやすいようにPathオブジェクトに変換
VIDEO_DIR = Path(VIDEO_DIR_STR)

@app.get("/api/v1/videos")
async def get_videos():
    """
    VIDEO_DIR配下のフォルダを無限に掘り進み、
    動画ファイルを階層構造のリストにして返すAPI
    """
    if not VIDEO_DIR.exists():
        return {"status": "error", "message": f"フォルダが見つかりません: {VIDEO_DIR}"}

    # 対象にする動画の拡張子（必要に応じて増やせます）
    video_extensions = {".mp4", ".mkv", ".mov", ".avi", ".webm"}
    result = []

    # 3. Pythonの標準機能でフォルダの奥深く（全階層）を自動探索
    for root, dirs, files in os.walk(VIDEO_DIR):
        current_path = Path(root)
        
        # ベースの動画ディレクトリ（VIDEO_DIR）からの「相対パス」を計算
        try:
            relative_folder = current_path.relative_to(VIDEO_DIR)
            folder_name = str(relative_folder) if str(relative_folder) != "." else "ルート直下"
        except ValueError:
            continue

        # そのフォルダ内にある動画ファイルだけを抽出
        video_files = [f for f in files if Path(f).suffix.lower() in video_extensions]

        # 動画ファイルが存在するフォルダだけをデータに含める
        if video_files:
            result.append({
                "folder": folder_name,
                "files": sorted(video_files)
            })

    # フォルダ名（A〜Z、あいうえお順）で綺麗にソートして返す
    return sorted(result, key=lambda x: x["folder"])


@app.get("/api/v1/videos/play")
async def play_video(path: str):
    """
    指定された相対パスの動画ファイルをストリーミング配信するAPI
    Reactからは /api/v1/videos/play?path=映画/洋画/action.mp4 のように呼び出す
    """
    
    # URLエンコード（日本語の文字化け対策）されたパスを元に戻す
    decoded_path = urllib.parse.unquote(path)
    
    # ベースのVIDEO_DIRと、送られてきた相対パスを安全に結合
    file_path = (VIDEO_DIR / decoded_path).resolve()

    # 指定されたファイルが、VIDEO_DIRの配下に本当にあるか確認
    # (親ディレクトリに遡るトラバーサル攻撃 `../` を防ぐため)
    if not str(file_path).startswith(str(VIDEO_DIR.resolve())):
        raise HTTPException(status_code=403, detail="アクセスが禁止されているエリアです")

    # ファイルの実在チェック
    if not file_path.exists() or not file_path.is_file():
        raise HTTPException(status_code=404, detail="動画ファイルが見つかりません")

    #  FastAPIの FileResponse が、自動で「つまみ食い通信（ストリーミング）」化してブラウザに流す
    return FileResponse(file_path)
    