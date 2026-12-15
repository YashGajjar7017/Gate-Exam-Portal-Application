# GATE 2027 Shareable ML Trainer & Local Practice Kit

This folder contains a **single self-contained file** ([gate_ml_studio.py](file:///home/yash-gajjar/Arduino/Gate_Papers_Application/shareable_gate_ml_kit/gate_ml_studio.py)) that you can share with anyone.

## What Someone Can Do With This Single File
1. **Launch Local Web UI + API Server:**
   ```bash
   python3 gate_ml_studio.py --serve --port 8080
   ```
   Open `http://127.0.0.1:8080` in any browser to:
   - Upload/paste or point to your own JSON/TXT dataset and train a multi-algorithm ensemble model.
   - Classify any question text with Noise Gate filtering.
   - Run local practice questions.

2. **Train Directly on Your Own Dataset (CLI):**
   ```bash
   python3 gate_ml_studio.py --train sample_dataset.json --out my_model.json
   ```
   You can also point `--train` at any `data/classified_by_field/` shard (like `CS.json` or `AG.json`) or a folder of `.txt`/`.json` files.

3. **Interactive CLI Practice & Classifier:**
   ```bash
   python3 gate_ml_studio.py --cli --dataset sample_dataset.json
   ```
   Type `quiz` to practice random clean questions or paste any question text to classify its topic.
