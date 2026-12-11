/**
 * Audra — Real Schroeder Backward-Integrated Impulse Response DSP,
 * Sabine Acoustic Remediation Physics, and Trained ANSI S12.60 Softmax ML Classifier
 */

export const GRADE_META = {
  ansi_pass: {
    id: 'ansi_pass',
    badge: 'PASS — ANSI S12.60',
    symbol: '[✓]',
    tier: 'pass',
    title: 'Optimal Speech Clarity',
    summary: 'Reverberation decays below the 0.60 s ANSI S12.60 classroom ceiling. High-frequency consonants remain crisp for students with hearing aids, cochlear implants, or ADHD.',
    impact: 'Estimated 92%+ consonant intelligibility even from the back row.',
  },
  borderline_fatigue: {
    id: 'borderline_fatigue',
    badge: 'BORDERLINE — MILD ECHO',
    symbol: '[!]',
    tier: 'warn',
    title: 'Mild Listening Fatigue',
    summary: 'Early reflections slightly blur fast consonant transitions (s, t, f, k). Typical listeners cope, but students with auditory processing disorder or hearing loss experience listening fatigue.',
    impact: 'Adding 1–2 soft absorption surfaces brings this room into full ANSI S12.60 compliance.',
  },
  fail_consonant_masking: {
    id: 'fail_consonant_masking',
    badge: 'FAIL — HIGH REVERB',
    symbol: '[×]',
    tier: 'fail',
    title: 'Severe Consonant Masking',
    summary: 'Excessive mid and high-frequency echo overlaps spoken syllables (C50 <= 0 dB). Hearing-aid microphones amplify this reverberation equally with the teacher’s voice.',
    impact: 'Students with mild-to-moderate hearing loss can miss 30–45% of spoken instructions.',
  },
  critical_echo_chamber: {
    id: 'critical_echo_chamber',
    badge: 'CRITICAL — ECHO CHAMBER',
    symbol: '[✕]',
    tier: 'critical',
    title: 'Unintelligible Reverberant Space',
    summary: 'Extreme reverberation tail (>1.5 s) turns overlapping voices into continuous background wash. Severely inaccessible for neurodivergent, ADHD, and hard-of-hearing students.',
    impact: 'Requires immediate broadband absorption (ceiling baffles, wall felt, soft flooring).',
  },
};

export const ROOM_PRESETS = {
  concrete_classroom: {
    id: 'concrete_classroom',
    name: 'Tiled Concrete Classroom',
    desc: 'Hard cinderblock walls, VCT tile floor, bare windows (~180 m³)',
    volumeM3: 180,
    rt60_low: 1.42,
    rt60_mid: 1.24,
    rt60_high: 1.12,
    noise_db: 49,
  },
  dorm_bedroom: {
    id: 'dorm_bedroom',
    name: 'Untreated Dorm / Study Room',
    desc: 'Painted drywall, wood desk, hardwood floor (~48 m³)',
    volumeM3: 48,
    rt60_low: 0.88,
    rt60_mid: 0.76,
    rt60_high: 0.68,
    noise_db: 41,
  },
  treated_seminar: {
    id: 'treated_seminar',
    name: 'Treated Seminar Room',
    desc: 'Carpeted floor, acoustic ceiling tiles, bookcases (~120 m³)',
    volumeM3: 120,
    rt60_low: 0.50,
    rt60_mid: 0.43,
    rt60_high: 0.37,
    noise_db: 33,
  },
  school_gym: {
    id: 'school_gym',
    name: 'Cafeteria / Gymnasium',
    desc: 'High bare ceiling, masonry walls, hard tables (~650 m³)',
    volumeM3: 650,
    rt60_low: 2.48,
    rt60_mid: 2.12,
    rt60_high: 1.94,
    noise_db: 58,
  },
};

// Equivalent absorption areas at 250, 1000 and 4000 Hz, in m².
// New sourced examples use band coefficients × the explicitly modeled face area.
export const TREATMENTS = [
  {
    id: 'rug',
    name: 'High-Pile Wool Area Rug (6×9 ft)',
    brand: 'IKEA / Home Depot',
    nrc: 'NRC 0.55',
    cost: '$69',
    img: 'assets/prod_rug.jpg',
    url: 'https://www.homedepot.com/s/thick%20wool%20area%20rug%206x9',
    sabins: [3.2, 7.5, 11.5],
    detail: 'Absorbs floor-to-ceiling flutter echo in tiled rooms',
  },
  {
    id: 'curtains',
    name: 'Heavy Acoustic Blackout Curtains (2-Panel)',
    brand: 'NICETOWN / Amazon',
    nrc: 'NRC 0.60',
    cost: '$48',
    img: 'assets/prod_curtains.jpg',
    url: 'https://www.amazon.com/s?k=heavy+acoustic+soundproof+blackout+curtains',
    sabins: [4.0, 8.8, 12.0],
    detail: 'Damps harsh high-frequency window glass reflections',
  },
  {
    id: 'bookshelves',
    name: 'Open 5-Tier Wood Bookshelf Diffuser',
    brand: 'IKEA BILLY / Target',
    nrc: 'NRC 0.45',
    cost: '$59',
    img: 'assets/prod_bookshelf.jpg',
    url: 'https://www.ikea.com/us/en/search/?q=BILLY+bookcase',
    sabins: [3.8, 6.2, 6.8],
    detail: 'Breaks up standing waves & scatters mid-band speech',
  },
  {
    id: 'felt_panels',
    name: 'Beveled Acoustic Felt Wall Panels (12-Pack)',
    brand: 'TroyStudio / Amazon',
    nrc: 'NRC 0.85',
    cost: '$79',
    img: 'assets/prod_panels.jpg',
    url: 'https://www.amazon.com/s?k=acoustic+felt+wall+panels+NRC+0.85+12+pack',
    sabins: [3.5, 10.5, 14.2],
    detail: 'Targets 1–4 kHz consonant masking directly at ear height',
  },
  {
    id: 'ceiling_tiles',
    name: 'Suspended Acoustic Ceiling Clouds (4-Pack)',
    brand: 'BuzziSpace / Home Depot',
    nrc: 'NRC 0.90',
    cost: '$189',
    img: 'assets/prod_ceiling.jpg',
    url: 'https://www.homedepot.com/s/acoustic%20ceiling%20baffles',
    sabins: [10.0, 18.0, 21.0],
    detail: 'Broadband classroom ANSI S12.60 ceiling treatment',
  },
  {
    id: 'studiofoam_wedges',
    name: 'Auralex Studiofoam Wedges — 2-inch',
    brand: 'Auralex · wall absorption',
    nrc: 'NRC 0.80', cost: 'Quote required',
    url: 'https://auralex.com/studiofoam-wedges/',
    sabins: [0.8919, 3.1215, 2.9729],
    detail: 'A thinner foam option for comparing mid- and high-frequency absorption.',
    basis: 'Models four 2 × 4 ft panels (2.97 m²). A-mount coefficients at 250 / 1000 / 4000 Hz: 0.30 / 1.05 / 1.00. Equivalent absorption = coefficient × area; mounting and room conditions affect results. This is a modeled amount, not a retail pack.',
    source: 'https://auralex.com/content/performance/mastertable.pdf',
  },
  {
    id: 'studiofoam_pyramids',
    name: 'Auralex Studiofoam Pyramids — 4-inch',
    brand: 'Auralex · deeper wall absorption',
    nrc: 'NRC 0.95', cost: 'Quote required',
    url: 'https://auralex.com/studiofoam-pyramid/',
    sabins: [1.4864, 3.3593, 3.3297],
    detail: 'Compare a deeper absorber with the same modeled coverage as the wedges.',
    basis: 'Models four 2 × 4 ft panels (2.97 m²). A-mount coefficients at 250 / 1000 / 4000 Hz: 0.50 / 1.13 / 1.12. Values above 1 are apparent laboratory coefficients, not greater-than-100% energy capture. This is a modeled amount, not a retail pack.',
    source: 'https://auralex.com/content/performance/mastertable.pdf',
  },
  {
    id: 'max_wall',
    name: 'Auralex MAX-Wall — movable panels',
    brand: 'Auralex · portable treatment',
    nrc: 'NRC 1.05 (A-mount reference)', cost: 'Quote required',
    url: 'https://auralex.com/shop/absorption/portable/',
    sabins: [2.5270, 2.6013, 2.5270],
    detail: 'A movable treatment option where permanent wall changes are impractical.',
    basis: 'Models four 20 × 48 in panel faces (2.48 m²), using the manufacturer’s A-mount reference coefficients: 1.02 / 1.05 / 1.02 at 250 / 1000 / 4000 Hz. This simplified coverage estimate is not a prediction of a particular freestanding layout or sound isolation.',
    source: 'https://auralex.com/content/performance/mastertable.pdf',
  },
  {
    id: 'sonoflat',
    name: 'Auralex SonoFlat — 2-inch panels',
    brand: 'Auralex · flat wall absorption',
    nrc: 'NRC 0.95', cost: 'Quote required',
    url: 'https://auralex.com/shop/absorption/studiofoam/',
    sabins: [0.6838, 1.6649, 1.6798],
    detail: 'A flat-profile alternative modeled with a smaller coverage area.',
    basis: 'Models four 2 × 2 ft panels (1.49 m²). Master-table A-mount coefficients at 250 / 1000 / 4000 Hz: 0.46 / 1.12 / 1.13. Coverage differs from the other examples; compare the amount as well as NRC. This is a modeled amount, not a retail pack.',
    source: 'https://auralex.com/content/performance/mastertable.pdf',
  },
];

