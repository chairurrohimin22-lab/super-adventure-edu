window.GB = window.GB || {};

GB.getStages1to5 = function () {
  const coinRow = GB.coinRow;

  return [
    /* ---------------- STAGE 1: LEMBAH ZAMRUD ---------------- */
    {
      id: 1, name: 'Lembah Zamrud', theme: 'emerald', worldWidth: 5500, bossArenaX: null, isFinal: false,
      skyTop: '#0284c7', skyMid: '#38bdf8', skyBot: '#bae6fd',
      mtn1: '#047857', mtn2: '#065f46', groundTop: '#22c55e', groundBody: '#78350f', pitType: 'water', weather: 'clouds',
      checkpoint: { x: 2740, y: 410 }, portal: { x: 5280, y: 408 },
      platforms: [
        { x: 0, y: 500, w: 900, h: 120 }, { x: 1010, y: 500, w: 680, h: 120 },
        { x: 1820, y: 500, w: 640, h: 120 }, { x: 2600, y: 500, w: 720, h: 120 },
        { x: 3480, y: 500, w: 720, h: 120 }, { x: 4350, y: 500, w: 1150, h: 120 },
        { x: 520, y: 380, w: 220, h: 24 }, { x: 1180, y: 370, w: 240, h: 24 },
        { x: 1470, y: 265, w: 220, h: 24 }, { x: 2040, y: 360, w: 200, h: 24 },
        { x: 3660, y: 360, w: 240, h: 24 }, { x: 3980, y: 245, w: 240, h: 24 },
        { x: 4820, y: 340, w: 240, h: 24 }
      ],
      movingPlatforms: [
        { x: 1700, y: 440, w: 110, h: 22, ax: 1700, ay: 440, bx: 1700, by: 310, speed: 1.4 },
        { x: 3340, y: 440, w: 120, h: 22, ax: 3330, ay: 440, bx: 3450, by: 350, speed: 1.5 }
      ],
      crumblingPlatforms: [{ x: 2480, y: 445, w: 105, h: 22 }, { x: 4220, y: 430, w: 110, h: 22 }],
      sinkingPlatforms: [],
      blocks: [
        { x: 340, y: 380, kind: 'q', reward: 'ammo' }, { x: 382, y: 380, kind: 'brick' }, { x: 424, y: 380, kind: 'q', reward: 'shield' },
        { x: 1240, y: 250, kind: 'q', reward: 'triple' }, { x: 2820, y: 380, kind: 'q', reward: 'speed' },
        { x: 3740, y: 240, kind: 'q', reward: 'heart' }, { x: 4900, y: 220, kind: 'q', reward: 'ammo' }
      ],
      springs: [{ x: 1380, y: 476 }, { x: 3900, y: 476 }, { x: 4740, y: 476 }],
      spikes: [{ x: 1520, y: 476, w: 64 }, { x: 2720, y: 476, w: 64 }],
      stalactites: [], pendulums: [], geysers: [], lasers: [], windZones: [], shockFloors: [], arrowTraps: [],
      crystals: [{ x: 1920, y: 456, super: false }, { x: 3560, y: 456, super: false }, { x: 5060, y: 456, super: false }],
      starCoins: [{ x: 1580, y: 215 }, { x: 4100, y: 195 }, { x: 4940, y: 290 }],
      coins: [...coinRow(540, 340, 5), ...coinRow(1200, 330, 5), ...coinRow(2060, 320, 4), ...coinRow(3060, 450, 5), ...coinRow(4480, 450, 5)],
      monsters: [
        { kind: 'slime', x: 640, y: 462, minX: 480, maxX: 840, hp: 2, speed: 95 },
        { kind: 'spiky', x: 1220, y: 462, minX: 1050, maxX: 1460, hp: 2, speed: 90 },
        { kind: 'bat', x: 2100, y: 310, minX: 1900, maxX: 2360, hp: 2, speed: 125 },
        { kind: 'slime', x: 3140, y: 462, minX: 2980, maxX: 3280, hp: 2, speed: 105 },
        { kind: 'goblin', x: 3820, y: 454, minX: 3820, maxX: 3820, hp: 3, speed: 0 },
        { kind: 'bat', x: 4660, y: 320, minX: 4440, maxX: 4900, hp: 2, speed: 130 }
      ]
    },

    /* ---------------- STAGE 2: NGARAI SENJA ---------------- */
    {
      id: 2, name: 'Ngarai Senja', theme: 'sunset', worldWidth: 5700, bossArenaX: null, isFinal: false,
      skyTop: '#311042', skyMid: '#9d174d', skyBot: '#f97316',
      mtn1: '#581c87', mtn2: '#431407', groundTop: '#f59e0b', groundBody: '#451a03', pitType: 'canyon', weather: 'stars',
      checkpoint: { x: 2860, y: 410 }, portal: { x: 5460, y: 408 },
      platforms: [
        { x: 0, y: 500, w: 780, h: 120 }, { x: 920, y: 500, w: 680, h: 120 },
        { x: 1740, y: 500, w: 640, h: 120 }, { x: 2640, y: 500, w: 720, h: 120 },
        { x: 3540, y: 500, w: 700, h: 120 }, { x: 4420, y: 500, w: 1280, h: 120 },
        { x: 460, y: 370, w: 220, h: 24 }, { x: 1080, y: 350, w: 220, h: 24 },
        { x: 1380, y: 240, w: 220, h: 24 }, { x: 1920, y: 350, w: 240, h: 24 },
        { x: 3700, y: 350, w: 220, h: 24 }, { x: 3980, y: 235, w: 240, h: 24 },
        { x: 4920, y: 335, w: 240, h: 24 }
      ],
      movingPlatforms: [
        { x: 1600, y: 440, w: 115, h: 22, ax: 1600, ay: 440, bx: 1600, by: 300, speed: 1.6 },
        { x: 2400, y: 420, w: 115, h: 22, ax: 2390, ay: 420, bx: 2520, by: 350, speed: 1.7 }
      ],
      crumblingPlatforms: [{ x: 795, y: 440, w: 105, h: 22 }, { x: 3390, y: 430, w: 115, h: 22 }, { x: 4270, y: 430, w: 115, h: 22 }],
      sinkingPlatforms: [],
      blocks: [
        { x: 300, y: 380, kind: 'q', reward: 'shield' }, { x: 1140, y: 230, kind: 'q', reward: 'triple' },
        { x: 1980, y: 230, kind: 'q', reward: 'ammo' }, { x: 2800, y: 380, kind: 'q', reward: 'heart' },
        { x: 3760, y: 230, kind: 'q', reward: 'speed' }, { x: 5000, y: 215, kind: 'q', reward: 'triple' }
      ],
      springs: [{ x: 1300, y: 476 }, { x: 3900, y: 476 }, { x: 4840, y: 476 }],
      spikes: [{ x: 1420, y: 476, w: 64 }, { x: 2160, y: 476, w: 64 }],
      stalactites: [],
      pendulums: [{ cx: 2040, cy: 190, len: 140, speed: 2.1, maxAng: 0.75 }, { cx: 4680, cy: 200, len: 150, speed: 2.3, maxAng: 0.8 }],
      geysers: [], lasers: [], windZones: [], shockFloors: [], arrowTraps: [],
      crystals: [{ x: 1820, y: 456, super: false }, { x: 3620, y: 456, super: false }, { x: 5240, y: 456, super: false }],
      starCoins: [{ x: 1480, y: 190 }, { x: 4100, y: 185 }, { x: 5040, y: 285 }],
      coins: [...coinRow(480, 330, 5), ...coinRow(1100, 310, 4), ...coinRow(1950, 310, 5), ...coinRow(3080, 450, 5), ...coinRow(4520, 450, 5)],
      monsters: [
        { kind: 'spiky', x: 540, y: 462, minX: 400, maxX: 720, hp: 2, speed: 105 },
        { kind: 'bat', x: 1120, y: 290, minX: 960, maxX: 1360, hp: 2, speed: 135 },
        { kind: 'goblin', x: 2040, y: 454, minX: 2040, maxX: 2040, hp: 3, speed: 0 },
        { kind: 'spiky', x: 3760, y: 462, minX: 3600, maxX: 4060, hp: 3, speed: 115 },
        { kind: 'goblin', x: 4800, y: 454, minX: 4800, maxX: 4800, hp: 3, speed: 0 },
        { kind: 'bat', x: 5180, y: 310, minX: 4960, maxX: 5380, hp: 3, speed: 145 }
      ]
    },

    /* ---------------- STAGE 3: PUNCAK KRISTAL ES [BOS #1: KAISAR FROST GOLEM] ---------------- */
    {
      id: 3, name: 'Puncak Kristal Es', theme: 'ice', worldWidth: 6150, bossArenaX: 4380, isFinal: false,
      skyTop: '#082f49', skyMid: '#0e7490', skyBot: '#a5f3fc',
      mtn1: '#155e75', mtn2: '#0c4a6e', groundTop: '#67e8f9', groundBody: '#164e63', pitType: 'water', weather: 'snow',
      checkpoint: { x: 2940, y: 410 }, portal: { x: 5940, y: 408 },
      platforms: [
        { x: 0, y: 500, w: 820, h: 120, surface: 'ice' }, { x: 960, y: 500, w: 680, h: 120, surface: 'ice' },
        { x: 1780, y: 500, w: 660, h: 120, surface: 'ice' }, { x: 2660, y: 500, w: 720, h: 120, surface: 'ice' },
        { x: 3560, y: 500, w: 700, h: 120, surface: 'ice' },
        { x: 4420, y: 500, w: 1730, h: 120, surface: 'ice' },
        { x: 480, y: 370, w: 230, h: 24, surface: 'ice' }, { x: 1120, y: 350, w: 240, h: 24, surface: 'ice' },
        { x: 1420, y: 240, w: 220, h: 24 }, { x: 1960, y: 350, w: 240, h: 24, surface: 'ice' },
        { x: 3720, y: 345, w: 240, h: 24, surface: 'ice' }, { x: 4040, y: 230, w: 220, h: 24 },
        { x: 4680, y: 370, w: 200, h: 24 }, { x: 5160, y: 300, w: 220, h: 24 }, { x: 5560, y: 370, w: 200, h: 24 }
      ],
      movingPlatforms: [
        { x: 1640, y: 440, w: 115, h: 22, ax: 1640, ay: 440, bx: 1640, by: 295, speed: 1.6 },
        { x: 2460, y: 420, w: 115, h: 22, ax: 2450, ay: 420, bx: 2560, by: 360, speed: 1.7 }
      ],
      crumblingPlatforms: [{ x: 835, y: 440, w: 105, h: 22 }, { x: 3410, y: 430, w: 115, h: 22 }, { x: 4280, y: 430, w: 115, h: 22 }],
      sinkingPlatforms: [],
      blocks: [
        { x: 320, y: 380, kind: 'q', reward: 'shield' }, { x: 1180, y: 230, kind: 'q', reward: 'triple' },
        { x: 2020, y: 230, kind: 'q', reward: 'ammo' }, { x: 2840, y: 380, kind: 'q', reward: 'heart' },
        { x: 3800, y: 225, kind: 'q', reward: 'ammo' }, { x: 4540, y: 380, kind: 'q', reward: 'shield' }
      ],
      springs: [{ x: 1340, y: 476 }, { x: 3940, y: 476 }, { x: 4920, y: 476 }],
      spikes: [{ x: 2240, y: 476, w: 64 }],
      stalactites: [
        { x: 640, y: 120 }, { x: 1240, y: 120 }, { x: 2100, y: 120 },
        { x: 3180, y: 120 }, { x: 3860, y: 120 }
      ],
      pendulums: [], geysers: [], lasers: [], windZones: [], shockFloors: [], arrowTraps: [],
      crystals: [{ x: 1840, y: 456, super: false }, { x: 3640, y: 456, super: false }, { x: 4760, y: 326, super: false }],
      starCoins: [{ x: 1520, y: 190 }, { x: 4140, y: 180 }, { x: 5270, y: 250 }],
      coins: [...coinRow(500, 330, 5), ...coinRow(1140, 310, 4), ...coinRow(1980, 310, 5), ...coinRow(3080, 450, 5), ...coinRow(4700, 330, 4)],
      monsters: [
        { kind: 'icegolem', x: 560, y: 446, minX: 400, maxX: 760, hp: 4, speed: 80 },
        { kind: 'bat', x: 1180, y: 285, minX: 980, maxX: 1400, hp: 3, speed: 140 },
        { kind: 'icegolem', x: 2040, y: 446, minX: 1840, maxX: 2200, hp: 4, speed: 85 },
        { kind: 'spiky', x: 3740, y: 462, minX: 3600, maxX: 4080, hp: 3, speed: 120 },
        { kind: 'boss_frost', bossName: 'KAISAR FROST GOLEM', x: 5420, y: 406, minX: 4820, maxX: 5780, hp: 18, speed: 115 }
      ]
    },

    /* ---------------- STAGE 4: KAWAH VULKANIK (MULAI 1 KRISTAL SUPER!) ---------------- */
    {
      id: 4, name: 'Kawah Vulkanik', theme: 'volcano', worldWidth: 5900, bossArenaX: null, isFinal: false,
      skyTop: '#1c0606', skyMid: '#7f1d1d', skyBot: '#ea580c',
      mtn1: '#450a0a', mtn2: '#290707', groundTop: '#f97316', groundBody: '#271212', pitType: 'lava', weather: 'embers',
      checkpoint: { x: 2980, y: 410 }, portal: { x: 5660, y: 408 },
      platforms: [
        { x: 0, y: 500, w: 760, h: 120 }, { x: 920, y: 500, w: 680, h: 120, surface: 'conveyor', beltSpeed: 115 },
        { x: 1760, y: 500, w: 660, h: 120 }, { x: 2680, y: 500, w: 720, h: 120, surface: 'conveyor', beltSpeed: -115 },
        { x: 3580, y: 500, w: 700, h: 120 }, { x: 4480, y: 500, w: 1420, h: 120 },
        { x: 440, y: 365, w: 220, h: 24 }, { x: 1100, y: 350, w: 220, h: 24 },
        { x: 1400, y: 235, w: 220, h: 24 }, { x: 1940, y: 350, w: 240, h: 24 },
        { x: 3740, y: 345, w: 240, h: 24 }, { x: 4040, y: 230, w: 220, h: 24 },
        { x: 5040, y: 335, w: 240, h: 24 }
      ],
      movingPlatforms: [
        { x: 1620, y: 440, w: 115, h: 22, ax: 1620, ay: 440, bx: 1620, by: 295, speed: 1.7 },
        { x: 2440, y: 420, w: 120, h: 22, ax: 2430, ay: 420, bx: 2560, by: 355, speed: 1.8 }
      ],
      crumblingPlatforms: [{ x: 785, y: 440, w: 110, h: 22 }, { x: 3430, y: 430, w: 115, h: 22 }, { x: 4320, y: 430, w: 115, h: 22 }],
      sinkingPlatforms: [],
      blocks: [
        { x: 290, y: 380, kind: 'q', reward: 'triple' }, { x: 1160, y: 230, kind: 'q', reward: 'shield' },
        { x: 2000, y: 230, kind: 'q', reward: 'ammo' }, { x: 2880, y: 380, kind: 'q', reward: 'heart' },
        { x: 3820, y: 225, kind: 'q', reward: 'speed' }, { x: 5120, y: 215, kind: 'q', reward: 'triple' }
      ],
      springs: [{ x: 1320, y: 476 }, { x: 3960, y: 476 }, { x: 4940, y: 476 }],
      spikes: [{ x: 2220, y: 476, w: 64 }],
      stalactites: [],
      pendulums: [{ cx: 2060, cy: 190, len: 145, speed: 2.3, maxAng: 0.8 }, { cx: 4740, cy: 190, len: 150, speed: 2.5, maxAng: 0.85 }],
      geysers: [{ x: 840, period: 3.2, offset: 0 }, { x: 1680, period: 3.0, offset: 1.2 }, { x: 3490, period: 3.1, offset: 0.6 }, { x: 4380, period: 2.9, offset: 1.5 }],
      lasers: [], windZones: [], shockFloors: [], arrowTraps: [],
      crystals: [{ x: 1840, y: 456, super: false }, { x: 4120, y: 184, super: true }, { x: 5380, y: 456, super: false }],
      starCoins: [{ x: 1500, y: 185 }, { x: 3860, y: 295 }, { x: 5160, y: 285 }],
      coins: [...coinRow(460, 325, 5), ...coinRow(1120, 310, 4), ...coinRow(1960, 310, 5), ...coinRow(3120, 450, 5), ...coinRow(4580, 450, 5)],
      monsters: [
        { kind: 'magma', x: 540, y: 456, minX: 380, maxX: 700, hp: 3, speed: 120 },
        { kind: 'bat', x: 1180, y: 285, minX: 960, maxX: 1420, hp: 3, speed: 145 },
        { kind: 'magma', x: 2040, y: 456, minX: 1820, maxX: 2200, hp: 3, speed: 130 },
        { kind: 'goblin', x: 3780, y: 454, minX: 3780, maxX: 3780, hp: 4, speed: 0 },
        { kind: 'magma', x: 4820, y: 456, minX: 4600, maxX: 5080, hp: 4, speed: 135 },
        { kind: 'knight', x: 5240, y: 446, minX: 5040, maxX: 5500, hp: 5, speed: 125 }
      ]
    },

    /* ---------------- STAGE 5: BENTENG OBSIDIAN ---------------- */
    {
      id: 5, name: 'Benteng Obsidian', theme: 'obsidian', worldWidth: 5900, bossArenaX: null, isFinal: false,
      skyTop: '#050614', skyMid: '#1e1038', skyBot: '#4c0519',
      mtn1: '#1e1b4b', mtn2: '#0f172a', groundTop: '#38bdf8', groundBody: '#1e293b', pitType: 'lava', weather: 'lightning',
      checkpoint: { x: 2980, y: 410 }, portal: { x: 5660, y: 408 },
      platforms: [
        { x: 0, y: 500, w: 720, h: 120 }, { x: 880, y: 500, w: 660, h: 120 },
        { x: 1700, y: 500, w: 660, h: 120 }, { x: 2680, y: 500, w: 720, h: 120 },
        { x: 3600, y: 500, w: 680, h: 120 }, { x: 4480, y: 500, w: 1420, h: 120 },
        { x: 420, y: 365, w: 220, h: 24 }, { x: 1060, y: 350, w: 220, h: 24 },
        { x: 1360, y: 235, w: 220, h: 24 }, { x: 1880, y: 350, w: 240, h: 24 },
        { x: 3760, y: 340, w: 240, h: 24 }, { x: 4040, y: 225, w: 220, h: 24 },
        { x: 4860, y: 345, w: 240, h: 24 }
      ],
      movingPlatforms: [
        { x: 1550, y: 440, w: 115, h: 22, ax: 1550, ay: 440, bx: 1550, by: 290, speed: 1.7 },
        { x: 2390, y: 420, w: 120, h: 22, ax: 2380, ay: 420, bx: 2540, by: 360, speed: 1.8 },
        { x: 4300, y: 440, w: 120, h: 22, ax: 4300, ay: 440, bx: 4400, by: 360, speed: 1.9 }
      ],
      crumblingPlatforms: [{ x: 745, y: 440, w: 110, h: 22 }, { x: 3440, y: 435, w: 120, h: 22 }],
      sinkingPlatforms: [],
      blocks: [
        { x: 280, y: 380, kind: 'q', reward: 'triple' }, { x: 1120, y: 230, kind: 'q', reward: 'shield' },
        { x: 1940, y: 230, kind: 'q', reward: 'ammo' }, { x: 2860, y: 380, kind: 'q', reward: 'heart' },
        { x: 3840, y: 220, kind: 'q', reward: 'triple' }, { x: 4940, y: 225, kind: 'q', reward: 'shield' }
      ],
      springs: [{ x: 1280, y: 476 }, { x: 3960, y: 476 }, { x: 4760, y: 476 }],
      spikes: [{ x: 1400, y: 476, w: 64 }],
      stalactites: [],
      pendulums: [{ cx: 2040, cy: 190, len: 145, speed: 2.5, maxAng: 0.85 }],
      geysers: [],
      lasers: [{ x: 640, y1: 370, y2: 500, period: 2.8, offset: 0 }, { x: 2240, y1: 370, y2: 500, period: 2.6, offset: 1.2 }, { x: 3720, y1: 370, y2: 500, period: 2.5, offset: 0.5 }, { x: 5160, y1: 370, y2: 500, period: 2.4, offset: 0.9 }],
      windZones: [], shockFloors: [], arrowTraps: [],
      crystals: [{ x: 1780, y: 456, super: false }, { x: 4130, y: 179, super: true }, { x: 5400, y: 456, super: false }],
      starCoins: [{ x: 1460, y: 185 }, { x: 3880, y: 290 }, { x: 4980, y: 295 }],
      coins: [...coinRow(440, 325, 5), ...coinRow(1080, 310, 4), ...coinRow(1900, 310, 5), ...coinRow(3160, 450, 5), ...coinRow(4600, 450, 5)],
      monsters: [
        { kind: 'knight', x: 520, y: 446, minX: 360, maxX: 620, hp: 4, speed: 120 },
        { kind: 'bat', x: 1120, y: 285, minX: 940, maxX: 1360, hp: 3, speed: 150 },
        { kind: 'goblin', x: 2020, y: 454, minX: 2020, maxX: 2020, hp: 4, speed: 0 },
        { kind: 'knight', x: 2880, y: 446, minX: 2720, maxX: 3040, hp: 5, speed: 130 },
        { kind: 'magma', x: 3860, y: 456, minX: 3750, maxX: 4160, hp: 4, speed: 135 },
        { kind: 'knight', x: 5260, y: 446, minX: 5200, maxX: 5540, hp: 5, speed: 135 }
      ]
    }
  ];
};
