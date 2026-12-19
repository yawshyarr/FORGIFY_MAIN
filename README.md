<div align="center">

<!-- Animated Hero Banner -->
<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:090d16,50:0f2937,100:0a3d3b&height=210&section=header&text=FORGIFY&fontSize=72&fontColor=e2fdf9&fontAlignY=38&animation=fadeIn&desc=Multi-Layer%20AI%20Digital%20Document%20Forensics%20Platform&descAlignY=62&descSize=20&descColor=5eead4" alt="Forgify Banner" />

<!-- Animated Typing Subtitle -->
<a href="https://github.com/yawshyarr/FORGIFY_MAIN">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&duration=2800&pause=900&color=2DD4BF&center=true&vCenter=true&width=760&height=45&lines=11+Live+Forensic+Detector+Layers;Pixel+ELA+%7C+SIFT+Copy-Move+%7C+FFT+AIGC+%7C+SRM+Residuals;OCR+Layout+%26+Arithmetic+Semantic+Reconciliation;Random+Forest+%2B+ResNet-18+Transfer-Learned+Inference;Next.js+16+%2B+FastAPI+%2B+OpenCV+%2B+PostgreSQL" alt="Typing SVG" />
</a>

<br/>

<!-- Status & Repo Badges -->
<p>
  <img src="https://img.shields.io/github/stars/yawshyarr/FORGIFY_MAIN?style=for-the-badge&color=0d9488&labelColor=0f172a" alt="Stars" />
  <img src="https://img.shields.io/github/forks/yawshyarr/FORGIFY_MAIN?style=for-the-badge&color=0284c7&labelColor=0f172a" alt="Forks" />
  <img src="https://img.shields.io/github/last-commit/yawshyarr/FORGIFY_MAIN?style=for-the-badge&color=6366f1&labelColor=0f172a" alt="Last Commit" />
  <img src="https://img.shields.io/github/repo-size/yawshyarr/FORGIFY_MAIN?style=for-the-badge&color=f59e0b&labelColor=0f172a" alt="Repo Size" />
  <img src="https://img.shields.io/badge/Engine-v2.5.0-10b981?style=for-the-badge&labelColor=0f172a" alt="Engine v2.5.0" />
</p>

<!-- Tech Stack Badges -->
<p>
  <img src="https://img.shields.io/badge/Next.js-16.2-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Three.js-R3F-black?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/OpenCV-4.11-5c3ee8?style=flat-square&logo=opencv&logoColor=white" alt="OpenCV" />
  <img src="https://img.shields.io/badge/PyTorch-ResNet--18-ee4c2c?style=flat-square&logo=pytorch&logoColor=white" alt="PyTorch" />
  <img src="https://img.shields.io/badge/scikit--learn-RF-f7931e?style=flat-square&logo=scikitlearn&logoColor=white" alt="scikit-learn" />
  <img src="https://img.shields.io/badge/PostgreSQL-Drizzle_ORM-4169e1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Tesseract-OCR-22c55e?style=flat-square" alt="Tesseract OCR" />
</p>

<p>
  <a href="#-architecture">Architecture</a> •
  <a href="#-detector-layers">Detector Layers</a> •
  <a href="#-ai-setup--run-prompt">AI Run Prompt</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-api-reference">API Reference</a> •
  <a href="#-synthetic-fixtures">Demo Exhibits</a> •
  <a href="#-forensic-honesty">Honesty Notes</a>
</p>

</div>

---

<!-- Animated Gradient Pulse Line -->
<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## ⚡ Overview

**Forgify** is an end-to-end **AI Digital Forensics Platform** for inspecting identity cards, invoices, marksheets, certificates, and scanned documents for signs of tampering, splicing, re-compression, metadata manipulation, OCR anomalies, and generative-AI synthesis.

It pairs a cinematic **Next.js 16 + Three.js + Framer Motion + GSAP** investigation workbench with a **Python FastAPI** forensic worker running **11 live detection layers** powered by NumPy, OpenCV, Tesseract OCR, scikit-learn, and PyTorch ResNet-18.

