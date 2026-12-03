window.GB = window.GB || {};

GB.getStages6to10 = function () {
  const coinRow = GB.coinRow;

  return [
    /* ---------------- STAGE 6: RAWA BERACUN [BOS #2: HYDRA RAWA TOKSIK] ---------------- */
    {
      id: 6, name: 'Rawa Beracun', theme: 'swamp', worldWidth: 6200, bossArenaX: 4420, isFinal: false,
      skyTop: '#052e16', skyMid: '#14532d', skyBot: '#4d7c0f',
      mtn1: '#166534', mtn2: '#0f291e', groundTop: '#84cc16', groundBody: '#1e291b', pitType: 'acid', weather: 'spores',
      checkpoint: { x: 2960, y: 410 }, portal: { x: 5980, y: 408 },
      platforms: [
        { x: 0, y: 500, w: 740, h: 120 }, { x: 1020, y: 500, w: 620, h: 120 },
        { x: 1860, y: 500, w: 620, h: 120 }, { x: 2720, y: 500, w: 680, h: 120 },
        { x: 3640, y: 500, w: 640, h: 120 },
        { x: 4460, y: 500, w: 1740, h: 120 },
        { x: 420, y: 370, w: 200, h: 24 }, { x: 1180, y: 350, w: 220, h: 24 },
        { x: 1460, y: 235, w: 220, h: 24 }, { x: 2020, y: 350, w: 220, h: 24 },
        { x: 3800, y: 340, w: 220, h: 24 }, { x: 4060, y: 230, w: 220, h: 24 },
        { x: 4720, y: 370, w: 210, h: 24 }, { x: 5200, y: 295, w: 230, h: 24 }, { x: 5600, y: 370, w: 210, h: 24 }
      ],
      movingPlatforms: [
        { x: 2500, y: 430, w: 115, h: 22, ax: 2490, ay: 430, bx: 2600, by: 340, speed: 1.7 }
      ],
      crumblingPlatforms: [{ x: 3450, y: 435, w: 115, h: 22 }],
      sinkingPlatforms: [
        { x: 780, y: 465, w: 110, h: 22 }, { x: 905, y: 435, w: 100, h: 22 },
        { x: 1680, y: 455, w: 140, h: 22 }, { x: 4310, y: 445, w: 120, h: 22 }
      ],
      blocks: [
        { x: 280, y: 380, kind: 'q', reward: 'shield' }, { x: 1240, y: 230, kind: 'q', reward: 'ammo' },
        { x: 2080, y: 230, kind: 'q', reward: 'triple' }, { x: 2880, y: 380, kind: 'q', reward: 'heart' },
        { x: 4560, y: 380, kind: 'q', reward: 'shield' }, { x: 4602, y: 380, kind: 'q', reward: 'ammo' }
      ],
      springs: [{ x: 1380, y: 476 }, { x: 3980, y: 476 }, { x: 4940, y: 476 }],
      spikes: [{ x: 2320, y: 476, w: 64 }],
      stalactites: [], pendulums: [],
      geysers: [{ x: 890, period: 3.0, offset: 0.4, color: 'acid' }, { x: 1750, period: 2.9, offset: 1.1, color: 'acid' }, { x: 3520, period: 2.8, offset: 0.2, color: 'acid' }],
      lasers: [], windZones: [], shockFloors: [], arrowTraps: [],
      crystals: [{ x: 1920, y: 456, super: false }, { x: 4140, y: 184, super: true }, { x: 4800, y: 326, super: false }],
      starCoins: [{ x: 1560, y: 185 }, { x: 3900, y: 290 }, { x: 5310, y: 245 }],
      coins: [...coinRow(440, 330, 5), ...coinRow(1200, 310, 4), ...coinRow(2040, 310, 5), ...coinRow(3080, 450, 5), ...coinRow(4740, 330, 4)],
      monsters: [
        { kind: 'frog', x: 540, y: 458, minX: 380, maxX: 700, hp: 3, speed: 100 },
        { kind: 'slime', x: 1220, y: 462, minX: 1060, maxX: 1560, hp: 3, speed: 120 },
        { kind: 'frog', x: 2100, y: 458, minX: 1900, maxX: 2300, hp: 4, speed: 110 },
        { kind: 'goblin', x: 3140, y: 454, minX: 3140, maxX: 3140, hp: 4, speed: 0 },
        { kind: 'frog', x: 3880, y: 458, minX: 3700, maxX: 4200, hp: 4, speed: 115 },
        { kind: 'boss_hydra', bossName: 'HYDRA RAWA TOKSIK', x: 5460, y: 404, minX: 4840, maxX: 5820, hp: 22, speed: 130 }
      ]
    },

    /* ---------------- STAGE 7: GURUN PIRAMIDA EMAS ---------------- */
    {
      id: 7, name: 'Gurun Piramida Emas', theme: 'desert', worldWidth: 6000, bossArenaX: null, isFinal: false,
      skyTop: '#78350f', skyMid: '#d97706', skyBot: '#fef08a',
      mtn1: '#b45309', mtn2: '#92400e', groundTop: '#facc15', groundBody: '#713f12', pitType: 'canyon', weather: 'sand',
      checkpoint: { x: 2980, y: 410 }, portal: { x: 5760, y: 408 },
      platforms: [
        { x: 0, y: 500, w: 800, h: 120 },
        { x: 960, y: 500, w: 680, h: 120, surface: 'quicksand' },
        { x: 1800, y: 500, w: 660, h: 120 },
        { x: 2680, y: 500, w: 740, h: 120 },
        { x: 3600, y: 500, w: 720, h: 120, surface: 'quicksand' },
        { x: 4500, y: 500, w: 1500, h: 120 },
        { x: 460, y: 365, w: 220, h: 24 }, { x: 1120, y: 350, w: 240, h: 24 },
        { x: 1420, y: 235, w: 220, h: 24 }, { x: 1960, y: 350, w: 240, h: 24 },
        { x: 3760, y: 345, w: 240, h: 24 }, { x: 4060, y: 230, w: 220, h: 24 },
        { x: 5040, y: 335, w: 240, h: 24 }
      ],
      movingPlatforms: [
        { x: 1650, y: 430, w: 115, h: 22, ax: 1650, ay: 430, bx: 1650, by: 290, speed: 1.7 },
        { x: 2480, y: 420, w: 120, h: 22, ax: 2470, ay: 420, bx: 2580, by: 345, speed: 1.8 }
      ],
      crumblingPlatforms: [{ x: 820, y: 440, w: 110, h: 22 }, { x: 3440, y: 435, w: 120, h: 22 }, { x: 4340, y: 435, w: 120, h: 22 }],
      sinkingPlatforms: [],
      blocks: [
        { x: 300, y: 380, kind: 'q', reward: 'ammo' }, { x: 1180, y: 230, kind: 'q', reward: 'shield' },
        { x: 2020, y: 230, kind: 'q', reward: 'triple' }, { x: 2880, y: 380, kind: 'q', reward: 'heart' },
        { x: 3840, y: 225, kind: 'q', reward: 'speed' }, { x: 5120, y: 215, kind: 'q', reward: 'ammo' }
      ],
      springs: [{ x: 1340, y: 476 }, { x: 3980, y: 476 }, { x: 4940, y: 476 }],
      spikes: [{ x: 2260, y: 476, w: 64 }, { x: 4760, y: 476, w: 64 }],
      stalactites: [],
      pendulums: [{ cx: 2080, cy: 190, len: 145, speed: 2.3, maxAng: 0.8 }],
      geysers: [], lasers: [], windZones: [], shockFloors: [],
      arrowTraps: [
        { x: 1580, y: 458, dir: -1, period: 2.4, timer: 0.5 },
        { x: 3340, y: 458, dir: -1, period: 2.2, timer: 1.0 },
        { x: 5440, y: 458, dir: -1, period: 2.0, timer: 0.2 }
      ],
      crystals: [{ x: 1860, y: 456, super: false }, { x: 4140, y: 184, super: true }, { x: 5500, y: 456, super: false }],
      starCoins: [{ x: 1520, y: 185 }, { x: 3880, y: 295 }, { x: 5160, y: 285 }],
      coins: [...coinRow(480, 325, 5), ...coinRow(1140, 310, 4), ...coinRow(1980, 310, 5), ...coinRow(3080, 450, 5), ...coinRow(4600, 450, 5)],
      monsters: [
        { kind: 'mummy', x: 560, y: 448, minX: 400, maxX: 740, hp: 5, speed: 85 },
        { kind: 'scarab', x: 1200, y: 290, minX: 980, maxX: 1480, hp: 3, speed: 165 },
        { kind: 'mummy', x: 2040, y: 448, minX: 1860, maxX: 2220, hp: 5, speed: 90 },
        { kind: 'scarab', x: 3120, y: 310, minX: 2840, maxX: 3360, hp: 3, speed: 170 },
        { kind: 'mummy', x: 3860, y: 448, minX: 3680, maxX: 4180, hp: 6, speed: 95 },
        { kind: 'knight', x: 5220, y: 446, minX: 5000, maxX: 5420, hp: 5, speed: 130 }
      ]
    },

    /* ---------------- STAGE 8: KOTA LANGIT AWAN ---------------- */
    {
      id: 8, name: 'Kota Langit Awan', theme: 'sky', worldWidth: 6000, bossArenaX: null, isFinal: false,
      skyTop: '#1d4ed8', skyMid: '#60a5fa', skyBot: '#e0f2fe',
      mtn1: '#93c5fd', mtn2: '#bfdbfe', groundTop: '#fef08a', groundBody: '#e2e8f0', pitType: 'clouds', weather: 'clouds',
      checkpoint: { x: 3000, y: 410 }, portal: { x: 5760, y: 408 },
      platforms: [
        { x: 0, y: 500, w: 720, h: 120 }, { x: 980, y: 500, w: 620, h: 120 },
        { x: 1880, y: 500, w: 620, h: 120 }, { x: 2760, y: 500, w: 680, h: 120 },
        { x: 3720, y: 500, w: 640, h: 120 }, { x: 4620, y: 500, w: 1380, h: 120 },
        { x: 420, y: 355, w: 210, h: 24 }, { x: 1120, y: 325, w: 220, h: 24 },
        { x: 1420, y: 205, w: 220, h: 24 }, { x: 2020, y: 340, w: 220, h: 24 },
        { x: 3860, y: 330, w: 220, h: 24 }, { x: 4160, y: 210, w: 220, h: 24 },
        { x: 5100, y: 320, w: 240, h: 24 }
      ],
      movingPlatforms: [
        { x: 1640, y: 420, w: 120, h: 22, ax: 1630, ay: 440, bx: 1740, by: 300, speed: 1.8 },
        { x: 4400, y: 420, w: 120, h: 22, ax: 4380, ay: 430, bx: 4500, by: 330, speed: 1.9 }
      ],
      crumblingPlatforms: [{ x: 2540, y: 430, w: 120, h: 22 }, { x: 3500, y: 430, w: 120, h: 22 }],
      sinkingPlatforms: [{ x: 780, y: 430, w: 120, h: 22 }],
      blocks: [
        { x: 280, y: 380, kind: 'q', reward: 'triple' }, { x: 1180, y: 205, kind: 'q', reward: 'shield' },
        { x: 2080, y: 220, kind: 'q', reward: 'ammo' }, { x: 2920, y: 380, kind: 'q', reward: 'heart' },
        { x: 3920, y: 210, kind: 'q', reward: 'speed' }, { x: 5180, y: 200, kind: 'q', reward: 'triple' }
      ],
      springs: [{ x: 1340, y: 476 }, { x: 4040, y: 476 }, { x: 5000, y: 476 }],
      spikes: [{ x: 2300, y: 476, w: 64 }],
      stalactites: [], pendulums: [], geysers: [], lasers: [], shockFloors: [], arrowTraps: [],
      windZones: [
        { x: 820, y: 220, w: 120, h: 340, force: -980 },
        { x: 2560, y: 220, w: 130, h: 340, force: -980 },
        { x: 3520, y: 210, w: 130, h: 350, force: -1020 },
        { x: 4440, y: 220, w: 120, h: 340, force: -980 }
      ],
      crystals: [{ x: 1940, y: 456, super: false }, { x: 4250, y: 164, super: true }, { x: 5480, y: 456, super: false }],
      starCoins: [{ x: 1520, y: 155 }, { x: 3960, y: 280 }, { x: 5220, y: 270 }],
      coins: [...coinRow(440, 315, 5), ...coinRow(840, 260, 3, 28), ...coinRow(2040, 300, 5), ...coinRow(3100, 450, 5), ...coinRow(4760, 450, 5)],
      monsters: [
        { kind: 'drone', x: 540, y: 310, minX: 360, maxX: 720, hp: 3, speed: 140 },
        { kind: 'scarab', x: 1220, y: 270, minX: 1000, maxX: 1520, hp: 3, speed: 170 },
        { kind: 'drone', x: 2140, y: 290, minX: 1900, maxX: 2420, hp: 4, speed: 145 },
        { kind: 'knight', x: 3120, y: 446, minX: 2880, maxX: 3360, hp: 5, speed: 130 },
        { kind: 'drone', x: 3940, y: 275, minX: 3740, maxX: 4300, hp: 4, speed: 150 },
        { kind: 'drone', x: 5260, y: 275, minX: 4960, maxX: 5540, hp: 4, speed: 155 }
      ]
    },

    /* ---------------- STAGE 9: LAB SIBER NEON [BOS #3: MECHA OVERLORD X-9] ---------------- */
    {
      id: 9, name: 'Lab Siber Neon', theme: 'cyber', worldWidth: 6250, bossArenaX: 4460, isFinal: false,
      skyTop: '#020617', skyMid: '#0f172a', skyBot: '#164e63',
      mtn1: '#1e1b4b', mtn2: '#0f172a', groundTop: '#06b6d4', groundBody: '#0f172a', pitType: 'cyber', weather: 'stars',
      checkpoint: { x: 2980, y: 410 }, portal: { x: 6020, y: 408 },
      platforms: [
        { x: 0, y: 500, w: 760, h: 120 }, { x: 920, y: 500, w: 680, h: 120, surface: 'conveyor', beltSpeed: 135 },
        { x: 1760, y: 500, w: 680, h: 120 }, { x: 2700, y: 500, w: 720, h: 120 },
        { x: 3620, y: 500, w: 680, h: 120 },
        { x: 4480, y: 500, w: 1770, h: 120 },
        { x: 440, y: 360, w: 220, h: 24 }, { x: 1100, y: 345, w: 220, h: 24 },
        { x: 1400, y: 230, w: 220, h: 24 }, { x: 1940, y: 345, w: 240, h: 24 },
        { x: 3780, y: 340, w: 240, h: 24 }, { x: 4060, y: 225, w: 220, h: 24 },
        { x: 4720, y: 370, w: 220, h: 24 }, { x: 5220, y: 295, w: 240, h: 24 }, { x: 5640, y: 370, w: 220, h: 24 }
      ],
      movingPlatforms: [
        { x: 1620, y: 430, w: 115, h: 22, ax: 1620, ay: 430, bx: 1620, by: 290, speed: 1.8 },
        { x: 2460, y: 420, w: 120, h: 22, ax: 2450, ay: 420, bx: 2580, by: 350, speed: 1.9 },
        { x: 4320, y: 430, w: 120, h: 22, ax: 4320, ay: 430, bx: 4410, by: 350, speed: 1.9 }
      ],
      crumblingPlatforms: [{ x: 785, y: 440, w: 110, h: 22 }, { x: 3450, y: 430, w: 120, h: 22 }],
      sinkingPlatforms: [],
      blocks: [
        { x: 280, y: 380, kind: 'q', reward: 'shield' }, { x: 1160, y: 225, kind: 'q', reward: 'triple' },
        { x: 2000, y: 225, kind: 'q', reward: 'ammo' }, { x: 2880, y: 380, kind: 'q', reward: 'heart' },
        { x: 4580, y: 380, kind: 'q', reward: 'shield' }, { x: 4622, y: 380, kind: 'q', reward: 'ammo' }
      ],
      springs: [{ x: 1320, y: 476 }, { x: 3980, y: 476 }, { x: 4960, y: 476 }],
      spikes: [], stalactites: [], pendulums: [], geysers: [], windZones: [], arrowTraps: [],
      lasers: [{ x: 660, y1: 365, y2: 500, period: 2.5, offset: 0 }, { x: 2280, y1: 365, y2: 500, period: 2.3, offset: 1.1 }, { x: 3740, y1: 365, y2: 500, period: 2.2, offset: 0.4 }],
      shockFloors: [
        { x: 1080, y: 492, w: 140, period: 2.8, offset: 0 },
        { x: 2060, y: 492, w: 140, period: 2.6, offset: 1.2 },
        { x: 3160, y: 492, w: 140, period: 2.5, offset: 0.5 }
      ],
      crystals: [{ x: 1840, y: 456, super: false }, { x: 4140, y: 179, super: true }, { x: 4810, y: 326, super: false }],
      starCoins: [{ x: 1500, y: 180 }, { x: 3890, y: 290 }, { x: 5340, y: 245 }],
      coins: [...coinRow(460, 320, 5), ...coinRow(1120, 305, 4), ...coinRow(1960, 305, 5), ...coinRow(2960, 450, 5), ...coinRow(4740, 330, 4)],
      monsters: [
        { kind: 'turret', x: 560, y: 456, minX: 560, maxX: 560, hp: 4, speed: 0 },
        { kind: 'drone', x: 1180, y: 280, minX: 960, maxX: 1480, hp: 4, speed: 155 },
        { kind: 'turret', x: 2020, y: 456, minX: 2020, maxX: 2020, hp: 5, speed: 0 },
        { kind: 'knight', x: 2860, y: 446, minX: 2740, maxX: 3080, hp: 5, speed: 140 },
        { kind: 'drone', x: 3900, y: 285, minX: 3760, maxX: 4220, hp: 4, speed: 160 },
        { kind: 'boss_mecha', bossName: 'MECHA OVERLORD X-9', x: 5480, y: 400, minX: 4860, maxX: 5860, hp: 26, speed: 155 }
      ]
    },

    /* ---------------- STAGE 10 (FINAL STAGE): SINGGASANA KOSMIK [FINAL BOSS 3 FASE!] ---------------- */
    {
      id: 10, name: 'Singgasana Kosmik', theme: 'cosmic', worldWidth: 6450, bossArenaX: 4520, isFinal: true,
      skyTop: '#03010d', skyMid: '#2e1065', skyBot: '#701a75',
      mtn1: '#4c1d95', mtn2: '#1e1b4b', groundTop: '#e879f9', groundBody: '#1e1b4b', pitType: 'void', weather: 'lightning',
      checkpoint: { x: 3060, y: 410 }, portal: { x: 6160, y: 372 },
      platforms: [
        { x: 0, y: 500, w: 720, h: 120 }, { x: 920, y: 500, w: 660, h: 120 },
        { x: 1780, y: 500, w: 660, h: 120 }, { x: 2740, y: 500, w: 720, h: 120 },
        { x: 3680, y: 500, w: 660, h: 120 },
        { x: 4540, y: 500, w: 1910, h: 120 },
        { x: 420, y: 360, w: 220, h: 24 }, { x: 1080, y: 340, w: 220, h: 24 },
        { x: 1380, y: 225, w: 220, h: 24 }, { x: 1940, y: 340, w: 240, h: 24 },
        { x: 3820, y: 335, w: 240, h: 24 }, { x: 4100, y: 220, w: 220, h: 24 },
        { x: 4780, y: 370, w: 220, h: 24 }, { x: 5260, y: 285, w: 260, h: 24 }, { x: 5720, y: 370, w: 220, h: 24 }
      ],
      movingPlatforms: [
        { x: 1600, y: 430, w: 120, h: 22, ax: 1600, ay: 430, bx: 1600, by: 285, speed: 1.9 },
        { x: 2480, y: 420, w: 120, h: 22, ax: 2470, ay: 420, bx: 2620, by: 345, speed: 2.0 },
        { x: 4360, y: 430, w: 120, h: 22, ax: 4360, ay: 430, bx: 4460, by: 345, speed: 2.0 }
      ],
      crumblingPlatforms: [{ x: 760, y: 440, w: 120, h: 22 }, { x: 3500, y: 435, w: 125, h: 22 }],
      sinkingPlatforms: [],
      blocks: [
        { x: 280, y: 380, kind: 'q', reward: 'triple' }, { x: 1140, y: 220, kind: 'q', reward: 'shield' },
        { x: 2000, y: 220, kind: 'q', reward: 'ammo' }, { x: 2920, y: 380, kind: 'q', reward: 'heart' },
        { x: 4620, y: 380, kind: 'q', reward: 'shield' }, { x: 4662, y: 380, kind: 'q', reward: 'heart' }, { x: 4704, y: 380, kind: 'q', reward: 'ammo' }
      ],
      springs: [{ x: 1300, y: 476 }, { x: 4020, y: 476 }, { x: 5020, y: 476 }, { x: 5580, y: 476 }],
      spikes: [{ x: 1420, y: 476, w: 64 }],
      stalactites: [{ x: 2120, y: 115 }, { x: 3920, y: 115 }],
      pendulums: [{ cx: 2060, cy: 185, len: 145, speed: 2.6, maxAng: 0.85 }],
      geysers: [],
      lasers: [{ x: 640, y1: 365, y2: 500, period: 2.4, offset: 0 }, { x: 3760, y1: 365, y2: 500, period: 2.3, offset: 0.7 }],
      windZones: [{ x: 760, y: 230, w: 120, h: 320, force: -960 }],
      shockFloors: [{ x: 3180, y: 492, w: 140, period: 2.4, offset: 0.4 }],
      arrowTraps: [],
      crystals: [{ x: 1860, y: 456, super: false }, { x: 4860, y: 326, super: true }, { x: 3720, y: 456, super: false }],
      starCoins: [{ x: 1480, y: 175 }, { x: 4200, y: 170 }, { x: 5390, y: 235 }],
      coins: [...coinRow(440, 320, 5), ...coinRow(1100, 300, 4), ...coinRow(1960, 300, 5), ...coinRow(3120, 450, 5), ...coinRow(4800, 330, 4), ...coinRow(5740, 330, 4)],
      monsters: [
        { kind: 'knight', x: 520, y: 446, minX: 360, maxX: 620, hp: 5, speed: 135 },
        { kind: 'void_eye', x: 1160, y: 270, minX: 940, maxX: 1460, hp: 4, speed: 150 },
        { kind: 'turret', x: 2040, y: 456, minX: 2040, maxX: 2040, hp: 5, speed: 0 },
        { kind: 'magma', x: 2920, y: 456, minX: 2780, maxX: 3120, hp: 5, speed: 140 },
        { kind: 'void_eye', x: 3920, y: 265, minX: 3760, maxX: 4260, hp: 5, speed: 155 },
        { kind: 'boss_final', bossName: 'RAJA PORTAL OBSIDIAN OMEGA', x: 5540, y: 392, minX: 4880, maxX: 5940, hp: 36, speed: 155 }
      ]
    }
  ];
};
