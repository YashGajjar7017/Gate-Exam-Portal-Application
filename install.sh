#!/usr/bin/env bash
# ==============================================================================
# GATE 2027 Exam Center & ML Studio — One-Click Download, Init & Start Installer
# Usage:
#   ./install.sh              (install deps, build UI, start web + API server)
#   ./install.sh --electron   (install deps, build UI, launch Electron desktop)
#   ./install.sh --ml         (also re-run ML training pipeline before starting)
# ==============================================================================
set -euo pipefail

REPO_URL="https://github.com/YashGajjar7017/Gate-Exam-Portal-Application.git"
APP_DIR="Gate_Papers_Application"
MODE="web"
RUN_ML=0

for arg in "$@"; do
  case "$arg" in
    --electron) MODE="electron" ;;
    --ml) RUN_ML=1 ;;
    --help|-h)
      echo "Usage: ./install.sh [--electron] [--ml]"
      exit 0
      ;;
  esac
done

echo "============================================================"
echo "  GATE 2027 Exam Center & ML Studio — Installer"
echo "============================================================"

# 1. Download / Clone if not already inside the project directory
if [ ! -f "package.json" ] || [ ! -d "server" ]; then
  if [ -d "$APP_DIR" ] && [ -f "$APP_DIR/package.json" ]; then
    echo "[1/5] Entering existing directory: $APP_DIR"
    cd "$APP_DIR"
  else
    echo "[1/5] Downloading repository from GitHub..."
    if command -v git >/dev/null 2>&1; then
      git clone --depth 1 "$REPO_URL" "$APP_DIR"
      cd "$APP_DIR"
    else
      echo "Error: git is required to download the repository."
      exit 1
    fi
  fi
else
  echo "[1/5] Project root detected: $(pwd)"
fi

# 2. Verify Node.js & Python 3
echo "[2/5] Checking Node.js and Python 3..."
if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js (>=18) is not installed. Please install Node.js from https://nodejs.org/"
  exit 1
fi
echo "  Node: $(node -v) | npm: $(npm -v)"

if command -v python3 >/dev/null 2>&1; then
  echo "  Python: $(python3 --version)"
else
  echo "  Warning: python3 not found; ML retraining scripts will be skipped."
fi

# 3. Install Node & Python dependencies
echo "[3/5] Installing Node.js dependencies..."
npm install

if command -v python3 >/dev/null 2>&1; then
  python3 -c "import numpy, scipy, PIL" >/dev/null 2>&1 || {
    echo "  Installing Python ML/OCR helper packages (numpy, scipy, pillow)..."
    python3 -m pip install --user --quiet numpy scipy pillow || true
  }
fi

# 4. Initialize environment & build production frontend
echo "[4/5] Initializing environment and building frontend..."
if [ ! -f ".env" ] && [ -f ".env.example" ]; then
  cp .env.example .env
fi
npm run build

if [ "$RUN_ML" -eq 1 ] && command -v python3 >/dev/null 2>&1; then
  echo "  Running ML parsing & training pipeline..."
  python3 ml_engine/parse_questions.py
  python3 ml_engine/train_model.py
fi

# 5. Start the application
echo "[5/5] Starting GATE 2027 Exam Center ($MODE mode)..."
if [ "$MODE" = "electron" ]; then
  exec npm run start:electron
else
  exec npm run dev
fi