| Metric | Value |
| :--- | :--- |
| **Live Forensic Layers** | `11` independent detectors fused via weighted opinion pool + logistic calibration |
| **Inspection Modalities** | Single-document analysis & reference-assisted pair comparison |
| **OCR Pipeline** | Shared single-pass Tesseract (`--psm 6`) feeding `layout`, `semantic`, and report blocks |
| **Persistence** | PostgreSQL + Drizzle ORM (`analyses`, `findings`, `regions`, `access_requests`) |
| **Visual Experience** | Interactive 3D landing showcase, layer exploder, heatmap/region overlay canvas, verdict dashboard |

---

## ✨ Key Capabilities

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🔬 Signal & Manipulation Forensics</h3>
      <ul>
        <li><strong>Error-Level Analysis (ELA)</strong> at <code>q=90</code> with Laplacian noise variance & flat-area residuals</li>
        <li><strong>SIFT + RANSAC Copy-Move</strong> keypoint matching with affine transform validation</li>
        <li><strong>2-D FFT Spectral Analysis</strong> for checkerboard / upsampler AIGC fingerprints</li>
        <li><strong>Multi-Scale SRM Residual Bank</strong> with expected-structure suppression & hotspot clustering</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🧾 Container, Layout & Semantic Integrity</h3>
      <ul>
        <li><strong>JPEG DQT Quality Recovery</strong> (IJG Annex-K scaling & re-encode chain bands)</li>
        <li><strong>EXIF / XMP / PDF Metadata</strong> self-consistency & timeline audits</li>
        <li><strong>Typography & Baseline Geometry</strong> drift detection from word-level OCR boxes</li>
        <li><strong>Arithmetic Reconciliation</strong> verifying invoice totals & marksheet sums internally</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🤖 Hybrid ML & Deep Learning</h3>
      <ul>
        <li><strong>Random Forest Classifiers</strong> (binary genuine/forged & 3-class forgery type)</li>
        <li><strong>ResNet-18 Transfer Learning</strong> with document-domain guarded inference</li>
        <li><strong>QR / Barcode Verification</strong> decoding & cross-checking reference payloads</li>
        <li><strong>Cryptographic & Perceptual Hashes</strong> (MD5, SHA-1, SHA-256, 64-bit aHash, byte entropy)</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🖥️ Investigation Workbench</h3>
      <ul>
        <li>Drag-and-drop intake with optional reference document pairing</li>
        <li>Interactive bounding-box region overlay canvas with finding severity filtering</li>
        <li>Case history browser persisted in PostgreSQL via Drizzle ORM</li>
        <li>Fail-closed Next.js bridge validating every report envelope before rendering</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Client["🖥️ Next.js 16 Frontend (:3000)"]
        UI["Landing · /analyze · /cases"]
        V3D["Three.js · GSAP · Framer Motion"]
        Canvas["Region Overlay & Verdict UI"]
    end

    subgraph Bridge["🔌 Next.js API Layer"]
        Analyze["POST /api/analyze"]
        Cases["GET /api/analyses"]
        Layers["GET /api/layers"]
        Health["GET /api/health"]
    end

    subgraph Worker["⚡ Python FastAPI Worker (:8000)"]
        OCR["Single-Pass Tesseract OCR"]
        Det["11 Live Forensic Detectors"]
        Fusion["Opinion Pool + Calibration"]
        Ref["Reference Pair Comparator"]
    end

    subgraph DB["🗄️ PostgreSQL"]
        Tables["analyses · findings\nregions · access_requests"]
    end

    UI --> Analyze
    UI --> Cases
    UI --> Layers
    Analyze -->|multipart file + optional reference| Worker
    OCR --> Det
    Det --> Fusion
    Ref --> Fusion
    Fusion -->|AnalysisReport JSON| Bridge
    Bridge --> Tables
    Bridge --> Canvas