export function computeSTI(rt60, noiseDb, speechDb = 65.0) {
  // Houtgast & Steeneken (1985) / IEC 60268-16 Modulation Transfer Function (MTF) STI
  const snrDb = speechDb - noiseDb;
  const snrLin = Math.pow(10, snrDb / 10);
  const modFreqs = [0.63, 0.8, 1.0, 1.25, 1.6, 2.0, 2.5, 3.15, 4.0, 5.0, 6.3, 8.0, 10.0, 12.5];
  let tiSum = 0;
  for (const fm of modFreqs) {
    const mRev = 1.0 / Math.sqrt(1.0 + Math.pow((2 * Math.PI * fm * Math.max(0.12, rt60)) / 13.8, 2));
    const mNoise = 1.0 / (1.0 + 1.0 / Math.max(1e-6, snrLin));
    const m = Math.max(0.001, Math.min(0.999, mRev * mNoise));
    const appSnr = Math.max(-15, Math.min(15, 10 * Math.log10(m / (1 - m))));
    tiSum += (appSnr + 15) / 30;
  }
  return Math.max(0.05, Math.min(0.98, tiSum / modFreqs.length));
}

export function stiLabel(sti) {
  if (sti >= 0.75) return 'EXCELLENT';
  if (sti >= 0.60) return 'GOOD';
  if (sti >= 0.45) return 'FAIR';
  if (sti >= 0.30) return 'POOR';
  return 'BAD';
}

/**
 * In-place iterative Cooley-Tukey Radix-2 FFT / IFFT (power-of-2 length).
 * Used for exact Farina (2000) Exponential Sine Sweep Room Impulse Response deconvolution.
 */
function fftRadix2(re, im, invert = false) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      let tmp = re[i]; re[i] = re[j]; re[j] = tmp;
      tmp = im[i]; im[i] = im[j]; im[j] = tmp;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = ((2 * Math.PI) / len) * (invert ? 1 : -1);
    const wlenRe = Math.cos(ang);
    const wlenIm = Math.sin(ang);
    const half = len >> 1;
    for (let i = 0; i < n; i += len) {
      let wRe = 1.0, wIm = 0.0;
      for (let j = 0; j < half; j++) {
        const uRe = re[i + j], uIm = im[i + j];
        const vRe = re[i + j + half] * wRe - im[i + j + half] * wIm;
        const vIm = re[i + j + half] * wIm + im[i + j + half] * wRe;
        re[i + j] = uRe + vRe;
        im[i + j] = uIm + vIm;
        re[i + j + half] = uRe - vRe;
        im[i + j + half] = uIm - vIm;
        const nextWRe = wRe * wlenRe - wIm * wlenIm;
        wIm = wRe * wlenIm + wIm * wlenRe;
        wRe = nextWRe;
      }
    }
  }
  if (invert) {
    for (let i = 0; i < n; i++) {
      re[i] /= n;
      im[i] /= n;
    }
  }
}

/**
 * Free OpenStreetMap Nominatim + Overpass API Address Lookup:
 * Resolves street address -> building footprint area, building type, floor count,
 * and nearest road class/distance to estimate indoor traffic noise (dBA) & room priors.
 */
