window.GB = window.GB || {};

(function (GB) {
  'use strict';

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;

  if (ctx && typeof ctx.roundRect !== 'function') {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      const rad = Array.isArray(r) ? r[0] : (r || 0);
      this.beginPath();
      this.moveTo(x + rad, y);
      this.arcTo(x + w, y, x + w, y + h, rad);
      this.arcTo(x + w, y + h, x, y + h, rad);
      this.arcTo(x, y + h, x, y, rad);
      this.arcTo(x, y, x + w, y, rad);
      this.closePath();
      return this;
    };
  }

  GB.canvas = canvas;
  GB.ctx = ctx;
  GB.ZONES = GB.buildAllZones();

  GB.gameState = {
    running: false, paused: false,
    zoneIndex: 0, startTimeMs: 0,
    score: 0, kills: 0, starsTotal: 0, starsInZone: 0,
    correctCount: 0, wrongCount: 0, streak: 0,
    sessionMaxAmmoBonus: 0,
    shakeTime: 0, cameraX: 0, time: 0, lightningFlash: 0,
    bossMusicActive: false, bossBarVisible: false, starMusicActive: false,
    student: { name: '', kelas: '', nipd: '' },
    respawn: { x: 90, y: 420 }, checkpointReached: false,
    player: null,
    platforms: [], movingPlatforms: [], crumblingPlatforms: [], sinkingPlatforms: [],
    blocks: [], springs: [], spikes: [], crystals: [],
    stalactites: [], pendulums: [], geysers: [], lasers: [], windZones: [], shockFloors: [], arrowTraps: [],
    starCoins: [], coins: [], powerups: [],
    monsters: [], projectiles: [], enemyProjectiles: [], laserBeams: [],
    particles: [], weatherParticles: [], floatingTexts: [], afterimages: [],
    portal: null, lastResultPayload: null
  };

  GB.keys = { left: false, right: false, jumpHeld: false };

  GB.resizeCanvas = function () {
    const wrap = document.getElementById('canvas-wrapper');
    if (!wrap || !GB.canvas) return;
    const r = wrap.getBoundingClientRect();
    GB.canvas.width = Math.max(300, Math.floor(r.width));
    GB.canvas.height = Math.max(200, Math.floor(r.height));
  };
  window.addEventListener('resize', GB.resizeCanvas);
  window.addEventListener('orientationchange', () => setTimeout(GB.resizeCanvas, 200));

  GB.getEffectiveMaxAmmo = function () {
    return (Number(GB.appData.settings.maxAmmo) || 30) + (GB.gameState.sessionMaxAmmoBonus || 0);
  };

  GB.addAmmo = function (amount) {
    if (!GB.gameState.player || GB.appData.settings.unlimitedAmmo) return;
    const p = GB.gameState.player;
    if (GB.appData.settings.uncappedAmmo) p.ammo += amount;
    else p.ammo = Math.min(GB.getEffectiveMaxAmmo(), p.ammo + amount);
    GB.updateHUD();
  };

  GB.addFloatingText = function (x, y, text, color = '#fde047') {
    GB.gameState.floatingTexts.push({ x, y, text, color, life: 1.15, vy: -54 });
  };

  GB.spawnParticles = function (x, y, color, count = 12, speed = 190) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = (0.3 + Math.random() * 0.8) * speed;
      GB.gameState.particles.push({
        x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 50,
        size: 3 + Math.random() * 4.5, life: 0.4 + Math.random() * 0.35, maxLife: 0.75, color
      });
    }
  };

  GB.isBossKind = function (kind) {
    return typeof kind === 'string' && kind.startsWith('boss');
  };

  GB.rectsOverlap = function (a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  };

  GB.loadZone = function (idx, isResuming = false) {
    GB.ZONES = GB.buildAllZones();
    const z = GB.ZONES[idx];
    const gs = GB.gameState;

    gs.zoneIndex = idx;
    gs.cameraX = 0;
    gs.starsInZone = 0;
    gs.checkpointReached = false;
    gs.bossMusicActive = false;
    gs.bossBarVisible = false;
    gs.starMusicActive = false;
    gs.respawn = { x: 90, y: 420 };

    gs.platforms = z.platforms.map(p => ({ ...p }));
    gs.movingPlatforms = z.movingPlatforms.map(m => ({ ...m, t: 0, prevX: m.x, prevY: m.y, dx: 0, dy: 0 }));
    gs.crumblingPlatforms = z.crumblingPlatforms.map(c => ({ ...c, state: 'idle', timer: 0 }));
    gs.sinkingPlatforms = (z.sinkingPlatforms || []).map(s => ({ ...s, startY: s.y, standing: false, dy: 0 }));
    gs.blocks = z.blocks.map(b => ({ ...b, w: 40, h: 40, used: false, broken: false, bumpY: 0 }));
    gs.springs = z.springs.map(s => ({ ...s, w: 36, h: 24, anim: 0 }));
    gs.spikes = z.spikes.map(s => ({ ...s, h: 24 }));
    gs.stalactites = z.stalactites.map(st => ({ ...st, startY: st.y, vy: 0, state: 'idle', timer: 0 }));
    gs.pendulums = z.pendulums.map(pn => ({ ...pn, bx: pn.cx, by: pn.cy + pn.len }));
    gs.geysers = z.geysers.map(g => ({ ...g, active: false, height: 0 }));
    gs.lasers = z.lasers.map(ls => ({ ...ls, active: false }));
    gs.windZones = (z.windZones || []).map(w => ({ ...w }));
    gs.shockFloors = (z.shockFloors || []).map(sf => ({ ...sf, active: false, warning: false }));
    gs.arrowTraps = (z.arrowTraps || []).map(at => ({ ...at }));
    gs.crystals = z.crystals.map(c => ({ ...c, w: c.super ? 36 : 28, h: c.super ? 48 : 40, used: false }));
    gs.starCoins = z.starCoins.map(s => ({ ...s, collected: false }));
    gs.coins = z.coins.map(c => ({ ...c }));
    gs.powerups = [];
    gs.projectiles = [];
    gs.enemyProjectiles = [];
    gs.laserBeams = [];
    gs.particles = [];
    gs.floatingTexts = [];
    gs.afterimages = [];
    gs.portal = {
      ...z.portal,
      w: z.isFinal ? 106 : 72,
      h: z.isFinal ? 128 : 92,
      isFinal: Boolean(z.isFinal),
      closed: false
    };

    gs.weatherParticles = Array.from({ length: 46 }, () => ({
      x: Math.random() * 1200, y: Math.random() * GB.BASE_HEIGHT,
      r: 1.5 + Math.random() * 3, spd: 35 + Math.random() * 70
    }));

    gs.monsters = z.monsters.map(m => {
      const isBoss = GB.isBossKind(m.kind);
      const isFinalBoss = m.kind === 'boss_final';
      const isBig = ['icegolem', 'knight', 'mummy', 'turret'].includes(m.kind);
      return {
        ...m,
        w: isFinalBoss ? 96 : (isBoss ? 86 : (isBig ? 46 : (m.kind === 'goblin' ? 40 : 38))),
        h: isFinalBoss ? 108 : (isBoss ? 96 : (isBig ? 54 : (m.kind === 'goblin' ? 46 : 38))),
        maxHp: m.hp, displayHp: m.hp,
        dir: -1, flash: 0, knockVx: 0, alive: true,
        hpBarTimer: 0,
        baseY: m.y, phase: Math.random() * 6,
        bossPhase: 1, enraged: false,
        shootTimer: isBoss ? 2.0 : (['goblin', 'frog', 'drone', 'turret', 'void_eye'].includes(m.kind) ? 2.2 : 999),
        jumpTimer: isBoss ? 3.2 : (m.kind === 'frog' ? 1.8 : 999),
        vy: 0, shieldTimer: 0, starHitCd: 0
      };
    });

    const cfgStartHp = Math.max(1, Math.min(10, Number(GB.appData.settings.startHearts) || 3));
    const cfgMaxHp = Math.max(cfgStartHp, Math.min(10, Number(GB.appData.settings.maxHearts) || 5));
    const prevMaxHp = gs.player ? gs.player.maxHp : cfgMaxHp;
    const prevHp = gs.player ? Math.min(prevMaxHp, Math.max(Math.min(2, cfgStartHp), gs.player.hp)) : cfgStartHp;
    const prevShield = gs.player ? gs.player.shield : false;
    const startAmmo = Number(GB.appData.settings.startAmmo) || 15;
    const prevAmmo = gs.player ? Math.max(startAmmo, gs.player.ammo) : startAmmo;

    gs.player = {
      x: 90, y: 420, w: 34, h: 48,
      vx: 0, vy: 0, facing: 1,
      onGround: false, onIce: false, onQuicksand: false, jumpsLeft: 2,
      coyoteTimer: 0, jumpBufferTimer: 0,
      dashTimer: 0, dashCooldown: 0,
      hp: prevHp, maxHp: prevMaxHp, shield: prevShield,
      doubleTimer: 0, tripleTimer: 0, laserTimer: 0,
      superShieldTimer: 0, overchargeTimer: 0, speedTimer: 0,
      ammo: prevAmmo,
      invuln: 0, shootCooldown: 0, muzzleFlash: 0,
      walkFrame: 0, scaleX: 1, scaleY: 1, stompChain: 0
    };

    GB.SoundEngine.startBgm(idx);
    GB.updateHUD();
    if (!isResuming) {
      if (typeof GB.saveGameSession === 'function' && (idx > 0 || gs.score > 0 || gs.correctCount > 0)) {
        GB.saveGameSession('stage');
      }
      GB.showToast(`Memasuki Stage ${z.id}/10: ${z.name}${z.bossArenaX ? ' (Ada Bos!)' : ''}`, 'info');
    }
  };

  GB.startNewGame = function () {
    const name = document.getElementById('input-student-name').value.trim();
    const kelas = document.getElementById('input-student-class').value.trim();
    const nipd = document.getElementById('input-student-nipd').value.trim();
    if (!name || !kelas) {
      GB.showToast('Isi Nama Lengkap dan Kelas terlebih dahulu!', 'warn');
      return;
    }
    if (typeof GB.clearGameSession === 'function') GB.clearGameSession();

    const gs = GB.gameState;
    gs.student = { name, kelas, nipd: nipd || '-' };
    gs.score = 0; gs.kills = 0; gs.starsTotal = 0;
    gs.correctCount = 0; gs.wrongCount = 0; gs.streak = 0;
    gs.sessionMaxAmmoBonus = 0;
    gs.startTimeMs = Date.now();
    gs.player = null;
    gs.running = true; gs.paused = false;

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('end-modal').classList.add('hidden');
    document.getElementById('stage-clear-modal').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');

    GB.SoundEngine.init();
    GB.resizeCanvas();
    const startZ = Math.max(0, Math.min(GB.TOTAL_STAGES - 1, Number(GB.appData.settings.startZone) || 0));
    GB.loadZone(startZ);
  };

  GB.updateHUD = function () {
    const gs = GB.gameState;
    if (!gs.player) return;
    const p = gs.player;
    const z = GB.ZONES[gs.zoneIndex];

    const hpEl = document.getElementById('hud-hp');
    if (p.maxHp <= 6) {
      let hearts = '';
      for (let i = 0; i < p.maxHp; i++) hearts += i < p.hp ? '❤️' : '🖤';
      hpEl.textContent = hearts;
    } else {
      hpEl.textContent = `❤️ ${p.hp}/${p.maxHp}`;
    }

    const shieldIcon = document.getElementById('hud-shield-icon');
    shieldIcon.classList.toggle('hidden', !p.shield && p.superShieldTimer <= 0);
    shieldIcon.textContent = p.superShieldTimer > 0 ? '🌟' : '🛡️';

    let ammoLabel = `${p.ammo}`;
    if (GB.appData.settings.unlimitedAmmo) ammoLabel = '∞';
    else if (!GB.appData.settings.uncappedAmmo) ammoLabel = `${p.ammo}/${GB.getEffectiveMaxAmmo()}`;
    document.getElementById('hud-ammo-text').textContent = ammoLabel;

    document.getElementById('hud-score').textContent = gs.score;
    document.getElementById('hud-stars').textContent = `${gs.starsInZone}/3`;

    const pwBadge = document.getElementById('hud-power-badge');
    const buffs = [];
    if (p.superShieldTimer > 0) buffs.push(`🌟 SUPER STAR ${Math.ceil(p.superShieldTimer)}s`);
    if (p.laserTimer > 0) buffs.push(`⚡ LASER ${Math.ceil(p.laserTimer)}s`);
    if (p.overchargeTimer > 0) buffs.push(`💥 OVERCHARGE ${Math.ceil(p.overchargeTimer)}s`);
    if (p.tripleTimer > 0) buffs.push(`🔥 TRIPLE ${Math.ceil(p.tripleTimer)}s`);
    else if (p.doubleTimer > 0) buffs.push(`⚔️ DOUBLE ${Math.ceil(p.doubleTimer)}s`);
    if (p.speedTimer > 0) buffs.push(`💨 TURBO ${Math.ceil(p.speedTimer)}s`);

    if (buffs.length > 0) {
      pwBadge.textContent = buffs[0];
      pwBadge.className = p.superShieldTimer > 0
        ? 'px-2 py-1 rounded-xl bg-gradient-to-r from-amber-500/40 via-fuchsia-500/40 to-cyan-500/40 border border-amber-300 text-amber-100 text-[10px] sm:text-[11px] font-extrabold animate-pulse'
        : 'px-2 py-1 rounded-xl bg-fuchsia-500/25 border border-fuchsia-400/60 text-fuchsia-200 text-[10px] sm:text-[11px] font-extrabold animate-pulse';
      pwBadge.classList.remove('hidden');
    } else {
      pwBadge.classList.add('hidden');
    }

    const pct = Math.max(0, Math.min(100, Math.round((p.x / (z.worldWidth - 200)) * 100)));
    document.getElementById('hud-zone-label').textContent = `S${z.id}/10: ${z.name}`;
    document.getElementById('hud-progress-fill').style.width = `${pct}%`;
    document.getElementById('hud-hero-marker').style.left = `${pct}%`;
    document.getElementById('hud-percent').textContent = `${pct}%`;
    document.getElementById('hud-cp-marker').textContent = gs.checkpointReached ? '🏁' : '🚩';
    document.getElementById('hud-end-marker').textContent = z.isFinal ? '👑' : (z.bossArenaX ? '👹' : '🌀');
  };

  GB.requestJump = function () {
    const gs = GB.gameState;
    if (!gs.running || gs.paused || !gs.player) return;
    gs.player.jumpBufferTimer = 0.12;
    GB.keys.jumpHeld = true;
  };

  GB.releaseJump = function () {
    GB.keys.jumpHeld = false;
    if (GB.gameState.player && GB.gameState.player.vy < -220) {
      GB.gameState.player.vy *= 0.55;
    }
  };

  GB.executeJump = function () {
    const p = GB.gameState.player;
    const hero = GB.HEROES[GB.selectedHeroId];
    const jumpMult = p.onQuicksand ? 0.78 : 1;
    if (p.coyoteTimer > 0) {
      p.vy = -595 * jumpMult; p.onGround = false; p.coyoteTimer = 0; p.jumpsLeft = 1;
      p.scaleX = 0.82; p.scaleY = 1.22;
      GB.SoundEngine.jump();
      GB.spawnParticles(p.x + p.w / 2, p.y + p.h, '#cbd5e1', 7, 100);
      return true;
    } else if (p.jumpsLeft > 0) {
      p.vy = -545 * jumpMult; p.jumpsLeft--;
      p.scaleX = 0.84; p.scaleY = 1.2;
      GB.SoundEngine.doubleJump();
      GB.spawnParticles(p.x + p.w / 2, p.y + p.h, hero.accent, 12, 160);
      return true;
    }
    return false;
  };

  GB.triggerDash = function () {
    const gs = GB.gameState;
    if (!gs.running || gs.paused || !gs.player) return;
    const p = gs.player;
    if (p.dashCooldown > 0) return;
    p.dashTimer = 0.17; p.dashCooldown = 0.72; p.vy = 0;
    GB.SoundEngine.dash();
    GB.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, GB.HEROES[GB.selectedHeroId].accent, 10, 180);
  };

  GB.hitMonster = function (m, dmg, knockDir = 1, hitColor = '#38bdf8') {
    if (!m.alive) return;
    if (m.shieldTimer > 0) {
      GB.SoundEngine.bump();
      GB.addFloatingText(m.x + m.w / 2, m.y - 6, 'PERISAI!', '#94a3b8');
      return;
    }
    m.hp -= dmg;
    m.flash = 0.12;
    m.hpBarTimer = 4.5;
    if (!GB.isBossKind(m.kind) && m.kind !== 'turret') m.knockVx = knockDir * 140;
    GB.SoundEngine.hit();
    GB.spawnParticles(m.x + m.w / 2, m.y + m.h / 2, hitColor, 10, 170);
    if (m.hp <= 0) GB.killMonster(m);
  };

  GB.shootPulse = function () {
    const gs = GB.gameState;
    if (!gs.running || gs.paused || !gs.player) return;
    const p = gs.player;
    if (p.shootCooldown > 0) return;
    if (!GB.appData.settings.unlimitedAmmo && p.ammo <= 0) {
      GB.showToast('Peluru habis! Jawab kuis untuk isi peluru.', 'warn');
      if (typeof GB.openQuiz === 'function') GB.openQuiz('refill');
      return;
    }
    if (!GB.appData.settings.unlimitedAmmo) p.ammo--;
    const hero = GB.HEROES[GB.selectedHeroId];
    const dmgMult = p.overchargeTimer > 0 ? 2 : 1;

    // Mode Laser Shoot (Penembus!)
    if (p.laserTimer > 0) {
      p.shootCooldown = 0.28; p.muzzleFlash = 0.14;
      gs.shakeTime = Math.max(gs.shakeTime, 0.08);
      GB.SoundEngine.laser();
      const startX = p.facing > 0 ? p.x + p.w + 4 : p.x - 4;
      const beamLen = 580;
      const endX = startX + p.facing * beamLen;
      const beamY = p.y + p.h * 0.44;
      gs.laserBeams.push({ x1: startX, x2: endX, y: beamY, life: 0.22, maxLife: 0.22 });

      const minBX = Math.min(startX, endX), maxBX = Math.max(startX, endX);
      for (const b of gs.blocks) {
        if (!b.broken && b.kind === 'brick' && b.x + b.w > minBX && b.x < maxBX && beamY + 12 > b.y && beamY - 12 < b.y + b.h) {
          b.broken = true; GB.SoundEngine.brick(); GB.spawnParticles(b.x + 20, b.y + 20, '#d97706', 10, 190);
        }
      }
      for (const m of gs.monsters) {
        if (!m.alive) continue;
        if (m.x + m.w > minBX && m.x < maxBX && beamY + 16 > m.y && beamY - 16 < m.y + m.h) {
          GB.hitMonster(m, 2.5 * dmgMult, p.facing, '#e879f9');
        }
      }
      GB.updateHUD();
      return;
    }

    p.shootCooldown = 0.2; p.muzzleFlash = 0.09;
    gs.shakeTime = Math.max(gs.shakeTime, 0.05);
    GB.SoundEngine.shoot();

    const spawnX = p.facing > 0 ? p.x + p.w + 4 : p.x - 10;
    const baseY = p.y + p.h * 0.44;

    if (p.tripleTimer > 0 || p.overchargeTimer > 0) {
      [-0.18, 0, 0.18].forEach(ang => {
        gs.projectiles.push({
          x: spawnX, y: baseY,
          vx: Math.cos(ang) * p.facing * hero.projSpeed,
          vy: Math.sin(ang) * hero.projSpeed,
          r: p.overchargeTimer > 0 ? 8.5 : 7, dmg: 1 * dmgMult,
          color: p.overchargeTimer > 0 ? '#facc15' : hero.proj, life: 1.0
        });
      });
    } else if (p.doubleTimer > 0) {
      [-7, 7].forEach((yOff, idx) => {
        gs.projectiles.push({
          x: spawnX + (idx * p.facing * 12), y: baseY + yOff,
          vx: p.facing * (hero.projSpeed + 40), vy: 0,
          r: 6.5, dmg: 1 * dmgMult, color: '#22d3ee', life: 1.0
        });
      });
    } else {
      gs.projectiles.push({
        x: spawnX, y: baseY,
        vx: p.facing * hero.projSpeed, vy: 0,
        r: 7, dmg: 1 * dmgMult, color: hero.proj, life: 1.0
      });
    }
    GB.updateHUD();
  };

  GB.damagePlayer = function (fromPit = false) {
    const gs = GB.gameState;
    const p = gs.player;
    if (!fromPit && p.superShieldTimer > 0) return;
    if (!fromPit && p.invuln > 0) return;
    if (!fromPit && p.shield) {
      p.shield = false; p.invuln = 1.1; gs.shakeTime = 0.15;
      GB.SoundEngine.hit();
      GB.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, '#38bdf8', 18, 220);
      GB.addFloatingText(p.x + p.w / 2, p.y - 10, 'SHIELD MENAHAN!', '#38bdf8');
      GB.updateHUD();
      return;
    }
    if (fromPit && p.superShieldTimer > 0) {
      p.x = gs.respawn.x; p.y = gs.respawn.y; p.vx = 0; p.vy = 0;
      GB.addFloatingText(p.x, p.y - 14, '🌟 SUPER SHIELD MENYELAMATKAN!', '#fde047');
      return;
    }

    p.hp--; p.invuln = 1.3; gs.shakeTime = 0.22;
    GB.SoundEngine.hurt();
    GB.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, '#f43f5e', 16, 200);
    if (p.hp <= 0) {
      if (typeof GB.finishGame === 'function') GB.finishGame(false);
      return;
    }
    if (fromPit) {
      p.x = gs.respawn.x; p.y = gs.respawn.y; p.vx = 0; p.vy = 0;
      GB.showToast('Respawn di Checkpoint! (-1 Heart)', 'warn');
    }
    GB.updateHUD();
  };

  GB.hitBlockFromBelow = function (b) {
    const gs = GB.gameState;
    b.bumpY = -10;
    if (b.kind === 'brick') {
      b.broken = true; GB.SoundEngine.brick(); gs.score += 20;
      GB.spawnParticles(b.x + 20, b.y + 20, '#d97706', 14, 220);
      GB.addFloatingText(b.x + 20, b.y, '+20', '#fbbf24');
    } else if (b.kind === 'q' && !b.used) {
      b.used = true; GB.SoundEngine.powerup();
      if (b.reward === 'ammo') {
        GB.addAmmo(5);
        GB.addFloatingText(b.x + 20, b.y - 10, '+5 PELURU!', '#38bdf8');
      } else {
        gs.powerups.push({ type: b.reward, x: b.x + 20, y: b.y - 22, collected: false });
        GB.addFloatingText(b.x + 20, b.y - 10, 'POWER-UP!', '#fde047');
      }
      GB.spawnParticles(b.x + 20, b.y, '#fde047', 12, 160);
    } else {
      GB.SoundEngine.bump();
    }
    GB.updateHUD();
  };

  GB.killMonster = function (m, fromStomp = false) {
    const gs = GB.gameState;
    m.alive = false; gs.kills++;
    const isBoss = GB.isBossKind(m.kind);
    if (!fromStomp) {
      const pts = m.kind === 'boss_final' ? 2000 : (isBoss ? 1000 : 120);
      gs.score += pts;
      GB.addFloatingText(m.x + m.w / 2, m.y, `+${pts}`, '#fde047');
    }
    GB.spawnParticles(m.x + m.w / 2, m.y + m.h / 2, isBoss ? '#facc15' : '#f43f5e', isBoss ? 60 : 20, isBoss ? 310 : 220);
    if (!GB.appData.settings.unlimitedAmmo) {
      gs.powerups.push({ type: 'ammo', x: m.x + m.w / 2, y: m.y + m.h - 18, collected: false });
    }
    if (isBoss) {
      gs.bossMusicActive = false;
      gs.bossBarVisible = false;
      GB.SoundEngine.fanfare();
      if (gs.player && gs.player.superShieldTimer <= 0) {
        GB.SoundEngine.startBgm(gs.zoneIndex);
      }
      GB.showToast(`🏆 ${m.bossName} KALAH! Segera tutup Portal di depan!`, 'success');
    }
    GB.updateHUD();
  };

  GB.updatePhysics = function (dt) {
    const gs = GB.gameState;
    if (!gs.running || gs.paused || !gs.player) return;
    gs.time += dt;
    const p = gs.player;
    const z = GB.ZONES[gs.zoneIndex];
    const hero = GB.HEROES[GB.selectedHeroId];
    const keys = GB.keys;

    if (z.weather === 'lightning' && Math.random() < dt * 0.25) gs.lightningFlash = 0.22;
    if (gs.lightningFlash > 0) gs.lightningFlash = Math.max(0, gs.lightningFlash - dt);

    if (gs.shakeTime > 0) gs.shakeTime = Math.max(0, gs.shakeTime - dt);
    if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
    if (p.shootCooldown > 0) p.shootCooldown = Math.max(0, p.shootCooldown - dt);
    if (p.muzzleFlash > 0) p.muzzleFlash = Math.max(0, p.muzzleFlash - dt);
    if (p.dashCooldown > 0) p.dashCooldown = Math.max(0, p.dashCooldown - dt);
    if (p.coyoteTimer > 0) p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
    if (p.jumpBufferTimer > 0) p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);

    ['doubleTimer', 'tripleTimer', 'laserTimer', 'overchargeTimer', 'speedTimer'].forEach(k => {
      if (p[k] > 0) { p[k] = Math.max(0, p[k] - dt); if (p[k] === 0) GB.updateHUD(); }
    });
    if (p.superShieldTimer > 0) {
      p.superShieldTimer = Math.max(0, p.superShieldTimer - dt);
      if (Math.random() < dt * 22) {
        const cols = ['#f43f5e', '#facc15', '#34d399', '#38bdf8', '#c084fc'];
        GB.spawnParticles(p.x + Math.random() * p.w, p.y + Math.random() * p.h, cols[Math.floor(Math.random() * cols.length)], 1, 80);
      }
      if (p.superShieldTimer === 0) {
        gs.starMusicActive = false;
        GB.SoundEngine.startBgm(gs.bossMusicActive ? 10 : gs.zoneIndex);
        GB.updateHUD();
      }
    }

    p.scaleX += (1 - p.scaleX) * Math.min(1, dt * 14);
    p.scaleY += (1 - p.scaleY) * Math.min(1, dt * 14);

    // Moving, Crumbling, & Sinking Platforms
    for (const mp of gs.movingPlatforms) {
      mp.prevX = mp.x; mp.prevY = mp.y; mp.t += dt * mp.speed;
      const f = (Math.sin(mp.t) + 1) * 0.5;
      mp.x = mp.ax + (mp.bx - mp.ax) * f; mp.y = mp.ay + (mp.by - mp.ay) * f;
      mp.dx = mp.x - mp.prevX; mp.dy = mp.y - mp.prevY;
    }
    for (const cp of gs.crumblingPlatforms) {
      if (cp.state === 'shaking') {
        cp.timer -= dt;
        if (cp.timer <= 0) { cp.state = 'gone'; cp.timer = 3.0; GB.spawnParticles(cp.x + cp.w / 2, cp.y + 10, '#94a3b8', 10, 140); }
      } else if (cp.state === 'gone') {
        cp.timer -= dt;
        if (cp.timer <= 0) cp.state = 'idle';
      }
    }
    for (const sp of gs.sinkingPlatforms) {
      const oldY = sp.y;
      if (sp.standing) sp.y = Math.min(sp.startY + 95, sp.y + 52 * dt);
      else sp.y = Math.max(sp.startY, sp.y - 45 * dt);
      sp.dy = sp.y - oldY;
      sp.standing = false;
    }
    for (const b of gs.blocks) { if (b.bumpY < 0) b.bumpY = Math.min(0, b.bumpY + dt * 60); }

    // Gerak Horizontal
    let spdMult = 1;
    if (p.speedTimer > 0 || p.overchargeTimer > 0) spdMult *= 1.32;
    if (p.superShieldTimer > 0) spdMult *= 1.28;
    if (p.onQuicksand) spdMult *= 0.52;
    const spd = hero.speed * spdMult;

    if (p.dashTimer > 0) {
      p.dashTimer -= dt; p.vx = p.facing * 720; p.vy = 0;
      gs.afterimages.push({ x: p.x, y: p.y, facing: p.facing, life: 0.22 });
    } else {
      const accel = p.onIce ? 650 : 2800;
      if (keys.left) {
        p.vx = Math.max(-spd, p.vx - accel * dt); p.facing = -1; p.walkFrame += dt * 14;
      } else if (keys.right) {
        p.vx = Math.min(spd, p.vx + accel * dt); p.facing = 1; p.walkFrame += dt * 14;
      } else {
        const fric = p.onIce ? Math.pow(0.18, dt) : Math.pow(0.0005, dt);
        p.vx *= fric;
        if (Math.abs(p.vx) < 8) p.vx = 0;
      }
      p.vy += 1580 * dt;
      if (p.vy > 840) p.vy = 840;
    }

    // Zona Angin Naik (Updraft)
    for (const wz of gs.windZones) {
      if (GB.rectsOverlap(p, wz)) {
        p.vy += wz.force * dt;
        if (p.vy < -430) p.vy = -430;
        p.jumpsLeft = Math.max(1, p.jumpsLeft);
      }
    }

    if (p.jumpBufferTimer > 0 && (p.coyoteTimer > 0 || p.jumpsLeft > 0)) {
      if (GB.executeJump()) p.jumpBufferTimer = 0;
    }

    p.x += p.vx * dt;
    if (p.x < 10) p.x = 10;
    if (p.x + p.w > z.worldWidth - 10) p.x = z.worldWidth - 10 - p.w;

    const prevBottom = p.y + p.h, prevTop = p.y, wasOnGround = p.onGround;
    p.y += p.vy * dt; p.onGround = false; p.onIce = false; p.onQuicksand = false;

    const solids = [
      ...gs.platforms,
      ...gs.movingPlatforms.map(m => ({ ...m, _mp: m })),
      ...gs.crumblingPlatforms.filter(c => c.state !== 'gone').map(c => ({ ...c, _cp: c })),
      ...gs.sinkingPlatforms.map(sp => ({ ...sp, _sp: sp })),
      ...gs.blocks.filter(b => !b.broken).map(b => ({ ...b, _blk: b }))
    ];

    for (const s of solids) {
      if (p.x + p.w > s.x + 4 && p.x < s.x + s.w - 4) {
        if (p.vy >= 0 && p.y + p.h >= s.y && prevBottom <= s.y + 22) {
          p.y = s.y - p.h; p.vy = 0; p.onGround = true; p.coyoteTimer = 0.12; p.jumpsLeft = 2; p.stompChain = 0;
          if (!wasOnGround) { p.scaleX = 1.2; p.scaleY = 0.82; GB.spawnParticles(p.x + p.w / 2, p.y + p.h, '#cbd5e1', 5, 80); }
          if (s.surface === 'ice') p.onIce = true;
          if (s.surface === 'quicksand') p.onQuicksand = true;
          if (s.surface === 'conveyor') p.x += (s.beltSpeed || 100) * dt;
          if (s._mp) { p.x += s._mp.dx; p.y += s._mp.dy; }
          if (s._sp) { s._sp.standing = true; p.y += s._sp.dy; }
          if (s._cp && s._cp.state === 'idle') { s._cp.state = 'shaking'; s._cp.timer = 0.7; }
        } else if (s._blk && p.vy < 0 && p.y <= s.y + s.h && prevTop >= s.y + s.h - 20) {
          p.y = s.y + s.h; p.vy = 80; GB.hitBlockFromBelow(s._blk);
        }
      }
    }

    // Pegas, Duri, Jurang
    for (const sp of gs.springs) {
      if (sp.anim > 0) sp.anim = Math.max(0, sp.anim - dt * 4);
      if (GB.rectsOverlap(p, sp) && p.vy >= 0) {
        p.vy = -820; p.onGround = false; p.jumpsLeft = 1; sp.anim = 1;
        GB.SoundEngine.spring(); GB.spawnParticles(sp.x + 18, sp.y, '#fbbf24', 12, 180);
        GB.addFloatingText(sp.x + 18, sp.y - 12, 'BOING!', '#fbbf24');
      }
    }
    for (const sk of gs.spikes) { if (GB.rectsOverlap(p, sk)) { p.vy = -380; GB.damagePlayer(false); } }
    if (p.y > GB.BASE_HEIGHT + 70) GB.damagePlayer(true);

    // Stalaktit Jatuh
    for (const st of gs.stalactites) {
      if (st.state === 'idle' && Math.abs(p.x - st.x) < 110 && p.y > st.y) { st.state = 'falling'; st.vy = 80; }
      else if (st.state === 'falling') {
        st.vy += 1100 * dt; st.y += st.vy * dt;
        if (GB.rectsOverlap(p, { x: st.x - 10, y: st.y, w: 20, h: 36 })) { GB.damagePlayer(false); st.state = 'respawn'; st.timer = 3.5; }
        if (st.y > 495) { GB.spawnParticles(st.x, 495, '#67e8f9', 8, 120); st.state = 'respawn'; st.timer = 3.5; }
      } else if (st.state === 'respawn') {
        st.timer -= dt;
        if (st.timer <= 0) { st.y = st.startY; st.vy = 0; st.state = 'idle'; }
      }
    }

    // Bandul Berduri
    for (const pn of gs.pendulums) {
      const ang = Math.sin(gs.time * pn.speed) * pn.maxAng;
      pn.bx = pn.cx + Math.sin(ang) * pn.len;
      pn.by = pn.cy + Math.cos(ang) * pn.len;
      if (Math.hypot((p.x + p.w / 2) - pn.bx, (p.y + p.h / 2) - pn.by) < 28) { p.vy = -340; GB.damagePlayer(false); }
    }

    // Geysers Lava / Asam
    for (const g of gs.geysers) {
      const cyc = (gs.time + g.offset) % g.period;
      g.active = cyc < 1.1;
      g.height = g.active ? Math.sin((cyc / 1.1) * Math.PI) * 260 : 0;
      if (g.height > 20 && GB.rectsOverlap(p, { x: g.x - 16, y: 560 - g.height, w: 32, h: g.height })) {
        p.vy = -420; GB.damagePlayer(false);
      }
    }

    // Gerbang Laser
    for (const ls of gs.lasers) {
      const cyc = (gs.time + ls.offset) % ls.period;
      ls.active = cyc < ls.period * 0.45;
      if (ls.active && GB.rectsOverlap(p, { x: ls.x - 5, y: ls.y1, w: 10, h: ls.y2 - ls.y1 })) {
        GB.damagePlayer(false);
      }
    }

    // Lantai Listrik Berdenyut
    for (const sf of gs.shockFloors) {
      const cyc = (gs.time + sf.offset) % sf.period;
      sf.active = cyc < sf.period * 0.38;
      sf.warning = !sf.active && cyc > sf.period * 0.78;
      if (sf.active && GB.rectsOverlap(p, { x: sf.x, y: sf.y - 6, w: sf.w, h: 16 })) {
        p.vy = -340; GB.damagePlayer(false);
      }
    }

    // Perangkap Panah Piramida
    for (const at of gs.arrowTraps) {
      at.timer -= dt;
      if (at.timer <= 0 && Math.abs(p.x - at.x) < 760) {
        at.timer = at.period;
        gs.enemyProjectiles.push({ x: at.x, y: at.y, vx: at.dir * 340, vy: 0, r: 7, life: 2.2, style: 'arrow' });
      }
    }

    // Checkpoint
    if (!gs.checkpointReached && Math.abs(p.x - z.checkpoint.x) < 42 && Math.abs(p.y - z.checkpoint.y) < 110) {
      gs.checkpointReached = true;
      gs.respawn = { x: z.checkpoint.x, y: z.checkpoint.y - 10 };
      p.hp = Math.min(p.maxHp, p.hp + 1); GB.addAmmo(5);
      GB.SoundEngine.checkpoint();
      GB.spawnParticles(z.checkpoint.x + 10, z.checkpoint.y, '#fbbf24', 28, 240);
      GB.addFloatingText(z.checkpoint.x, z.checkpoint.y - 20, 'CHECKPOINT! +1 ❤️ & +5⚡', '#fde047');
      if (typeof GB.saveGameSession === 'function') GB.saveGameSession('checkpoint');
      GB.showToast('🏁 Checkpoint tercapai! Progres otomatis tersimpan.', 'success');
      GB.updateHUD();
    }

    // Koleksi Koin, Bintang, Power-ups, Kristal Biasa & Kristal Super
    for (const c of gs.coins) {
      if (!c.collected && GB.rectsOverlap(p, { x: c.x - 12, y: c.y - 12, w: 24, h: 24 })) {
        c.collected = true; gs.score += 20; GB.SoundEngine.coin(); GB.spawnParticles(c.x, c.y, '#fbbf24', 6, 110); GB.updateHUD();
      }
    }
    for (const st of gs.starCoins) {
      if (!st.collected && GB.rectsOverlap(p, { x: st.x - 18, y: st.y - 18, w: 36, h: 36 })) {
        st.collected = true; gs.starsInZone++; gs.starsTotal++; gs.score += 250;
        GB.SoundEngine.star(); GB.spawnParticles(st.x, st.y, '#fde047', 24, 240);
        GB.addFloatingText(st.x, st.y - 12, '⭐ BINTANG RAHASIA! +250', '#fde047'); GB.updateHUD();
      }
    }
    for (const pw of gs.powerups) {
      if (pw.collected) continue;
      if (GB.rectsOverlap(p, { x: pw.x - 15, y: pw.y - 15, w: 30, h: 30 })) {
        pw.collected = true; GB.SoundEngine.powerup();
        if (pw.type === 'shield') { p.shield = true; GB.addFloatingText(pw.x, pw.y, '🛡️ SHIELD!', '#38bdf8'); }
        else if (pw.type === 'triple') { p.tripleTimer = 14; GB.addFloatingText(pw.x, pw.y, '🔥 TRIPLE SHOT!', '#f472b6'); }
        else if (pw.type === 'speed') { p.speedTimer = 12; GB.addFloatingText(pw.x, pw.y, '💨 TURBO SPEED!', '#fbbf24'); }
        else if (pw.type === 'heart') { p.hp = Math.min(p.maxHp, p.hp + 1); GB.addFloatingText(pw.x, pw.y, '❤️ +1 HEART!', '#fb7185'); }
        else if (pw.type === 'ammo') { GB.addAmmo(4); GB.addFloatingText(pw.x, pw.y, '+4 PELURU!', '#38bdf8'); }
        GB.updateHUD();
      }
    }
    for (const cr of gs.crystals) {
      if (!cr.used && GB.rectsOverlap(p, cr)) {
        cr.used = true;
        if (typeof GB.openQuiz === 'function') GB.openQuiz(cr.super ? 'super_crystal' : 'crystal');
      }
    }

    // Deteksi Area Bos Monster (Stage 3, 6, 9, 10)
    const bossObj = gs.monsters.find(m => m.alive && GB.isBossKind(m.kind));
    if (bossObj && z.bossArenaX && p.x >= z.bossArenaX) {
      if (!gs.bossBarVisible) {
        gs.bossBarVisible = true;
        GB.showToast(`⚔️ MEMASUKI AREA BOS: ${bossObj.bossName}!`, 'warn');
      }
      if (!gs.bossMusicActive && p.superShieldTimer <= 0) {
        gs.bossMusicActive = true;
        GB.SoundEngine.startBgm(10);
      }
    }

    // Portal Akhir
    if (gs.portal && !gs.portal.closed && GB.rectsOverlap(p, gs.portal)) {
      if (bossObj) {
        GB.showToast(`Kalahkan ${bossObj.bossName} dulu sebelum menutup Portal!`, 'warn');
        p.x -= 45;
      } else if (typeof GB.openQuiz === 'function') {
        GB.openQuiz('portal');
      }
    }

    // Proyektil Pemain
    for (let i = gs.projectiles.length - 1; i >= 0; i--) {
      const pr = gs.projectiles[i];
      pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.life -= dt;
      let rem = pr.life <= 0;
      for (const b of gs.blocks) {
        if (!b.broken && b.kind === 'brick' && pr.x + pr.r > b.x && pr.x - pr.r < b.x + b.w && pr.y + pr.r > b.y && pr.y - pr.r < b.y + b.h) {
          b.broken = true; GB.SoundEngine.brick(); GB.spawnParticles(b.x + 20, b.y + 20, '#d97706', 12, 200); rem = true; break;
        }
      }
      if (!rem) {
        for (const m of gs.monsters) {
          if (!m.alive) continue;
          if (pr.x + pr.r > m.x && pr.x - pr.r < m.x + m.w && pr.y + pr.r > m.y && pr.y - pr.r < m.y + m.h) {
            GB.hitMonster(m, pr.dmg, pr.vx > 0 ? 1 : -1, pr.color);
            rem = true; break;
          }
        }
      }
      if (rem) gs.projectiles.splice(i, 1);
    }

    // Laser Beams
    for (let i = gs.laserBeams.length - 1; i >= 0; i--) {
      gs.laserBeams[i].life -= dt;
      if (gs.laserBeams[i].life <= 0) gs.laserBeams.splice(i, 1);
    }

    // Proyektil Musuh
    for (let i = gs.enemyProjectiles.length - 1; i >= 0; i--) {
      const ep = gs.enemyProjectiles[i];
      if (ep.gravity) ep.vy += 650 * dt;
      ep.x += ep.vx * dt; ep.y += ep.vy * dt; ep.life -= dt;
      let rem = ep.life <= 0 || ep.y > GB.BASE_HEIGHT + 20;
      if (ep.x + ep.r > p.x && ep.x - ep.r < p.x + p.w && ep.y + ep.r > p.y && ep.y - ep.r < p.y + p.h) {
        GB.damagePlayer(false); rem = true;
      }
      if (rem) gs.enemyProjectiles.splice(i, 1);
    }

    // Update Monster & 4 Bos Monster
    for (const m of gs.monsters) {
      if (!m.alive) continue;
      if (m.flash > 0) m.flash = Math.max(0, m.flash - dt);
      if (m.hpBarTimer > 0) m.hpBarTimer = Math.max(0, m.hpBarTimer - dt);
      if (m.shieldTimer > 0) m.shieldTimer = Math.max(0, m.shieldTimer - dt);
      if (m.starHitCd > 0) m.starHitCd = Math.max(0, m.starHitCd - dt);
      m.displayHp += (m.hp - m.displayHp) * Math.min(1, dt * 8);

      if (m.kind === 'bat' || m.kind === 'scarab' || m.kind === 'void_eye') {
        m.phase += dt * (m.kind === 'scarab' ? 5.5 : 3.8);
        m.x += m.dir * m.speed * dt;
        m.y = m.baseY + Math.sin(m.phase) * (m.kind === 'scarab' ? 42 : 34);
        if (m.x <= m.minX) m.dir = 1; if (m.x >= m.maxX) m.dir = -1;
        if (m.kind === 'void_eye') {
          m.shootTimer -= dt;
          if (m.shootTimer <= 0 && Math.abs(p.x - m.x) < 560) {
            m.shootTimer = 2.6;
            const ang = Math.atan2((p.y + 20) - (m.y + 18), (p.x + 17) - (m.x + 18));
            gs.enemyProjectiles.push({ x: m.x + 19, y: m.y + 19, vx: Math.cos(ang) * 260, vy: Math.sin(ang) * 260, r: 7.5, life: 2.6, color: '#c084fc' });
          }
        }
      } else if (m.kind === 'drone') {
        m.phase += dt * 4.2;
        m.x += m.dir * m.speed * dt;
        m.y = m.baseY + Math.sin(m.phase) * 24;
        if (m.x <= m.minX) m.dir = 1; if (m.x >= m.maxX) m.dir = -1;
        m.shootTimer -= dt;
        if (m.shootTimer <= 0 && Math.abs(p.x - m.x) < 560) {
          m.shootTimer = 2.4;
          const ang = Math.atan2((p.y + 20) - (m.y + 18), (p.x + 17) - (m.x + 18));
          gs.enemyProjectiles.push({ x: m.x + 19, y: m.y + 22, vx: Math.cos(ang) * 290, vy: Math.sin(ang) * 290, r: 7, life: 2.4, color: '#38bdf8' });
        }
      } else if (m.kind === 'goblin' || m.kind === 'turret') {
        m.shootTimer -= dt;
        if (m.shootTimer <= 0 && Math.abs(p.x - m.x) < 600) {
          m.shootTimer = m.kind === 'turret' ? 1.95 : 2.5;
          gs.enemyProjectiles.push({ x: m.x + m.w / 2, y: m.y + 18, vx: (p.x < m.x ? -1 : 1) * (m.kind === 'turret' ? 320 : 250), vy: 0, r: 8, life: 2.5, color: m.kind === 'turret' ? '#f43f5e' : '#a855f7' });
        }
      } else if (m.kind === 'frog') {
        m.jumpTimer -= dt;
        if (m.jumpTimer <= 0 && m.y >= m.baseY) {
          m.vy = -410; m.jumpTimer = 1.9;
          m.dir = p.x < m.x ? -1 : 1;
        }
        m.vy += 1150 * dt; m.y += m.vy * dt;
        if (m.y < m.baseY) m.x += m.dir * m.speed * dt;
        if (m.y > m.baseY) { m.y = m.baseY; m.vy = 0; }
        if (m.x < m.minX) { m.x = m.minX; m.dir = 1; }
        if (m.x > m.maxX) { m.x = m.maxX; m.dir = -1; }
        m.shootTimer -= dt;
        if (m.shootTimer <= 0 && Math.abs(p.x - m.x) < 520) {
          m.shootTimer = 2.8;
          gs.enemyProjectiles.push({ x: m.x + 18, y: m.y + 14, vx: (p.x < m.x ? -1 : 1) * 220, vy: -240, gravity: true, r: 7, life: 2.4, color: '#84cc16' });
        }
      } else if (GB.isBossKind(m.kind)) {
        const inArena = z.bossArenaX && p.x >= z.bossArenaX - 120;
        if (inArena) {
          const hpPct = m.hp / m.maxHp;
          if (m.kind === 'boss_final') {
            if (m.bossPhase === 1 && hpPct <= 0.66) {
              m.bossPhase = 2; m.speed = 195; gs.shakeTime = 0.35;
              GB.addFloatingText(m.x + m.w / 2, m.y - 18, '⚡ FASE 2: BADAI KOSMIK!', '#c084fc');
              GB.showToast('Final Boss memasuki Fase 2 & memanggil Mata Hampa!', 'warn');
              gs.monsters.push({ kind: 'void_eye', x: m.x - 70, y: 270, baseY: 270, minX: 4860, maxX: 5900, w: 38, h: 38, hp: 3, maxHp: 3, displayHp: 3, speed: 155, dir: -1, flash: 0, knockVx: 0, alive: true, hpBarTimer: 0, phase: 0, shootTimer: 2.0, jumpTimer: 999, vy: 0, shieldTimer: 0, starHitCd: 0 });
            } else if (m.bossPhase === 2 && hpPct <= 0.33) {
              m.bossPhase = 3; m.enraged = true; m.speed = 235; gs.shakeTime = 0.5;
              GB.addFloatingText(m.x + m.w / 2, m.y - 20, '🔥 FASE 3: OMEGA MURKA!', '#f43f5e');
              GB.showToast('PERINGATAN! Final Boss masuk Fase 3 OMEGA MURKA!', 'error');
              gs.monsters.push({ kind: 'bat', x: m.x + 60, y: 260, baseY: 260, minX: 4860, maxX: 5900, w: 38, h: 38, hp: 3, maxHp: 3, displayHp: 3, speed: 170, dir: 1, flash: 0, knockVx: 0, alive: true, hpBarTimer: 0, phase: 1, shootTimer: 999, jumpTimer: 999, vy: 0, shieldTimer: 0, starHitCd: 0 });
            }
          } else if (!m.enraged && hpPct <= 0.5) {
            m.bossPhase = 2; m.enraged = true; m.speed *= 1.38; gs.shakeTime = 0.35;
            GB.addFloatingText(m.x + m.w / 2, m.y - 18, '🔥 FASE 2: MURKA!', '#f97316');
            GB.showToast(`${m.bossName} memasuki Fase 2 Murka!`, 'warn');
            if (m.kind === 'boss_hydra') {
              gs.monsters.push({ kind: 'frog', x: m.x - 60, y: 458, baseY: 458, minX: 4840, maxX: 5800, w: 38, h: 38, hp: 3, maxHp: 3, displayHp: 3, speed: 115, dir: -1, flash: 0, knockVx: 0, alive: true, hpBarTimer: 0, phase: 0, shootTimer: 2.4, jumpTimer: 1.4, vy: 0, shieldTimer: 0, starHitCd: 0 });
            } else if (m.kind === 'boss_mecha') {
              gs.monsters.push({ kind: 'drone', x: m.x - 60, y: 280, baseY: 280, minX: 4860, maxX: 5840, w: 38, h: 38, hp: 3, maxHp: 3, displayHp: 3, speed: 160, dir: -1, flash: 0, knockVx: 0, alive: true, hpBarTimer: 0, phase: 0, shootTimer: 2.2, jumpTimer: 999, vy: 0, shieldTimer: 0, starHitCd: 0 });
            }
          }

          m.x += m.dir * m.speed * dt;
          if (m.x <= m.minX) m.dir = 1;
          if (m.x >= m.maxX) m.dir = -1;

          m.jumpTimer -= dt;
          if (m.jumpTimer <= 0 && m.y >= m.baseY) {
            m.vy = m.kind === 'boss_frost' ? -500 : -560;
            m.jumpTimer = m.enraged ? 2.4 : 3.4;
            if ((m.kind === 'boss_mecha' || m.kind === 'boss_final') && Math.random() < 0.45) m.shieldTimer = 1.3;
          }
          m.vy += 1220 * dt; m.y += m.vy * dt;
          if (m.y > m.baseY) {
            m.y = m.baseY; m.vy = 0;
            if (m.kind === 'boss_frost' || m.kind === 'boss_final') gs.shakeTime = Math.max(gs.shakeTime, 0.14);
          }

          m.shootTimer -= dt;
          if (m.shootTimer <= 0 && Math.abs(p.x - m.x) < 920) {
            const cx = m.x + m.w / 2, cy = m.y + m.h * 0.42;
            const baseAng = Math.atan2((p.y + 20) - cy, (p.x + 17) - cx);
            if (m.kind === 'boss_frost') {
              m.shootTimer = m.enraged ? 1.75 : 2.3;
              const sp = m.enraged ? [-0.32, -0.16, 0, 0.16, 0.32] : [-0.22, 0, 0.22];
              sp.forEach(off => gs.enemyProjectiles.push({ x: cx, y: cy, vx: Math.cos(baseAng + off) * 300, vy: Math.sin(baseAng + off) * 300, r: 9, life: 2.7, color: '#67e8f9' }));
            } else if (m.kind === 'boss_hydra') {
              m.shootTimer = m.enraged ? 1.6 : 2.2;
              const dirSign = p.x < cx ? -1 : 1;
              const count = m.enraged ? 4 : 3;
              for (let k = 0; k < count; k++) {
                gs.enemyProjectiles.push({ x: cx, y: cy - 10, vx: dirSign * (180 + k * 90), vy: -320 - k * 40, gravity: true, r: 9.5, life: 3.0, color: '#84cc16' });
              }
            } else if (m.kind === 'boss_mecha') {
              m.shootTimer = m.enraged ? 1.45 : 2.0;
              const sp = m.enraged ? [-0.28, -0.14, 0, 0.14, 0.28] : [-0.18, 0, 0.18];
              sp.forEach(off => gs.enemyProjectiles.push({ x: cx, y: cy, vx: Math.cos(baseAng + off) * 360, vy: Math.sin(baseAng + off) * 360, r: 8.5, life: 2.6, color: '#f43f5e' }));
            } else if (m.kind === 'boss_final') {
              m.shootTimer = m.bossPhase === 3 ? 1.35 : (m.bossPhase === 2 ? 1.75 : 2.15);
              const sp = m.bossPhase === 3 ? [-0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45] : (m.bossPhase === 2 ? [-0.32, -0.16, 0, 0.16, 0.32] : [-0.22, 0, 0.22]);
              sp.forEach(off => gs.enemyProjectiles.push({ x: cx, y: cy, vx: Math.cos(baseAng + off) * 340, vy: Math.sin(baseAng + off) * 340, r: 9.5, life: 2.8, color: m.bossPhase === 3 ? '#facc15' : '#e879f9' }));
            }
            GB.SoundEngine.shoot();
          }
        }
      } else {
        if (Math.abs(m.knockVx) > 10) { m.x += m.knockVx * dt; m.knockVx *= Math.pow(0.01, dt); }
        else {
          m.x += m.dir * m.speed * dt;
          if (m.x <= m.minX) { m.x = m.minX; m.dir = 1; }
          if (m.x >= m.maxX) { m.x = m.maxX; m.dir = -1; }
        }
      }

      // Tabrakan Player dengan Monster
      if (GB.rectsOverlap(p, m)) {
        if (p.superShieldTimer > 0) {
          if (!GB.isBossKind(m.kind)) {
            gs.score += 150;
            GB.SoundEngine.stomp();
            GB.addFloatingText(m.x + m.w / 2, m.y - 10, '🌟 STAR SMASH! +150', '#fde047');
            GB.killMonster(m, true);
          } else if (m.starHitCd <= 0) {
            m.starHitCd = 0.45;
            GB.hitMonster(m, 3, p.facing, '#fde047');
            GB.addFloatingText(m.x + m.w / 2, m.y - 12, '🌟 -3 HP!', '#fde047');
          }
          continue;
        }

        const fallingTop = p.vy > 0 && (p.y + p.h - p.vy * dt) <= m.y + 18;
        const unstompable = ['spiky', 'magma', 'turret'].includes(m.kind) || GB.isBossKind(m.kind);
        if (fallingTop && !unstompable) {
          p.vy = -480; p.jumpsLeft = 1; p.stompChain++;
          const bonus = 100 * p.stompChain; gs.score += bonus;
          GB.SoundEngine.stomp();
          GB.addFloatingText(m.x + m.w / 2, m.y - 10, p.stompChain > 1 ? `STOMP x${p.stompChain}! +${bonus}` : `STOMP! +${bonus}`, '#34d399');
          GB.killMonster(m, true);
        } else {
          p.vy = -340; GB.damagePlayer(false);
        }
      }
    }

    // Partikel, Floating Text, Afterimages & Cuaca
    for (let i = gs.particles.length - 1; i >= 0; i--) {
      const pt = gs.particles[i];
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 420 * dt; pt.life -= dt;
      if (pt.life <= 0) gs.particles.splice(i, 1);
    }
    for (let i = gs.floatingTexts.length - 1; i >= 0; i--) {
      const ft = gs.floatingTexts[i];
      ft.y += ft.vy * dt; ft.life -= dt;
      if (ft.life <= 0) gs.floatingTexts.splice(i, 1);
    }
    for (let i = gs.afterimages.length - 1; i >= 0; i--) {
      gs.afterimages[i].life -= dt;
      if (gs.afterimages[i].life <= 0) gs.afterimages.splice(i, 1);
    }
    for (const wp of gs.weatherParticles) {
      if (z.weather === 'snow') { wp.y += wp.spd * dt; wp.x -= 20 * dt; if (wp.y > GB.BASE_HEIGHT) { wp.y = -5; wp.x = Math.random() * 1200; } }
      else if (z.weather === 'embers' || z.weather === 'spores') { wp.y -= wp.spd * 0.7 * dt; wp.x += Math.sin(gs.time * 3 + wp.y) * 18 * dt; if (wp.y < -5) { wp.y = GB.BASE_HEIGHT; wp.x = Math.random() * 1200; } }
      else if (z.weather === 'sand') { wp.x -= wp.spd * 2.1 * dt; wp.y += 14 * dt; if (wp.x < -10) { wp.x = 1200; wp.y = Math.random() * GB.BASE_HEIGHT; } }
    }

    const scale = GB.canvas.height / GB.BASE_HEIGHT;
    const viewW = GB.canvas.width / scale;
    const targetCam = p.x - viewW * 0.36;
    gs.cameraX += (targetCam - gs.cameraX) * Math.min(1, dt * 9);
    gs.cameraX = Math.max(0, Math.min(Math.max(0, z.worldWidth - viewW), gs.cameraX));
    GB.updateHUD();
  };

  let lastTime = performance.now();
  GB.gameLoop = function (now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    GB.updatePhysics(dt);
    if (typeof GB.renderGame === 'function') GB.renderGame();
    requestAnimationFrame(GB.gameLoop);
  };
})(window.GB);