```

---

## 🛡️ Detector Layers

All **11 registered layers** run live in the FastAPI worker (`python/app/main.py`) and return standardized `LayerResult` envelopes fused into a calibrated risk verdict:

| # | Layer ID | Name | Category | Weight | Runtime & Core Techniques |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | `pixel` | **Pixel-Level Integrity** | `signal` | `0.17` | `cv2.ELA` (`q=90`), Laplacian noise variance map, flat-area residual |
| 2 | `aigc` | **Generative-AI Content Detection** | `intelligence` | `0.14` | `numpy` 2-D FFT power spectrum, checkerboard periodicity, HF rolloff |
| 3 | `copy-move` | **Copy-Move & Splice Detection** | `manipulation` | `0.13` | `cv2.SIFT` + BFMatcher ratio test + `estimateAffine2D` RANSAC |
| 4 | `metadata` | **Metadata Forensics** | `container` | `0.12` | `PIL` / `pypdf` EXIF, XMP, timeline & producer consistency |
| 5 | `deep-tamper-srm` | **Multi-scale Residual Localization** | `manipulation` | `0.12` | Fixed SRM residual bank, structure suppression, stable hotspot mapping |
| 6 | `compression` | **Compression History** | `signal` | `0.10` | Luminance DQT recovery, IJG Annex-K quality estimate (`q < 72` band) |
| 7 | `semantic` | **Semantic Consistency** | `intelligence` | `0.08` | Tesseract OCR arithmetic checks (invoices & marksheets) |
| 8 | `layout` | **Layout & Geometry** | `content` | `0.07` | Font-size deviation, baseline drift, column-edge & low-conf clusters |
| 9 | `qr-barcode` | **QR / Barcode Verification** | `content` | `0.05` | OpenCV `QRCodeDetector` / `BarcodeDetector` payload checks |
| 10 | `resnet-detector` | **ResNet Deep-Learning Detector** | `intelligence` | `0.04` | PyTorch ResNet-18 transfer-learned, domain-guarded inference |
| 11 | `ml-classifier` | **Trained ML Classification** | `intelligence` | `0.03` | `scikit-learn` RandomForest (binary genuine/forged + 3-class type) |

> **Note:** Missing metadata or unavailable OCR always remains **neutral**, never automatically flagged as suspicious.

---

## 📊 Repository Live Metrics

<div align="center">

<img height="150" src="https://github-readme-stats.vercel.app/api/pin/?username=yawshyarr&repo=FORGIFY_MAIN&theme=tokyonight&hide_border=true&bg_color=0d1117&title_color=2dd4bf&icon_color=2dd4bf" alt="Pinned Repo Card" />
<img height="150" src="https://github-readme-stats.vercel.app/api/top-langs/?username=yawshyarr&layout=compact&theme=tokyonight&hide_border=true&bg_color=0d1117&title_color=2dd4bf" alt="Top Languages" />

</div>

<div align="center">
  <img src="https://img.shields.io/github/languages/count/yawshyarr/FORGIFY_MAIN?style=flat-square&color=2dd4bf&labelColor=0f172a" alt="Language Count" />
  <img src="https://img.shields.io/github/commit-activity/m/yawshyarr/FORGIFY_MAIN?style=flat-square&color=38bdf8&labelColor=0f172a" alt="Commit Activity" />
  <img src="https://img.shields.io/github/issues/yawshyarr/FORGIFY_MAIN?style=flat-square&color=f43f5e&labelColor=0f172a" alt="Open Issues" />
</div>

---

## 🤖 AI Setup & Run Prompt

> **Clone-to-run in one prompt!** Because this repository intentionally excludes generated/local files via `.gitignore` (`node_modules/`, `.next/`, `tsconfig.tsbuildinfo`, `python/.venv/`, `__pycache__/`, `.pytest_cache/`, `.env`, and the optional PyTorch checkpoint `python/app/forensics/models/resnet18_forensic.pt`), you can copy-paste the prompt below into any AI coding assistant (Antigravity, Cursor, Copilot, Claude Code, Codex, etc.) after cloning to automatically rebuild everything and launch both servers cleanly:

```text
Set up and run this Forgify AI Digital Forensics Platform completely without errors, then give me both the frontend and backend URLs and verify they work.