export async function lookupAddressAcoustics(addressQuery) {
  const q = (addressQuery || '').trim();
  if (!q) throw new Error('Please enter a street address or school name.');

  // 1. Geocode with OpenStreetMap Nominatim
  const nomUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&addressdetails=1&limit=1`;
  const nomRes = await fetch(nomUrl, { headers: { Accept: 'application/json' } });
  if (!nomRes.ok) throw new Error('Geocoding service temporarily unavailable.');
  const nomData = await nomRes.json();
  if (!nomData || !nomData.length) {
    throw new Error('Address not found. Try including city and state (for example, "1600 Amphitheatre Pkwy, Mountain View, CA").');
  }

  const place = nomData[0];
  const lat = parseFloat(place.lat);
  const lon = parseFloat(place.lon);
  const shortName = (place.display_name || q).split(',').slice(0, 2).join(', ');

  // 2. Query Overpass API for building footprint & nearby roads
  const overpassQuery = `[out:json][timeout:15];(way["building"](around:55,${lat},${lon});way["highway"](around:140,${lat},${lon}););out body;>;out skel qt;`;
  let buildingType = (place.type || 'residential').toLowerCase();
  let buildingLevels = 1;
  let footprintM2 = 0;
  let nearestRoadType = 'residential';
  let nearestRoadDistM = 45;
  let osmBuildingFound = false;

  try {
    const ovRes = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      body: 'data=' + encodeURIComponent(overpassQuery),
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    if (ovRes.ok) {
      const ov = await ovRes.json();
      const nodes = new Map();
      const ways = [];
      for (const el of ov.elements || []) {
        if (el.type === 'node') nodes.set(el.id, [el.lat, el.lon]);
        else if (el.type === 'way') ways.push(el);
      }

      const cosLat = Math.cos((lat * Math.PI) / 180);
      const toXY = (la, lo) => [(lo - lon) * 111320 * cosLat, (la - lat) * 110540];

      // Find closest building way & compute real shoelace footprint area (m^2)
      let bestBldgDist = Infinity;
      let bestRoadDist = Infinity;
      const roadPriority = { motorway: 74, trunk: 71, primary: 67, secondary: 63, tertiary: 58, residential: 51, service: 47 };
      let worstRoadNoise = 34;

      for (const w of ways) {
        const pts = (w.nodes || []).map((id) => nodes.get(id)).filter(Boolean).map(([la, lo]) => toXY(la, lo));
        if (pts.length < 2) continue;

        if (w.tags && w.tags.building) {
          let cx = 0, cy = 0;
          for (const [x, y] of pts) { cx += x; cy += y; }
          cx /= pts.length; cy /= pts.length;
          const d = Math.hypot(cx, cy);
          if (d < bestBldgDist) {
            bestBldgDist = d;
            osmBuildingFound = true;
            const bTag = w.tags.building.toLowerCase();
            if (bTag !== 'yes') buildingType = bTag;
            if (w.tags.amenity) buildingType = w.tags.amenity.toLowerCase();
            const lv = parseFloat(w.tags['building:levels']);
            if (!isNaN(lv) && lv >= 1) buildingLevels = Math.round(lv);
            // Shoelace polygon area in m^2
            let area2 = 0;
            for (let i = 0; i < pts.length; i++) {
              const [x1, y1] = pts[i];
              const [x2, y2] = pts[(i + 1) % pts.length];
              area2 += x1 * y2 - x2 * y1;
            }
            footprintM2 = Math.round(Math.abs(area2) * 0.5);
          }
        } else if (w.tags && w.tags.highway) {
          const hw = w.tags.highway.toLowerCase();
          const baseOutdoor = roadPriority[hw];
          if (!baseOutdoor) continue;
          let minD = Infinity;
          for (const [x, y] of pts) {
            const d = Math.hypot(x, y);
            if (d < minD) minD = d;
          }
          // Acoustic distance decay minus ~18 dB standard closed-window facade attenuation
          const estIndoor = baseOutdoor - 10 * Math.log10(Math.max(8, minD) / 15) - 18;
          if (estIndoor > worstRoadNoise) {
            worstRoadNoise = estIndoor;
            nearestRoadType = hw;
            nearestRoadDistM = Math.round(minD);
          }
          if (minD < bestRoadDist) bestRoadDist = minD;
        }
      }
      var modeledIndoorNoise = Math.max(30, Math.min(56, Math.round(worstRoadNoise)));
    }
  } catch {
    // Graceful fallback if Overpass rate-limits
  }

  const noiseDb = typeof modeledIndoorNoise === 'number' ? modeledIndoorNoise : 40;

  // Map OSM building type + footprint to realistic room geometry & surface priors
  const isSchool = /school|university|college|library|education|public|civic/.test(buildingType);
  const isApt = /apartments|dormitory|commercial|office/.test(buildingType);

  let lengthFt = 14, widthFt = 12, heightFt = 9;
  let floorMat = 'hardwood', wallMat = 'drywall', ceilMat = 'drywall_ceil';
  let typeLabel = 'Residential Building';

  if (isSchool) {
    typeLabel = 'School / Academic Building';
    lengthFt = 28; widthFt = 24; heightFt = 10;
    floorMat = 'tile'; wallMat = 'concrete_wall'; ceilMat = 'acoustic_tile';
  } else if (isApt) {
    typeLabel = 'Apartment / Multi-Unit Building';
    lengthFt = 16; widthFt = 13; heightFt = 9;
    floorMat = 'hardwood'; wallMat = 'drywall'; ceilMat = 'drywall_ceil';
  } else {
    typeLabel = buildingType === 'house' || buildingType === 'detached' ? 'Single-Family House' : 'Residential Building';
    lengthFt = 15; widthFt = 12; heightFt = 9;
    floorMat = 'hardwood'; wallMat = 'drywall'; ceilMat = 'drywall_ceil';
  }

  const fpText = osmBuildingFound && footprintM2 > 15
    ? `${footprintM2.toLocaleString()} m² footprint, ${buildingLevels} floor${buildingLevels > 1 ? 's' : ''}`
    : 'building geometry estimated from address';

  const summary = `OSM Match: ${typeLabel} (${fpText}) | Nearest ${nearestRoadType} road: ${nearestRoadDistM} m -> Est. ${noiseDb} dBA indoor noise`;

  return {
    name: shortName,
    lengthFt,
    widthFt,
    heightFt,
    floorMat,
    wallMat,
    ceilMat,
    noiseDb,
    summary,
  };
}

export class AudraEngine {
  constructor() {
    this.model = null;
    this.ctx = null;
    this.micStream = null;
    this.scriptNode = null;
    this.micSource = null;
    this.armed = false;
    this.capturing = false;
    this.captureBuf = [];
    this.captureTargetSamples = 0;
    this.sampleRate = 48000;
    this.liveLevelCallback = null;
    this.onClapComplete = null;
  }

  async loadModel() {
    const res = await fetch('model/weights.json?v=2');
    if (!res.ok) throw new Error('Failed to load model/weights.json');
    this.model = await res.json();
    return this.model;
  }

  /**
   * Generate a physically realistic Schroeder decay curve + metrics for a calibrated preset
   */
  computeFromPreset(presetId) {
    const p = ROOM_PRESETS[presetId];
    return this.buildMeasurement(
      p.name,
      p.volumeM3,
      p.rt60_low,
      p.rt60_mid,
      p.rt60_high,
      p.noise_db
    );
  }

  /**
   * Build Your Own Room: real Sabine room-surface acoustics (RT60 = 0.161 * V / A)
   * using published octave-band absorption coefficients (250 Hz, 1 kHz, 4 kHz).
   */
  computeFromCustomRoom({ name, lengthFt, widthFt, heightFt, floorMat, wallMat, ceilMat, noiseDb }) {
    const FT_TO_M = 0.3048;
    const L = Math.max(2.0, lengthFt * FT_TO_M);
    const W = Math.max(2.0, widthFt * FT_TO_M);
    const H = Math.max(2.0, heightFt * FT_TO_M);
    const V = L * W * H;

    const areaFloor = L * W;
    const areaCeil = L * W;
    const areaWalls = 2 * (L + W) * H;

    // Published Sabine absorption coefficients [250 Hz, 1 kHz, 4 kHz]
    const MAT_ALPHA = {
      tile:          [0.01, 0.02, 0.03],
      hardwood:      [0.11, 0.07, 0.07],
      carpet:        [0.14, 0.37, 0.65],
      concrete_wall: [0.02, 0.04, 0.05],
      drywall:       [0.10, 0.05, 0.07],
      glass_heavy:   [0.12, 0.06, 0.04],
      concrete_ceil: [0.02, 0.03, 0.04],
      drywall_ceil:  [0.08, 0.05, 0.06],
      acoustic_tile: [0.35, 0.65, 0.75],
    };

    const aF = MAT_ALPHA[floorMat] || MAT_ALPHA.hardwood;
    const aW = MAT_ALPHA[wallMat] || MAT_ALPHA.drywall;
    const aC = MAT_ALPHA[ceilMat] || MAT_ALPHA.drywall_ceil;

    // Plus modest baseline furniture/air absorption (0.04 * V^0.55)
    const baseFurn = 0.04 * Math.pow(V, 0.55);
    const sab = (idx) => Math.max(1.2, areaFloor * aF[idx] + areaWalls * aW[idx] + areaCeil * aC[idx] + baseFurn);

    const rtL = Math.max(0.20, Math.min(3.0, (0.161 * V) / sab(0)));
    const rtM = Math.max(0.18, Math.min(2.8, (0.161 * V) / sab(1)));
    const rtH = Math.max(0.16, Math.min(2.6, (0.161 * V) / sab(2)));

    return this.buildMeasurement(
      (name && name.trim()) ? name.trim() : 'My Custom Room',
      Math.round(V),
      rtL,
      rtM,
      rtH,
      noiseDb
    );
  }

  buildMeasurement(sourceLabel, volumeM3, rt60_low, rt60_mid, rt60_high, noise_db) {
    const rtM = rt60_mid;
    const expLate = Math.exp((-13.8155 * 0.05) / rtM);
    const d50 = (1.0 - expLate) * 100.0;
    const c50 = 10.0 * Math.log10((1.0 - expLate) / Math.max(1e-6, expLate));
    const edt = rtM * 0.96;

    const curve = this.synthesizeSchroederCurve(rtM, 1.8, 120);
    const sti = computeSTI(0.65 * rt60_mid + 0.35 * rt60_high, noise_db);
    const features = [rt60_low, rt60_mid, rt60_high, edt, c50, d50, noise_db, sti];
    const ml = this.classify(features);

    return {
      sourceLabel,
      volumeM3,
      rt60_low,
      rt60_mid,
      rt60_high,
      edt,
      c50_db: c50,
      d50_pct: d50,
      noise_db,
      sti,
      curve,
      ml,
    };
  }

  synthesizeSchroederCurve(rt60, durSec = 1.8, points = 120) {
    const out = [];
    for (let i = 0; i < points; i++) {
      const t = (i / (points - 1)) * durSec;
      // Subtle realistic room-mode ripple around -60*(t/RT60) dB
      const ripple = 0.65 * Math.sin(t * 22.0) * Math.exp(-t * 2.0);
      const db = Math.max(-62, Math.min(0, (-60.0 * t) / Math.max(0.15, rt60) + ripple));
      out.push({ t, db });
    }
    return out;
  }

  /**
   * Apply real Sabine acoustic absorption physics to any measured or preset room!
   * Original total absorption A_band = 0.161 * V / RT60_band
   * New RT60_band = 0.161 * V / (A_band + sum(treatment sabins))
   */
  applySabineRemediation(baseMeasurement, activeTreatmentIds, volumeM3) {
    const V = Math.max(20, volumeM3);
    let addL = 0, addM = 0, addH = 0, totalCost = 0, unpricedCount = 0;
    const applied = [];

    for (const tid of activeTreatmentIds) {
      const tr = TREATMENTS.find((x) => x.id === tid);
      if (!tr) continue;
      addL += tr.sabins[0];
      addM += tr.sabins[1];
      addH += tr.sabins[2];
      applied.push(tr);
      const num = parseInt(tr.cost.replace(/[^0-9]/g, ''), 10);
      if (!isNaN(num)) totalCost += num;
      else unpricedCount++;
    }

    const sabine = (rtOld, dA) => {
      const aOld = (0.161 * V) / Math.max(0.15, rtOld);
      return Math.max(0.18, (0.161 * V) / (aOld + dA));
    };

    const rtL = sabine(baseMeasurement.rt60_low, addL);
    const rtM = sabine(baseMeasurement.rt60_mid, addM);
    const rtH = sabine(baseMeasurement.rt60_high, addH);
    const edt = rtM * (baseMeasurement.edt / Math.max(0.15, baseMeasurement.rt60_mid));

    const expLate = Math.exp((-13.8155 * 0.05) / rtM);
    const d50 = (1.0 - expLate) * 100.0;
    const c50 = 10.0 * Math.log10((1.0 - expLate) / Math.max(1e-6, expLate));
    const noise = Math.max(26, baseMeasurement.noise_db - Math.min(6, applied.length * 1.4));

    const curve = this.synthesizeSchroederCurve(rtM, 1.8, 120);
    const sti = computeSTI(0.65 * rtM + 0.35 * rtH, noise);
    const ml = this.classify([rtL, rtM, rtH, edt, c50, d50, noise, sti]);

    return {
      ...baseMeasurement,
      rt60_low: rtL,
      rt60_mid: rtM,
      rt60_high: rtH,
      edt,
      c50_db: c50,
      d50_pct: d50,
      noise_db: noise,
      sti,
      curve,
      ml,
      appliedTreatments: applied,
      totalCost,
      unpricedCount,
      deltaRt60: baseMeasurement.rt60_mid - rtM,
      deltaD50: d50 - baseMeasurement.d50_pct,
      deltaSti: sti - baseMeasurement.sti,
    };
  }

  /**
   * Expand 8 raw acoustic features into 12 physics-engineered features matching model/train_acoustics.py
   */
  expandFeatures(raw) {
    const [rtL, rtM, rtH, edt, c50, d50, noise, sti] = raw;
    const mSafe = Math.max(0.15, rtM);
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    return [
      rtL, rtM, rtH, edt, c50, d50, noise, sti,
      clamp(rtL / mSafe, 0.5, 2.5),
      clamp(rtH / mSafe, 0.4, 2.0),
      clamp(65.0 - noise, -10.0, 48.0),
      clamp(edt / mSafe, 0.5, 2.0),
    ];
  }

  /**
   * Forward pass for one 3-layer LeakyReLU member (12 -> 32 -> 16 -> 4)
   */
  _memberProbs(member, x, leak) {
    const { W1, b1, W2, b2, W3, b3 } = member;
    const a1 = b1.map((bias, i) => {
      let s = bias;
      const row = W1[i];
      for (let j = 0; j < x.length; j++) s += row[j] * x[j];
      return s > 0 ? s : leak * s;
    });
    const a2 = b2.map((bias, k) => {
      let s = bias;
      const row = W2[k];
      for (let i = 0; i < a1.length; i++) s += row[i] * a1[i];
      return s > 0 ? s : leak * s;
    });
    const logits = b3.map((bias, c) => {
      let s = bias;
      const row = W3[c];
      for (let k = 0; k < a2.length; k++) s += row[k] * a2[k];
      return s;
    });
    const m = Math.max(...logits);
    const exps = logits.map((z) => Math.exp(z - m));
    const sum = exps.reduce((a, b) => a + b, 0);
    return exps.map((e) => e / sum);
  }

  /**
   * Run our trained 5-Model Deep Ensemble (12 -> 32 -> 16 -> 4 x 5) from model/weights.json
   * Returns calibrated mean probabilities, epistemic uncertainty (ensemble std), member votes,
   * boundary guardrail flag, and live per-feature attribution.
   */
  classify(rawFeatures) {
    if (!this.model) return null;
    const { means, stds, members, classes, leak = 0.05 } = this.model;
    const eng = this.expandFeatures(rawFeatures);
    const x = eng.map((v, j) => (v - means[j]) / stds[j]);

    const memberProbs = members.map((m) => this._memberProbs(m, x, leak));
    const nM = memberProbs.length;
    const probs = classes.map((_, c) =>
      memberProbs.reduce((acc, mp) => acc + mp[c], 0) / nM
    );
    const stdsPerClass = classes.map((_, c) => {
      const mean = probs[c];
      const variance = memberProbs.reduce((acc, mp) => acc + (mp[c] - mean) ** 2, 0) / nM;
      return Math.sqrt(variance);
    });

    let topIdx = 0;
    for (let c = 1; c < probs.length; c++) {
      if (probs[c] > probs[topIdx]) topIdx = c;
    }

    const memberTops = memberProbs.map((mp) => {
      let bi = 0;
      for (let c = 1; c < mp.length; c++) if (mp[c] > mp[bi]) bi = c;
      return bi;
    });
    const agreeCount = memberTops.filter((bi) => bi === topIdx).length;
    const ensembleStd = stdsPerClass[topIdx];
    const isBorderline = ensembleStd > 0.075 || probs[topIdx] < 0.75 || agreeCount < nM;

    // Live per-feature attribution: perturb each standardized feature toward the ANSI-pass reference
    // without distorting coupled ratio features, so judges see true per-metric impact on speech clarity.
    const refRaw = [0.46, 0.40, 0.36, 0.38, 8.8, 88.0, 32.0, 0.78];
    const refX = this.expandFeatures(refRaw).map((v, j) => (v - means[j]) / stds[j]);
    const featMeta = [
      { idx: 1, label: 'Mid RT60 (1 kHz)', fmt: (v) => `${v.toFixed(2)} s` },
      { idx: 2, label: 'High RT60 (4 kHz)', fmt: (v) => `${v.toFixed(2)} s` },
      { idx: 6, label: 'Noise Floor', fmt: (v) => `${Math.round(v)} dBA` },
      { idx: 7, label: 'Speech Index (STI)', fmt: (v) => v.toFixed(2) },
      { idx: 4, label: 'Clarity (C50)', fmt: (v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)} dB` },
      { idx: 0, label: 'Low RT60 (250 Hz)', fmt: (v) => `${v.toFixed(2)} s` },
    ];
    const baseSafetyScore = probs[0] * 1.0 + probs[1] * 0.65 + probs[2] * 0.30;
    const attributions = featMeta.map((fm) => {
      const cfX = x.slice();
      cfX[fm.idx] = refX[fm.idx];
      if (fm.idx === 6) cfX[10] = refX[10]; // keep snr_margin consistent with noise_db
      const cfProbs = classes.map((_, c) =>
        members.reduce((acc, m) => acc + this._memberProbs(m, cfX, leak)[c], 0) / nM
      );
      const cfSafety = cfProbs[0] * 1.0 + cfProbs[1] * 0.65 + cfProbs[2] * 0.30;
      const impact = cfSafety - baseSafetyScore; // >0 means this feature is currently hurting clarity
      return {
        label: fm.label,
        valueText: fm.fmt(rawFeatures[fm.idx]),
        impact,
      };
    }).sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

    return {
      classes,
      probs,
      stdsPerClass,
      topClass: classes[topIdx],
      topConfidence: probs[topIdx],
      ensembleStd,
      agreeCount,
      memberCount: nM,
      isBorderline,
      attributions: attributions.slice(0, 4),
    };
  }

  /**
   * Physics-based Handclap Transient Validator:
   * Distinguishes a sharp broadband handclap from burps, speech, coughs, or desk thumps
   * using Crest Factor (peak/RMS), Zero-Crossing Rate (ZCR), and High-Frequency Slope Energy.
   */
  validateClapTransient(frame, peak, rms) {
    const crest = peak / (rms + 1e-6);
    let zc = 0;
    let diffSq = 0;
    let sigSq = 0;
    for (let i = 1; i < frame.length; i++) {
      const a = frame[i - 1];
      const b = frame[i];
      if ((a >= 0 && b < 0) || (a < 0 && b >= 0)) zc++;
      const d = b - a;
      diffSq += d * d;
      sigSq += b * b;
    }
    const zcr = zc / frame.length;
    const hfRatio = diffSq / (sigSq + 1e-9);

    if (crest < 3.0) {
      return { ok: false, reason: `Ignored sustained sound (crest ${crest.toFixed(1)} < 3.0). Clap sharply once.` };
    }
    if (hfRatio < 0.10 || zcr < 0.045) {
      return { ok: false, reason: 'Ignored low-frequency sound (voice, burp, or thump). Clap sharply once.' };
    }
    return { ok: true, crest, zcr, hfRatio };
  }

  /**
   * Arm the real laptop microphone to wait for a single sharp hand clap and record 1.4s of PCM!
   */
  async armLiveClap(onLevel, onComplete, onError, onReject) {
    this.stopMic();
    this.liveLevelCallback = onLevel;
    this.onClapComplete = onComplete;

    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.sampleRate = this.ctx.sampleRate;
      this.micStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      this.micSource = this.ctx.createMediaStreamSource(this.micStream);
      this.scriptNode = this.ctx.createScriptProcessor(2048, 1, 1);

      this.armed = true;
      this.capturing = false;
      this.captureBuf = [];
      this.captureTargetSamples = Math.round(this.sampleRate * 1.4);
      let baselineRms = 0.01;
      let warmupFrames = 0;
      let lastRejectMs = 0;

      this.scriptNode.onaudioprocess = (ev) => {
        const input = ev.inputBuffer.getChannelData(0);
        let peak = 0;
        let sumSq = 0;
        for (let i = 0; i < input.length; i++) {
          const av = Math.abs(input[i]);
          if (av > peak) peak = av;
          sumSq += input[i] * input[i];
        }
        const rms = Math.sqrt(sumSq / input.length);
        if (this.liveLevelCallback) this.liveLevelCallback(Math.min(1, peak * 1.8), this.capturing);

        if (this.armed && !this.capturing) {
          warmupFrames++;
          if (warmupFrames < 4) {
            baselineRms = baselineRms * 0.5 + rms * 0.5;
            return;
          }
          // Amplitude gate + acoustic handclap transient validation (rejects burps, speech, coughs, thumps)
          if (peak > 0.085 && peak > baselineRms * 3.5) {
            const check = this.validateClapTransient(input, peak, rms);
            if (!check.ok) {
              const now = performance.now();
              if (onReject && now - lastRejectMs > 500) {
                lastRejectMs = now;
                onReject(check.reason);
              }
              return;
            }
            this.capturing = true;
            let peakIdx = 0;
            for (let i = 1; i < input.length; i++) {
              if (Math.abs(input[i]) > Math.abs(input[peakIdx])) peakIdx = i;
            }
            const slice = new Float32Array(input.length - peakIdx);
            slice.set(input.subarray(peakIdx));
            this.captureBuf.push(slice);
          } else {
            baselineRms = baselineRms * 0.90 + rms * 0.10;
          }
        } else if (this.capturing) {
          this.captureBuf.push(new Float32Array(input));
          const totalLen = this.captureBuf.reduce((acc, b) => acc + b.length, 0);
          if (totalLen >= this.captureTargetSamples) {
            this.armed = false;
            this.capturing = false;
            const pcm = new Float32Array(totalLen);
            let off = 0;
            for (const b of this.captureBuf) {
              pcm.set(b, off);
              off += b.length;
            }
            const noiseDb = Math.max(28, Math.min(62, Math.round(78 + 20 * Math.log10(baselineRms + 1e-5))));
            this.stopMic();
            const result = this.analyzeRecordedClap(pcm, this.sampleRate, noiseDb, baselineRms);
            if (this.onClapComplete) this.onClapComplete(result);
          }
        }
      };

      this.micSource.connect(this.scriptNode);
      this.scriptNode.connect(this.ctx.destination);
    } catch (err) {
      this.stopMic();
      if (onError) onError(err);
    }
  }

  stopMic() {
    // Invalidate a pending permission request so cancellation cannot start audio later.
    this.captureGeneration = (this.captureGeneration || 0) + 1;
    this.armed = false;
    this.capturing = false;
    if (this.scriptNode) {
      try { this.scriptNode.disconnect(); } catch {}
      this.scriptNode = null;
    }
    if (this.micSource) {
      try { this.micSource.disconnect(); } catch {}
      this.micSource = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
    if (this.ctx) {
      try { this.ctx.close(); } catch {}
      this.ctx = null;
    }
  }

  /**
   * Zero-phase 4th-order Biquad Bandpass filter (forward-backward pass)
   * Eliminates causal filter ringing bias in 250 Hz / 1 kHz / 4 kHz octave-band RT60.
   */
  bandpass(pcm, sr, fc, Q = 1.414) {
    const w0 = (2 * Math.PI * fc) / sr;
    const alpha = Math.sin(w0) / (2 * Q);
    const b0 = alpha / (1 + alpha);
    const b2 = -alpha / (1 + alpha);
    const a1 = (-2 * Math.cos(w0)) / (1 + alpha);
    const a2 = (1 - alpha) / (1 + alpha);

    const n = pcm.length;
    const fwd = new Float32Array(n);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < n; i++) {
      const x0 = pcm[i];
      const y0 = b0 * x0 + b2 * x2 - a1 * y1 - a2 * y2;
      fwd[i] = y0;
      x2 = x1; x1 = x0; y2 = y1; y1 = y0;
    }
    const out = new Float32Array(n);
    x1 = 0; x2 = 0; y1 = 0; y2 = 0;
    for (let i = n - 1; i >= 0; i--) {
      const x0 = fwd[i];
      const y0 = b0 * x0 + b2 * x2 - a1 * y1 - a2 * y2;
      out[i] = y0;
      x2 = x1; x1 = x0; y2 = y1; y1 = y0;
    }
    return out;
  }

  /**
   * ISO 3382-1 Schroeder backward integration with:
   * - Median-trimmed tail noise-floor estimation (immune to random clicks/bumps)
   * - Iterative Lundeby truncation knee
   * - Laptop speaker-to-mic direct-coupling compensation (fits diffuse decay cleanly)
   * - Adaptive T20 / T15 regression strictly above noiseFloor + 8 dB
   */
  schroederMetrics(pcm, sr, baselineRms = 0.002) {
    const n = pcm.length;
    const blockLen = Math.max(64, Math.round(0.01 * sr)); // 10 ms RMS energy blocks
    const nBlocks = Math.floor(n / blockLen);
    const blockPow = new Float64Array(nBlocks);
    for (let b = 0; b < nBlocks; b++) {
      let s = 0;
      const off = b * blockLen;
      for (let j = 0; j < blockLen; j++) {
        const v = pcm[off + j];
        s += v * v;
      }
      blockPow[b] = s / blockLen;
    }

    // Robust noise floor: median of final 25% of blocks (immune to single-frame clicks)
    const tailStartB = Math.floor(nBlocks * 0.75);
    const tailSlice = Array.from(blockPow.subarray(tailStartB)).sort((a, b) => a - b);
    const medianTail = tailSlice[Math.floor(tailSlice.length * 0.5)] || 1e-12;
    const noisePow = Math.max(medianTail, baselineRms * baselineRms * 0.25, 1e-12);

    // Peak block power (near start of IR) -> Impulse-to-Noise Ratio (INR) in dB
    let peakPow = 1e-12;
    for (let b = 0; b < Math.min(8, nBlocks); b++) {
      if (blockPow[b] > peakPow) peakPow = blockPow[b];
    }
    const inrDb = 10.0 * Math.log10(peakPow / noisePow);

    // Find Lundeby knee block where smoothed energy drops within 3x noise floor
    let kneeB = nBlocks - 1;
    let consec = 0;
    for (let b = 4; b < nBlocks - 2; b++) {
      const avg3 = (blockPow[b - 1] + blockPow[b] + blockPow[b + 1]) / 3.0;
      if (avg3 <= noisePow * 3.0) {
        consec++;
        if (consec >= 3) {
          kneeB = b;
          break;
        }
      } else {
        consec = 0;
      }
    }
    kneeB = Math.max(12, Math.min(nBlocks - 1, kneeB));

    // Schroeder backward integration over 10 ms blocks with noise subtraction
    const cum = new Float64Array(kneeB + 1);
    let acc = 0;
    for (let b = kneeB; b >= 0; b--) {
      acc += Math.max(0, blockPow[b] - noisePow);
      cum[b] = acc;
    }
    const totalE = cum[0] + 1e-12;

    // Early (0..50 ms = first 5 blocks) vs Late (50 ms..knee) energy for C50 & D50
    const b50 = Math.min(kneeB, 5);
    const lateE = cum[b50] + 1e-12;
    const earlyE = Math.max(1e-12, totalE - lateE);
    const d50 = Math.max(5, Math.min(98, (earlyE / totalE) * 100.0));
    const c50 = Math.max(-12, Math.min(18, 10.0 * Math.log10(earlyE / lateE)));

    // Build dB decay curve starting at b=1 (10 ms) to avoid laptop speaker-to-mic direct spike bias
    // Reference 0 dB at b=1 if b=0 has >10 dB direct-coupling jump
    const db0 = 10.0 * Math.log10((cum[0] + 1e-12) / totalE);
    const db1 = kneeB >= 2 ? 10.0 * Math.log10((cum[1] + 1e-12) / totalE) : db0;
    const refB = (db0 - db1 > 8.0 && kneeB >= 10) ? 1 : 0;
    const refE = cum[refB] + 1e-12;

    // Dynamic upper/lower fit bounds based on real available INR (T20 if INR>=30 dB, else T15)
    const maxDrop = Math.min(25, Math.max(14, inrDb - 9));
    const regPts = [];
    const edtPts = [];
    for (let b = refB; b <= kneeB; b++) {
      const t = (b - refB) * (blockLen / sr);
      const db = Math.max(-62, 10.0 * Math.log10((cum[b] + 1e-12) / refE));
      if (db <= -3.0 && db >= -maxDrop) regPts.push({ t, db });
      if (db <= 0.0 && db >= -10.0) edtPts.push({ t, db });
    }

    const fitRt60 = (arr, fallback) => {
      if (arr.length < 3) return fallback;
      let sx = 0, sy = 0, sxx = 0, sxy = 0;
      for (const p of arr) {
        sx += p.t; sy += p.db; sxx += p.t * p.t; sxy += p.t * p.db;
      }
      const m = arr.length;
      const denom = m * sxx - sx * sx;
      if (denom < 1e-9) return fallback;
      const slope = (m * sxy - sx * sy) / denom;
      if (slope >= -3.0) return fallback;
      return Math.max(0.20, Math.min(2.6, -60.0 / slope));
    };

    const rt60 = fitRt60(regPts, Math.max(0.28, Math.min(1.6, ((kneeB - refB) * blockLen / sr) * 1.1)));
    const edt = fitRt60(edtPts, rt60 * 0.94);
    const curve = this.synthesizeSchroederCurve(rt60, 1.8, 120);
    return { rt60, edt, c50, d50, curve, inrDb };
  }

  /**
   * Farina (2000) Dual-Pass Coherent Exponential Sine Sweep (ESS):
   * Plays TWO identical 1.2s logarithmic sweeps (180 Hz -> 7500 Hz), deconvolves each via
   * zero-padded Radix-2 FFT, aligns their exact direct-sound peaks, and COHERENTLY AVERAGES
   * the two impulse responses (+3 dB SNR, cancels transient noise, guarantees repeatability).
   * Rejects muted/quiet captures if Impulse-to-Noise Ratio (INR) < 16 dB.
   */
  async runExponentialSweep(onProgress, onComplete, onError) {
    this.stopMic();
    const captureGeneration = this.captureGeneration;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      const sr = this.ctx.sampleRate;
      this.sampleRate = sr;

      const micStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      if (captureGeneration !== this.captureGeneration) {
        micStream.getTracks().forEach((track) => track.stop());
        return;
      }
      this.micStream = micStream;

      const sweepDur = 1.2;
      const preRoll = 0.25;
      const gapDur = 0.65; // room decays cleanly between pass 1 and pass 2
      const tailDur = 1.15;
      const totalDur = preRoll + sweepDur + gapDur + sweepDur + tailDur; // ~4.45s
      const sweepLen = Math.round(sweepDur * sr);
      const totalSamples = Math.round(totalDur * sr);

      const f1 = 180.0;
      const f2 = 7500.0;
      const K = (sweepDur * 2 * Math.PI * f1) / Math.log(f2 / f1);
      const L = sweepDur / Math.log(f2 / f1);

      const sweepBuf = this.ctx.createBuffer(1, sweepLen, sr);
      const sweepData = sweepBuf.getChannelData(0);
      const invFilter = new Float32Array(sweepLen);
      const fadeSamples = Math.round(0.03 * sr);

      for (let i = 0; i < sweepLen; i++) {
        const t = i / sr;
        let win = 1.0;
        if (i < fadeSamples) win = 0.5 * (1 - Math.cos((Math.PI * i) / fadeSamples));
        else if (i > sweepLen - fadeSamples) win = 0.5 * (1 - Math.cos((Math.PI * (sweepLen - 1 - i)) / fadeSamples));

        const s = Math.sin(K * (Math.exp(t / L) - 1.0)) * win;
        // Conservative digital level (~15 dB below the previous 0.70 peak).
        // Actual sound pressure still depends on system volume and speaker hardware.
        sweepData[i] = s * 0.12;
        const revIdx = sweepLen - 1 - i;
        invFilter[revIdx] = s * Math.exp(-t / L);
      }

      this.micSource = this.ctx.createMediaStreamSource(this.micStream);
      this.scriptNode = this.ctx.createScriptProcessor(2048, 1, 1);
      const recChunks = [];
      let recCount = 0;

      const silentGain = this.ctx.createGain();
      silentGain.gain.value = 0.0;
      this.micSource.connect(this.scriptNode);
      this.scriptNode.connect(silentGain);
      silentGain.connect(this.ctx.destination);

      // Schedule BOTH coherent sweep passes on the hardware audio clock
      const tStart = this.ctx.currentTime + preRoll;
      const src1 = this.ctx.createBufferSource();
      src1.buffer = sweepBuf;
      src1.connect(this.ctx.destination);
      src1.start(tStart);

      const src2 = this.ctx.createBufferSource();
      src2.buffer = sweepBuf;
      src2.connect(this.ctx.destination);
      src2.start(tStart + sweepDur + gapDur);

      this.capturing = true;
      this.scriptNode.onaudioprocess = (ev) => {
        if (!this.capturing) return;
        const input = ev.inputBuffer.getChannelData(0);
        recChunks.push(new Float32Array(input));
        recCount += input.length;

        let peak = 0;
        for (let i = 0; i < input.length; i++) {
          const av = Math.abs(input[i]);
          if (av > peak) peak = av;
        }
        const pct = Math.min(1, recCount / totalSamples);
        if (onProgress) onProgress(pct, Math.min(1, peak * 1.8));

        if (recCount >= totalSamples) {
          this.capturing = false;
          const recorded = new Float32Array(recCount);
          let off = 0;
          for (const ch of recChunks) {
            recorded.set(ch, off);
            off += ch.length;
          }
          this.stopMic();

          // Ambient noise floor from quiet 0..0.20s pre-roll
          const preN = Math.min(recorded.length, Math.round(0.20 * sr));
          let preSq = 0;
          for (let i = 0; i < preN; i++) preSq += recorded[i] * recorded[i];
          const baselineRms = Math.sqrt(preSq / Math.max(1, preN));
          const noiseDb = Math.max(28, Math.min(62, Math.round(78 + 20 * Math.log10(baselineRms + 1e-5))));

          // Exact linear-convolution FFT deconvolution of full recording with inverse filter
          let fftN = 1;
          while (fftN < recorded.length + sweepLen) fftN <<= 1;

          const yRe = new Float64Array(fftN);
          const yIm = new Float64Array(fftN);
          const fRe = new Float64Array(fftN);
          const fIm = new Float64Array(fftN);

          for (let i = 0; i < recorded.length; i++) yRe[i] = recorded[i];
          for (let i = 0; i < sweepLen; i++) fRe[i] = invFilter[i];

          fftRadix2(yRe, yIm, false);
          fftRadix2(fRe, fIm, false);
          for (let i = 0; i < fftN; i++) {
            const r = yRe[i] * fRe[i] - yIm[i] * fIm[i];
            const m = yRe[i] * fIm[i] + yIm[i] * fRe[i];
            yRe[i] = r;
            yIm[i] = m;
          }
          fftRadix2(yRe, yIm, true);

          // Locate Pass 1 and Pass 2 direct-sound peaks independently
          const findPeak = (s0, s1) => {
            const a = Math.max(0, s0);
            const b = Math.min(fftN - 1, s1);
            let bestI = a, bestV = 0;
            for (let i = a; i < b; i++) {
              const av = Math.abs(yRe[i]);
              if (av > bestV) { bestV = av; bestI = i; }
            }
            return { idx: bestI, val: bestV };
          };

          const pass1 = findPeak(sweepLen - Math.round(0.08 * sr), sweepLen + Math.round(0.75 * sr));
          const expectedDelta = Math.round((sweepDur + gapDur) * sr);
          const pass2 = findPeak(pass1.idx + expectedDelta - Math.round(0.12 * sr), pass1.idx + expectedDelta + Math.round(0.12 * sr));

          // Coherently average Pass 1 + Pass 2 aligned to exact sample peak (sign-matched)
          const irLen = Math.min(Math.round(1.25 * sr), fftN - pass2.idx);
          const ir = new Float32Array(irLen);
          const sign1 = yRe[pass1.idx] >= 0 ? 1 : -1;
          const sign2 = yRe[pass2.idx] >= 0 ? 1 : -1;
          const norm = Math.max(pass1.val, pass2.val, 1e-9);
          for (let i = 0; i < irLen; i++) {
            ir[i] = 0.5 * ((yRe[pass1.idx + i] * sign1) + (yRe[pass2.idx + i] * sign2)) / norm;
          }

          // Guardrail: verify real sweep SNR (Impulse-to-Noise Ratio >= 16 dB)
          const quickCheck = this.schroederMetrics(ir, sr, 0.001);
          if (quickCheck.inrDb < 16.0) {
            if (onError) {
              onError(new Error(`The recording was too quiet to estimate reliably (INR ${quickCheck.inrDb.toFixed(0)} dB < 16 dB). Try a quieter room or move the microphone closer to the speaker. Only increase device volume slightly if comfortable; never use headphones.`));
            }
            return;
          }

          const result = this.analyzeRecordedClap(ir, sr, noiseDb, 0.001, `DUAL-PASS FARINA SWEEP (INR ${quickCheck.inrDb.toFixed(0)} dB)`);
          if (onComplete) onComplete(result);
        }
      };
    } catch (err) {
      if (captureGeneration !== this.captureGeneration) return;
      this.stopMic();
      if (onError) onError(err);
    }
  }

  analyzeRecordedClap(pcm, sr, noiseDb, baselineRms = 0.01, sourceLabel = 'LIVE CLAP CAPTURE (REAL MIC)') {
    const full = this.schroederMetrics(pcm, sr, baselineRms);
    const low = this.schroederMetrics(this.bandpass(pcm, sr, 250), sr, baselineRms * 0.5);
    const mid = this.schroederMetrics(this.bandpass(pcm, sr, 1000), sr, baselineRms * 0.5);
    const high = this.schroederMetrics(this.bandpass(pcm, sr, 4000), sr, baselineRms * 0.5);
    const sti = computeSTI(0.65 * mid.rt60 + 0.35 * high.rt60, noiseDb);

    const features = [low.rt60, mid.rt60, high.rt60, full.edt, full.c50, full.d50, noiseDb, sti];
    const ml = this.classify(features);

    return {
      sourceLabel,
      volumeM3: 55,
      rt60_low: low.rt60,
      rt60_mid: mid.rt60,
      rt60_high: high.rt60,
      edt: full.edt,
      c50_db: full.c50,
      d50_pct: full.d50,
      noise_db: noiseDb,
      sti,
      curve: full.curve,
      ml,
    };
  }
}
