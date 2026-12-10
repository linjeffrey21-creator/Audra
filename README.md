# ClearRow

**In-browser classroom speech-intelligibility auditor, 5-model acoustic deep ensemble, OpenStreetMap address room modeler, and Sabine acoustic fix planner for hard-of-hearing and neurodivergent students.**

Runs **100% client-side in the browser** with **zero API keys**, **zero server backend**, and **zero audio uploads**—anyone can run it locally or deploy it as a static site in seconds.

---

## Quick Start (Local)

Serve the repo root with any static HTTP server:

```bash
python -m http.server 8096
```

Then open `http://localhost:8096/` in Chrome, Edge, or Firefox:
1. Click **Measure My Room (2.2s Sweep)** to play a Farina (2000) Exponential Sine Sweep and deconvolve your room's exact impulse response via Radix-2 FFT, **or** use the **1-clap test** (protected by a physics-based transient validator that rejects speech, burps, and thumps), **or** click **Enter Address or Room Size** in the left sidebar to look up any school/home address via OpenStreetMap.
2. Inspect your **ANSI/ASA S12.60** verdict, **ISO 3382-1 Schroeder Energy Decay Curve**, 3-band octave decay (`250 Hz`, `1 kHz`, `4 kHz`), **IEC 60268-16 STI**, **5-Model Deep Ensemble** probabilities with epistemic uncertainty, and **Top Acoustic Drivers (Live Attribution)** in **1 Live Room Audit**.
3. Open **2 Room Fixes & Products** to simulate real NRC-rated acoustic treatments (wool rug, blackout curtains, bookshelf diffuser, felt panels, ceiling clouds) using Sabine physics (`RT60 = 0.161 * V / A`).
4. Open **3 ML Model & Research** to inspect the 4-model held-out benchmark, 4x4 confusion matrix, uncertainty separation metrics, representative `Inputs -> AI Outputs` test cases, and documented failure modes.
5. Open **4 Facilities Report** to copy or print a formal ANSI/ASA S12.60 remediation memorandum.

---

## Deploy Anywhere (Zero Config, Zero Secrets)

Because ClearRow is pure HTML/CSS/ES-Module JS with pre-exported JSON ensemble weights (`model/weights.json`), **no environment variables or API keys are required**:

- **Vercel:** Import this repository into Vercel with Framework Preset `Other` and root directory `.` (`vercel.json` is already included).
- **Netlify / Cloudflare Pages / GitHub Pages:** Publish the repository root directly—no build step needed.

---

## Reproducible ML Training & Evaluation

Reproduce the exact deployed ensemble weights (`model/weights.json`) and benchmark report (`model/eval_results.json`) from scratch (`seed=42`):

```bash
pip install -r model/requirements.txt
python model/train_acoustics.py
```

**Held-Out Test Results (1,600 train / 400 held-out noisy rooms, `seed=42`, 4 classes):**

| Model | Accuracy | Macro-F1 | ECE (Calibration ↓) | Correct |
| :--- | :---: | :---: | :---: | :---: |
| ANSI `RT60` Threshold Baseline | 85.0% | 0.847 | — | 340 / 400 |
| Multinomial Softmax (Linear, 8 feat) | 92.3% | 0.922 | 0.1424 | 369 / 400 |
| Single MLP v1 (`8 -> 16 ReLU -> 4`) | 92.8% | 0.927 | 0.0588 | 371 / 400 |
| **ClearRow 5-Model Deep Ensemble (`5x 12 -> 32 -> 16 -> 4`, Deployed)** | **97.3%** | **0.973** | **0.0143** | **389 / 400** |

- **Epistemic Uncertainty Guardrail:** Mean ensemble disagreement is **11.9× higher** on errors (`std = 0.1033`) than on correct predictions (`std = 0.0087`), automatically flagging borderline rooms for a 2.2s Farina sweep re-test.
- **Brier Score:** `0.0399`.

---

## Peer-Reviewed Acoustic Standards

- **ANSI/ASA S12.60-2010:** Acoustical Performance Criteria, Design Requirements, and Guidelines for Schools (max `0.60 s` unoccupied `RT60` for core learning spaces <= 283 m³).
- **Farina (2000), AES:** Simultaneous measurement of impulse response and distortion with an Exponential Sine Sweep (ESS) and inverse-filter FFT deconvolution.
- **ISO 3382-1 & Lundeby et al. (1995):** Schroeder backward integration with automatic noise-floor knee-point truncation.
- **IEC 60268-16 / Houtgast & Steeneken (1985):** Modulation Transfer Function (MTF) Speech Transmission Index (`STI`) across 14 speech modulation frequencies.
- **Bradley (1986), JASA:** Predictors of speech intelligibility in rooms (`C50` early-to-late ratio and `4 kHz` consonant decay).