Context — these files/folders were excluded from GitHub on purpose and must be recreated/handled locally:
- .env (create from .env.example with a valid local DATABASE_URL and FORENSICS_ENGINE_URL=http://127.0.0.1:8000)
- node_modules/ (install with npm install using Node.js >= 20.9.0, ideally Node 22)
- .next/ and tsconfig.tsbuildinfo (auto-generated by Next.js / TypeScript)
- python/.venv/ (create with Python 3.12: python3.12 -m venv python/.venv && python/.venv/bin/pip install -r python/requirements.txt)
- __pycache__/ and .pytest_cache/ (auto-generated by Python/pytest)
- python/app/forensics/models/resnet18_forensic.pt (excluded via *.pt — optional; if missing or torch is not installed, the backend gracefully marks the resnet-detector layer as skipped and still runs cleanly without crashing)

Note: The scikit-learn models (binary_classifier.pkl, forgery_type_classifier.pkl) and synthetic test documents (documents/) are already included in the repo.

Steps to perform:
1. Check prerequisites: Node.js (>= 20.9.0), npm, Python 3.12, PostgreSQL, and Tesseract OCR binary (`tesseract`). If any system dependency is missing, install it or tell me the exact command.
2. Copy `.env.example` to `.env` if `.env` does not exist, and ensure `DATABASE_URL` matches the running local PostgreSQL instance and `FORENSICS_ENGINE_URL=http://127.0.0.1:8000`.
3. Ensure PostgreSQL is running, create database `app_db` if it doesn't exist, and push the Drizzle schema (`npx drizzle-kit push --force`) so tables `analyses`, `findings`, `regions`, and `access_requests` exist. (Update `DATABASE_URL` / `drizzle.config.json` if local Postgres credentials differ.)
4. Install Node dependencies from the repo root with `npm install`.
5. Create `python/.venv` using Python 3.12 and install backend dependencies with `python/.venv/bin/pip install -r python/requirements.txt`.
6. Start the FastAPI backend daemon from `python/` on `http://127.0.0.1:8000` using `.venv/bin/uvicorn app.main:app --host 127.0.0.1 --port 8000` (check `/health` and `/layers` return HTTP 200).
7. Start the Next.js frontend daemon from the repo root using `npm run dev` on `http://localhost:3000` (verify `scripts/check-forensics-engine.mjs` prints `FORENSICS ENGINE READY`).
8. Verify HTTP 200 on:
   - Backend: http://127.0.0.1:8000/health, http://127.0.0.1:8000/layers, http://127.0.0.1:8000/docs
   - Frontend: http://localhost:3000, http://localhost:3000/analyze, http://localhost:3000/cases, http://localhost:3000/api/health, http://localhost:3000/api/layers, http://localhost:3000/api/analyses
9. Run `npm run typecheck` to confirm zero TypeScript errors, and run a smoke analysis test via `POST http://127.0.0.1:8000/analyze` using `documents/invoice_clean.jpg` and `documents/invoice_tampered.jpg` to confirm real forensic output.
10. Fix any errors encountered, keep both servers running, and reply with the working frontend and backend links plus a summary of what passed.
```

---

## 🚀 Quick Start (Step-by-Step)

### What Was Excluded from GitHub (Auto-Recreated Locally)

| Excluded Item | Why Excluded | How to Recreate |
| :--- | :--- | :--- |
| `.env` | Local config / credentials | `cp .env.example .env` and set your Postgres URL |
| `node_modules/` | Large npm packages | `npm install` |
| `.next/`, `tsconfig.tsbuildinfo` | Build/typecheck caches | Auto-generated on `npm run dev` / `npm run typecheck` |
| `python/.venv/` | Local Python virtualenv | `python3.12 -m venv python/.venv && pip install -r python/requirements.txt` |
| `__pycache__/`, `.pytest_cache/` | Python caches | Auto-generated at runtime |
| `*.pt` (`resnet18_forensic.pt`) | Large PyTorch checkpoint | Optional — train via `python/training/` (worker stays healthy with `status='skipped'` if absent) |

### Prerequisites

- **Node.js** `>= 20.9.0` (`.nvmrc` pins `22`)
- **Python** `3.12` (recommended for prebuilt NumPy / OpenCV wheels)
- **PostgreSQL** running locally (default `127.0.0.1:5432`, database `app_db`)
- **Tesseract OCR** binary (`brew install tesseract` on macOS, `sudo apt install tesseract-ocr` on Ubuntu/Debian)

### Step 1 — Clone & Recreate `.env`

```bash
git clone https://github.com/yawshyarr/FORGIFY_MAIN.git
cd FORGIFY_MAIN
cp .env.example .env
```

Edit `.env` to match your local PostgreSQL credentials:

```env
DATABASE_URL=postgresql://postgres:password@127.0.0.1:5432/app_db
FORENSICS_ENGINE_URL=http://127.0.0.1:8000
```

> **Security:** `.env`, `.env.*`, `*.pem`, `*.key`, `python/.venv/`, `node_modules/`, `.next/`, and `*.pt`/`*.pth` weights are strictly excluded via `.gitignore`.

### Step 2 — Install Node.js Dependencies & Push Database Schema

```bash
# Install frontend packages (recreates node_modules/)
npm install

# Create the database (skip if app_db already exists)
createdb -h 127.0.0.1 -U postgres app_db

# Push Drizzle ORM tables (analyses, findings, regions, access_requests)
npx drizzle-kit push
```

> If your local PostgreSQL uses a different password/user, update both `.env` and `drizzle.config.json`.

### Step 3 — Create Python Virtualenv & Start the Backend (`:8000`)

```bash
cd python
python3.12 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Expected startup output:
- `Uvicorn running on http://127.0.0.1:8000`
- `FORENSICS ENGINE READY: http://127.0.0.1:8000/health`

*(Optional)* Verify backend tests:

```bash
cd python
.venv/bin/python -m pytest -q
```

### Step 4 — Start the Next.js Frontend (`:3000`)

Open a second terminal at the project root:

```bash
npm run dev
```

Expected startup output:
- `FORENSICS ENGINE READY: http://127.0.0.1:8000/health`
- `✓ Ready` on `http://localhost:3000`

### Step 5 — Verify Everything Works & Test with Sample Documents

| Service | URL | Expected |
| :--- | :--- | :--- |
| **Frontend App** | `http://localhost:3000` | Interactive landing page (`200 OK`) |
| **Analysis Workbench** | `http://localhost:3000/analyze` | Drag-and-drop analyzer (`200 OK`) |
| **Saved Cases** | `http://localhost:3000/cases` | Persisted case archive (`200 OK`) |
| **FastAPI Health** | `http://127.0.0.1:8000/health` | `{"ok": true, "modules": [...]}` |
| **Swagger API Docs** | `http://127.0.0.1:8000/docs` | Interactive OpenAPI UI (`200 OK`) |

**Quick end-to-end verification (successful result check):**
1. Open `http://localhost:3000/analyze`.
2. Upload `documents/invoice_clean.jpg` → Semantic Consistency reports **consistent** (`0.00`, no arithmetic finding).
3. Upload `documents/invoice_tampered.jpg` → Semantic Consistency flags **`SEM-ARITH`** (grand total mismatch: expected `13452`, observed `10452`, Δ `3000`).
4. Or run via curl:
   ```bash
   curl -s http://127.0.0.1:8000/health
   curl -s http://localhost:3000/api/health
   curl -s -F "file=@documents/invoice_tampered.jpg" http://127.0.0.1:8000/analyze | head -c 400
   ```
5. Open `http://localhost:3000/cases` to confirm completed analyses are persisted in PostgreSQL.

---

## 🔌 API Reference

<details>
<summary><strong>Click to expand FastAPI & Next.js endpoints</strong></summary>

### Python FastAPI Worker (`http://127.0.0.1:8000`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Liveness check + registered detector module IDs |
| `GET` | `/layers` | Full detector registry (weights, runtimes, execution mode, techniques) |
| `POST` | `/analyze` | Accepts multipart `file` (+ optional `reference`) and returns `AnalysisReport` JSON |

### Next.js API Routes (`http://localhost:3000`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Web app health check |
| `GET` | `/api/layers` | Layer metadata for frontend UI |
| `POST` | `/api/analyze` | Proxies evidence upload to the FastAPI worker & persists results |
| `GET` | `/api/analyses` | Lists persisted forensic case analyses |
| `POST` | `/api/requests` | Stores platform access requests |

</details>

---

## 📂 Project Structure

<details>
<summary><strong>Click to expand directory layout</strong></summary>

```text
FORGIFY_MAIN/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Interactive 3D landing showcase
│   │   ├── analyze/                  # Document upload & forensic workbench
│   │   ├── cases/                    # Saved cases & report archive
│   │   └── api/                      # Next.js API routes (analyze, analyses, layers, health)
│   ├── components/
│   │   ├── analyze/                  # Intake, EvidenceViewer, FindingsBreakdown, VerdictCard
│   │   ├── landing/                  # Hero3D, LayerExploder, DetectorGrid, TerminalDemo
│   │   ├── shared/                   # RegionCanvas bounding-box overlay
│   │   └── ui/                       # Motion, shader/noise, moving border & tile reveal UI
│   ├── db/                           # Drizzle ORM schema & PostgreSQL client
│   └── lib/forensics/                # Shared report types & bridge logic
├── python/
│   ├── app/
│   │   ├── main.py                   # FastAPI server (:8000)
│   │   └── forensics/
│   │       ├── container.py          # JPEG/PNG/PDF byte-structure inspection
│   │       ├── modules.py            # pixel, copy-move, aigc, qr-barcode, ml-classifier
│   │       ├── forgify.py            # compression, metadata, layout, semantic
│   │       ├── deep_tamper.py        # Multi-scale SRM residual localization
│   │       ├── resnet.py             # ResNet-18 deep-learning detector
│   │       ├── reference.py          # Paired document alignment & diff comparator
│   │       ├── identity.py           # Field-level identity consistency checks
│   │       ├── fusion.py             # Weighted opinion pool + logistic calibration
│   │       └── models/               # RandomForest .pkl classifiers (.pt weights gitignored)
│   ├── training/                     # ResNet training pipeline
│   ├── evaluation/                   # Evaluation & audit utilities
│   ├── tests/                        # Contract, identity & domain pytest suites
│   └── requirements.txt
├── documents/                        # Synthetic demo exhibits & dataset generators
├── public/                           # Layer SVG illustrations, sample textures & fonts
├── scripts/                          # Startup engine health check
├── drizzle.config.json
├── .env.example
└── package.json
```

</details>

---

## 🧪 Synthetic Fixtures

The `documents/` directory ships with **fictional, machine-generated synthetic demo exhibits** (`generate_samples.py`) for testing and demonstrations:

- `invoice_clean.jpg` / `invoice_tampered.jpg` — Grand total altered so `subtotal + tax` breaks reconciliation
- `marksheet_clean.jpg` / `marksheet_tampered.jpg` — Obtained marks altered, breaking internal sum
- `aadhaar_clean.jpg` / `aadhaar_tampered.jpg` — Placeholder DOB edit fixture (`9999 9999 4321`)
- `pan_clean.jpg` / `pan_tampered.jpg` — Placeholder PAN edit fixture (`SAMP9999X`)
- Additional layout fixtures: `bank_statement.jpg`, `utility_bill.jpg`, `rent_agreement.jpg`, `degree_certificate.jpg`, `medical_report.jpg`, `vehicle_rc.jpg`

> All names, IDs, and numbers in `documents/` and `public/docs/` are deliberately fictitious placeholders — **no real personal identity documents are included**.

---

## ⚖️ Forensic Honesty

- **Detector outputs are evidence, not absolute proof.** A low-risk or "consistent" verdict indicates internal consistency across implemented signals — never external certification from an issuing authority.
- **No silent fabrication.** Missing metadata or unreadable OCR stays **neutral** rather than artificially inflating risk scores.
- **PDF support.** PDFs currently contribute container and metadata evidence; pixel-level layers operate on decoded raster images (JPEG/PNG).
- **Model weights.** Large PyTorch checkpoints (`*.pt` / `*.pth`) are excluded from git via `.gitignore`; use `python/training/` to train or supply your own checkpoint locally.

---

<div align="center">

<!-- Animated Wave Footer -->
<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0a3d3b,50:0f2937,100:090d16&height=110&section=footer&text=Built%20with%20%E2%9A%A1%20by%20yawshyarr&fontSize=16&fontColor=99f6e4&fontAlignY=65&animation=twinkling" alt="Footer Wave" />

</div>
