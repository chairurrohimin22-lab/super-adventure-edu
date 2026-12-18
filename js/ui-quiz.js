window.GB = window.GB || {};

(function (GB) {
  'use strict';

  /* =========================================================================
     1. KUIS TERINTEGRASI + GAME BALANCE KRISTAL BIASA & KRISTAL SUPER
     ========================================================================= */
  const quizState = { mode: 'refill', portalCorrect: 0, currentQ: null, answered: false, used: [] };

  GB.resetQuizHistory = function () {
    quizState.used = [];
  };

  function pickQ() {
    const list = GB.appData.questions;
    if (!list || !list.length) return GB.DEFAULT_DATA.questions[0];
    if (quizState.used.length >= list.length) quizState.used = [];
    let idx;
    do {
      idx = Math.floor(Math.random() * list.length);
    } while (quizState.used.includes(idx) && quizState.used.length < list.length);
    quizState.used.push(idx);
    return list[idx];
  }

  function applyNormalCrystalReward() {
    const p = GB.gameState.player;
    const bonus = Number(GB.appData.settings.ammoBonus) || 10;
    const pool = [
      {
        label: `⚡ Tambah Peluru (+${bonus})`,
        apply: () => {
          GB.addAmmo(bonus);
          GB.addFloatingText(p.x + 17, p.y - 16, `+${bonus} PELURU!`, '#38bdf8');
        }
      },
      {
        label: '🛡️ Shield Pelindung',
        apply: () => {
          p.shield = true;
          GB.addFloatingText(p.x + 17, p.y - 16, '🛡️ SHIELD AKTIF!', '#38bdf8');
        }
      },
      {
        label: '⚔️ Double Shoot (16 detik)',
        apply: () => {
          p.doubleTimer = Math.max(p.doubleTimer, 16);
          GB.addFloatingText(p.x + 17, p.y - 16, '⚔️ DOUBLE SHOOT!', '#22d3ee');
        }
      },
      {
        label: '🔥 Triple Shoot (14 detik)',
        apply: () => {
          p.tripleTimer = Math.max(p.tripleTimer, 14);
          GB.addFloatingText(p.x + 17, p.y - 16, '🔥 TRIPLE SHOOT!', '#f472b6');
        }
      }
    ];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    pick.apply();
    GB.gameState.score += 120;
    GB.SoundEngine.powerup();
    GB.updateHUD();
    return pick.label;
  }

  function applySuperCrystalReward() {
    const p = GB.gameState.player;
    const pool = [
      {
        label: '💖 Full Heart (Nyawa Penuh!)',
        apply: () => {
          p.hp = p.maxHp;
          GB.addFloatingText(p.x + 17, p.y - 20, '💖 FULL HEART!', '#fb7185');
        }
      },
      {
        label: '🔋 Full Peluru (Energi Penuh!)',
        apply: () => {
          if (!GB.appData.settings.unlimitedAmmo) {
            if (GB.appData.settings.uncappedAmmo) p.ammo += 30;
            else p.ammo = GB.getEffectiveMaxAmmo();
          }
          GB.addFloatingText(p.x + 17, p.y - 20, '🔋 FULL PELURU!', '#38bdf8');
        }
      },
      {
        label: '❤️‍🔥 Expansion Heart (+1 Max Heart & +1 HP!)',
        apply: () => {
          p.maxHp = Math.min(12, p.maxHp + 1);
          p.hp = Math.min(p.maxHp, p.hp + 1);
          GB.addFloatingText(p.x + 17, p.y - 20, '❤️‍🔥 MAX HEART +1!', '#f43f5e');
        }
      },
      {
        label: '📦 Expansion Peluru (+15 Kapasitas & +20 Peluru!)',
        apply: () => {
          GB.gameState.sessionMaxAmmoBonus += 15;
          GB.addAmmo(20);
          GB.addFloatingText(p.x + 17, p.y - 20, '📦 AMMO EXPANSION!', '#22d3ee');
        }
      },
      {
        label: '🌟 Super Shield — Efek Bintang Kebal (14 detik!)',
        apply: () => {
          p.superShieldTimer = 14;
          GB.gameState.starMusicActive = true;
          GB.SoundEngine.startBgm(11);
          GB.addFloatingText(p.x + 17, p.y - 20, '🌟 SUPER STAR KEBAL!', '#fde047');
        }
      },
      {
        label: '⚡ Laser Shoot Penembus (15 detik!)',
        apply: () => {
          p.laserTimer = 15;
          GB.addFloatingText(p.x + 17, p.y - 20, '⚡ LASER SHOOT!', '#e879f9');
        }
      },
      {
        label: '💥 Cosmic Overcharge (2x Damage + Triple + Shield 16d!)',
        apply: () => {
          p.overchargeTimer = 16;
          p.tripleTimer = Math.max(p.tripleTimer, 16);
          p.shield = true;
          GB.addFloatingText(p.x + 17, p.y - 20, '💥 COSMIC OVERCHARGE!', '#facc15');
        }
      }
    ];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    pick.apply();
    GB.gameState.score += 350;
    GB.SoundEngine.superPowerup();
    GB.updateHUD();
    return pick.label;
  }

  GB.openQuiz = function (mode) {
    GB.gameState.paused = true;
    quizState.mode = mode;
    if (mode === 'portal') quizState.portalCorrect = 0;
    loadQuizQ();
    document.getElementById('quiz-modal').classList.remove('hidden');
  };

  function loadQuizQ() {
    const q = pickQ();
    quizState.currentQ = q;
    quizState.answered = false;
    const bonus = Number(GB.appData.settings.ammoBonus) || 10;
    const badge = document.getElementById('quiz-mode-badge');
    const prog = document.getElementById('quiz-progress-badge');
    const title = document.getElementById('quiz-title');
    const cardBox = document.getElementById('quiz-card-box');
    const headerBar = document.getElementById('quiz-header-bar');

    cardBox.className = 'w-full max-w-xl bg-slate-900 border border-indigo-500/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]';
    headerBar.className = 'px-5 py-3.5 bg-gradient-to-r from-indigo-950 to-slate-900 border-b border-slate-800 flex items-center justify-between gap-2';

    if (quizState.mode === 'portal') {
      const isFinalPortal = GB.gameState.portal && GB.gameState.portal.isFinal;
      badge.textContent = isFinalPortal ? '👑 Tantangan FINAL PORTAL' : '🌀 Tantangan Tutup Portal';
      badge.className = 'inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-400/30 mb-1';
      title.textContent = isFinalPortal ? 'Jawab 2 Soal Benar untuk Menyelamatkan Semesta!' : 'Jawab 2 Soal Benar untuk Menutup Portal!';
      prog.textContent = `Portal: ${quizState.portalCorrect}/2`;
      prog.classList.remove('hidden');
    } else if (quizState.mode === 'super_crystal') {
      cardBox.className = 'w-full max-w-xl bg-slate-900 border-2 border-amber-400/70 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]';
      headerBar.className = 'px-5 py-3.5 bg-gradient-to-r from-amber-950 via-fuchsia-950 to-indigo-950 border-b border-amber-500/40 flex items-center justify-between gap-2';
      badge.textContent = '🌟 KRISTAL KUIS SUPER (1x Kesempatan!)';
      badge.className = 'inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-400/25 text-amber-200 border border-amber-300/60 mb-1';
      title.textContent = 'Jawab Benar untuk +350 Skor & 1 ITEM SUPER ACAK!';
      prog.textContent = '1x JAWAB';
      prog.classList.remove('hidden');
    } else if (quizState.mode === 'crystal') {
      badge.textContent = '💎 Kristal Kuis Biasa';
      badge.className = 'inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 mb-1';
      title.textContent = 'Jawab Benar untuk +120 Skor & 1 Item Random!';
      prog.classList.add('hidden');
    } else {
      badge.textContent = `⚡ Isi Peluru (Soal Kelas ${GB.currentGrade})`;
      badge.className = 'inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 mb-1';
      title.textContent = `Jawab Benar untuk +${bonus} Peluru!`;
      prog.classList.add('hidden');
    }

    document.getElementById('quiz-question-text').textContent = q.q;
    document.getElementById('quiz-feedback').classList.add('hidden');
    document.getElementById('btn-quiz-retry').classList.add('hidden');
    document.getElementById('btn-quiz-continue').classList.add('hidden');

    const wrap = document.getElementById('quiz-options');
    wrap.innerHTML = '';
    ['A', 'B', 'C', 'D'].forEach(l => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'game-btn w-full text-left px-3.5 py-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-xs sm:text-sm text-slate-100 flex items-start gap-3';
      btn.innerHTML = `<span class="w-6 h-6 shrink-0 rounded-lg bg-slate-900 border border-slate-600 flex items-center justify-center text-xs font-bold text-cyan-300">${l}</span><span>${GB.escapeHtml(q[l.toLowerCase()])}</span>`;
      btn.addEventListener('click', () => handleAnswer(l, btn));
      wrap.appendChild(btn);
    });
  }

  function handleAnswer(chosen, btn) {
    if (quizState.answered) return;
    quizState.answered = true;
    const q = quizState.currentQ;
    const ok = chosen === String(q.key).toUpperCase();
    const bonus = Number(GB.appData.settings.ammoBonus) || 10;

    const fb = document.getElementById('quiz-feedback');
    const fbT = document.getElementById('quiz-feedback-title');
    const fbD = document.getElementById('quiz-feedback-desc');
    fb.classList.remove('hidden');

    if (ok) {
      GB.SoundEngine.correct();
      GB.gameState.correctCount++;
      GB.gameState.streak++;
      btn.className = 'w-full text-left px-3.5 py-3 rounded-2xl bg-emerald-500/25 border-2 border-emerald-400 text-xs sm:text-sm text-emerald-100 flex items-start gap-3';
      fb.className = 'p-3.5 rounded-2xl border bg-emerald-950/60 border-emerald-500/50 text-emerald-100 text-xs sm:text-sm';

      if (quizState.mode === 'crystal') {
        const rewardName = applyNormalCrystalReward();
        fbT.textContent = `✅ Benar! +120 Skor & Hadiah: ${rewardName}`;
        fbD.textContent = q.exp || 'Keren! Item random langsung aktif.';
        GB.showToast(`💎 Dapat ${rewardName}!`, 'success');
        document.getElementById('btn-quiz-continue').textContent = 'Ambil & Lanjutkan ▶';
        document.getElementById('btn-quiz-continue').classList.remove('hidden');
      } else if (quizState.mode === 'super_crystal') {
        const rewardName = applySuperCrystalReward();
        fb.className = 'p-3.5 rounded-2xl border-2 bg-gradient-to-r from-amber-950/80 to-fuchsia-950/80 border-amber-400 text-amber-100 text-xs sm:text-sm';
        fbT.textContent = `🌟 JACKPOT SUPER! +350 Skor & ${rewardName}`;
        fbD.textContent = q.exp || 'Luar biasa! Kekuatan Item Super langsung aktif!';
        GB.showToast(`🌟 SUPER ITEM: ${rewardName}`, 'super');
        document.getElementById('btn-quiz-continue').textContent = '🌟 Aktifkan & Lanjutkan ▶';
        document.getElementById('btn-quiz-continue').classList.remove('hidden');
      } else if (quizState.mode === 'refill') {
        GB.gameState.score += 60;
        GB.addAmmo(bonus);
        fbT.textContent = `✅ Benar! +60 Skor & +${bonus} Peluru`;
        fbD.textContent = q.exp || 'Luar biasa!';
        document.getElementById('btn-quiz-continue').textContent = `Lanjutkan (+${bonus}⚡) ▶`;
        document.getElementById('btn-quiz-continue').classList.remove('hidden');
      } else {
        GB.gameState.score += 60;
        quizState.portalCorrect++;
        fbT.textContent = '✅ Benar! +60 Skor';
        fbD.textContent = q.exp || 'Satu langkah lebih dekat menutup portal!';
        document.getElementById('quiz-progress-badge').textContent = `Portal: ${quizState.portalCorrect}/2`;
        document.getElementById('btn-quiz-continue').textContent = quizState.portalCorrect >= 2 ? '🌀 Tutup Portal!' : 'Soal Berikutnya (2/2) ▶';
        document.getElementById('btn-quiz-continue').classList.remove('hidden');
      }
      if (quizState.mode !== 'portal' && typeof GB.saveGameSession === 'function') {
        GB.saveGameSession('quiz');
      }
    } else {
      GB.SoundEngine.wrong();
      GB.gameState.wrongCount++;
      GB.gameState.streak = 0;
      btn.className = 'w-full text-left px-3.5 py-3 rounded-2xl bg-rose-500/25 border-2 border-rose-400 text-xs sm:text-sm text-rose-100 flex items-start gap-3';
      fb.className = 'p-3.5 rounded-2xl border bg-rose-950/60 border-rose-500/50 text-rose-100 text-xs sm:text-sm';
      if (quizState.mode === 'super_crystal') {
        fbT.textContent = `💥 Salah! Kristal Super Pecah! (Kunci: ${q.key})`;
        fbD.textContent = (q.exp ? q.exp + ' — ' : '') + 'Kristal Super hanya memiliki 1x kesempatan jawab.';
        document.getElementById('btn-quiz-continue').textContent = 'Kembali ke Permainan';
        document.getElementById('btn-quiz-continue').classList.remove('hidden');
      } else {
        fbT.textContent = `❌ Kurang Tepat (Kunci: ${q.key})`;
        fbD.textContent = q.exp || 'Ayo coba soal lain!';
        document.getElementById('btn-quiz-retry').classList.remove('hidden');
      }
    }
    GB.updateHUD();
  }

  document.getElementById('btn-quiz-retry').addEventListener('click', loadQuizQ);
  document.getElementById('btn-quiz-cancel').addEventListener('click', () => {
    document.getElementById('quiz-modal').classList.add('hidden');
    GB.gameState.paused = false;
  });
  document.getElementById('btn-quiz-continue').addEventListener('click', () => {
    if (quizState.mode === 'portal' && quizState.portalCorrect < 2) {
      loadQuizQ();
      return;
    }
    document.getElementById('quiz-modal').classList.add('hidden');
    if (quizState.mode === 'portal' && quizState.portalCorrect >= 2) {
      GB.gameState.portal.closed = true;
      GB.gameState.score += (GB.gameState.portal.isFinal ? 1000 : 300);
      if (GB.gameState.zoneIndex + 1 < GB.ZONES.length) {
        GB.SoundEngine.fanfare();
        showStageClear();
      } else {
        GB.SoundEngine.grandVictoryFanfare();
        GB.finishGame(true);
      }
    } else {
      GB.gameState.paused = false;
    }
  });

  /* =========================================================================
     2. STAGE CLEAR, PERAYAAN GRAND VICTORY & KIRIM SKOR PER JENJANG
     ========================================================================= */
  function showStageClear() {
    GB.gameState.paused = true;
    if (typeof GB.saveGameSession === 'function') {
      GB.saveGameSession('stage_clear', { nextZoneIndex: GB.gameState.zoneIndex + 1 });
    }
    const z = GB.ZONES[GB.gameState.zoneIndex];
    const nextZ = GB.ZONES[GB.gameState.zoneIndex + 1];
    document.getElementById('sc-zone-title').textContent = `STAGE ${z.id} SELESAI!`;
    document.getElementById('sc-score').textContent = GB.gameState.score;
    document.getElementById('sc-next-zone').textContent = `Stage ${nextZ.id}: ${nextZ.name}${nextZ.bossArenaX ? ' [BOS]' : ''}`;
    document.getElementById('sc-super-unlock-banner').classList.toggle('hidden', z.id !== 3);

    const stars = GB.gameState.starsInZone;
    [1, 2, 3].forEach(n => {
      const el = document.getElementById('sc-star-' + n);
      el.classList.toggle('opacity-30', n > stars);
      el.classList.toggle('scale-110', n <= stars);
    });
    const grade = stars >= 3 ? 'S' : (stars === 2 ? 'A' : (stars === 1 ? 'B' : 'C'));
    document.getElementById('sc-grade').textContent = grade;
    document.getElementById('stage-clear-modal').classList.remove('hidden');
  }

  document.getElementById('btn-stage-next').addEventListener('click', () => {
    document.getElementById('stage-clear-modal').classList.add('hidden');
    GB.gameState.paused = false;
    GB.loadZone(GB.gameState.zoneIndex + 1);
  });

  let vfxAnimId = null;
  function startVictoryFX() {
    const vCanvas = document.getElementById('victory-fx-canvas');
    if (!vCanvas) return;
    vCanvas.classList.remove('hidden');
    const vCtx = vCanvas.getContext('2d');
    vCanvas.width = window.innerWidth;
    vCanvas.height = window.innerHeight;

    const colors = ['#facc15', '#38bdf8', '#f472b6', '#34d399', '#c084fc', '#fb923c', '#ffffff'];
    const confetti = Array.from({ length: 110 }, () => ({
      x: Math.random() * vCanvas.width,
      y: Math.random() * vCanvas.height - vCanvas.height,
      w: 6 + Math.random() * 7, h: 4 + Math.random() * 5,
      vy: 90 + Math.random() * 140, vx: (Math.random() - 0.5) * 70,
      rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 6,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    const sparks = [];
    let fwTimer = 0;

    function launchFirework() {
      const fx = vCanvas.width * (0.15 + Math.random() * 0.7);
      const fy = vCanvas.height * (0.12 + Math.random() * 0.45);
      const baseCol = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 36; i++) {
        const a = (Math.PI * 2 * i) / 36 + Math.random() * 0.15;
        const spd = 70 + Math.random() * 180;
        sparks.push({
          x: fx, y: fy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
          life: 0.9 + Math.random() * 0.5, maxLife: 1.4,
          color: i % 3 === 0 ? '#ffffff' : baseCol, r: 2.5 + Math.random() * 2.5
        });
      }
    }
    launchFirework();
    setTimeout(launchFirework, 300);

    let prev = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      vCtx.clearRect(0, 0, vCanvas.width, vCanvas.height);

      fwTimer -= dt;
      if (fwTimer <= 0) { launchFirework(); fwTimer = 0.65 + Math.random() * 0.45; }

      for (const c of confetti) {
        c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vrot * dt;
        if (c.y > vCanvas.height + 20) { c.y = -15; c.x = Math.random() * vCanvas.width; }
        vCtx.save(); vCtx.translate(c.x, c.y); vCtx.rotate(c.rot);
        vCtx.fillStyle = c.color; vCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        vCtx.restore();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 150 * dt; s.life -= dt;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        vCtx.globalAlpha = Math.max(0, s.life / s.maxLife);
        vCtx.fillStyle = s.color;
        vCtx.beginPath(); vCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2); vCtx.fill();
      }
      vCtx.globalAlpha = 1;
      vfxAnimId = requestAnimationFrame(tick);
    }
    vfxAnimId = requestAnimationFrame(tick);
  }

  GB.stopVictoryFX = function () {
    if (vfxAnimId) { cancelAnimationFrame(vfxAnimId); vfxAnimId = null; }
    const vCanvas = document.getElementById('victory-fx-canvas');
    if (vCanvas) vCanvas.classList.add('hidden');
  };

  GB.finishGame = function (isVictory, isEarlyExit = false) {
    const gs = GB.gameState;
    gs.running = false; gs.paused = true;
    GB.SoundEngine.stopBgm();
    if (typeof GB.clearGameSession === 'function') GB.clearGameSession();

    const totalAns = gs.correctCount + gs.wrongCount;
    const acc = totalAns > 0 ? Math.round((gs.correctCount / totalAns) * 100) : 100;
    const sec = Math.floor((Date.now() - gs.startTimeMs) / 1000);
    const durStr = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    const zonaStr = isVictory
      ? 'GRAND VICTORY (10/10 Stage)'
      : (isEarlyExit ? `Stage ${gs.zoneIndex + 1} (Selesai & Simpan)` : `Stage ${gs.zoneIndex + 1} (Game Over)`);
    const nowStr = new Date().toLocaleString('id-ID');

    const endCard = document.getElementById('end-card');
    const endIcon = document.getElementById('end-icon');
    const sunburst = document.getElementById('end-sunburst');
    const rankPill = document.getElementById('end-rank-pill');
    const cheerStrip = document.getElementById('end-celebration-strip');

    if (isVictory) {
      endCard.classList.add('victory-card-glow', 'border-amber-300/70');
      endIcon.textContent = '🏆';
      endIcon.classList.add('trophy-anim');
      sunburst.classList.remove('hidden');
      rankPill.classList.remove('hidden');
      cheerStrip.classList.remove('hidden');
      const rankText = gs.starsTotal >= 24
        ? '👑 GELAR: PENYELAMAT KOSMIK (S+)'
        : (gs.starsTotal >= 15 ? '🌟 GELAR: PAHLAWAN DIMENSI (S)' : '⚔️ GELAR: KSATRIA BINTANG (A)');
      rankPill.textContent = rankText;
      document.getElementById('end-hero-cheer').textContent =
        `${GB.HEROES[GB.selectedHeroId].name.split(' ')[0]} & Seluruh Dimensi Merayakan Kemenangan ${gs.student.name}!`;
      document.getElementById('end-title').textContent = 'GRAND COSMIC VICTORY!';
      document.getElementById('end-subtitle').textContent =
        'Fantastis! Kamu menaklukkan 10 Stage, 4 Bos Monster, dan menutup Final Portal Kosmik!';
      startVictoryFX();
    } else {
      GB.stopVictoryFX();
      endCard.classList.remove('victory-card-glow', 'border-amber-300/70');
      endIcon.textContent = isEarlyExit ? '💾' : '💥';
      endIcon.classList.remove('trophy-anim');
      sunburst.classList.add('hidden');
      rankPill.classList.add('hidden');
      cheerStrip.classList.add('hidden');
      document.getElementById('end-title').textContent = isEarlyExit ? 'SESI SELESAI & TERSIMPAN' : 'GAME OVER';
      document.getElementById('end-subtitle').textContent = isEarlyExit
        ? `Hebat! Progres & skormu sampai Stage ${gs.zoneIndex + 1}/10 berhasil dicatat ke laporan.`
        : 'Heart habis. Jangan menyerah, kumpulkan item dari Kristal Kuis & coba lagi!';
    }

    document.getElementById('end-name').textContent = `${gs.student.name} (${gs.student.kelas} • Kls ${GB.currentGrade})`;
    document.getElementById('end-score').textContent = gs.score;
    document.getElementById('end-stars').textContent = `${gs.starsTotal} / ${GB.TOTAL_STARS_MAX} ⭐`;
    document.getElementById('end-accuracy').textContent = `${acc}% (${gs.correctCount}/${totalAns})`;
    document.getElementById('end-kills').textContent = gs.kills;
    document.getElementById('end-duration').textContent = durStr;

    document.getElementById('pr-title').textContent = GB.appData.config.title;
    document.getElementById('pr-subject').textContent = `Jenjang: Kelas ${GB.currentGrade} • ${GB.appData.config.subject}`;
    document.getElementById('pr-name').textContent = gs.student.name;
    document.getElementById('pr-class').textContent = `Kelas ${GB.currentGrade} (${gs.student.kelas}) / ${gs.student.nipd}`;
    document.getElementById('pr-status').textContent = zonaStr;
    document.getElementById('pr-score').textContent = String(gs.score);
    document.getElementById('pr-stars').textContent = `${gs.starsTotal}/${GB.TOTAL_STARS_MAX}`;
    document.getElementById('pr-accuracy').textContent = `${acc}% (${gs.correctCount}/${totalAns})`;
    document.getElementById('pr-time').textContent = nowStr;

    GB.saveLeaderboardScore({
      name: gs.student.name,
      kelas: gs.student.kelas,
      score: gs.score,
      stars: `${gs.starsTotal}/${GB.TOTAL_STARS_MAX}`
    });
    document.getElementById('end-modal').classList.remove('hidden');

    gs.lastResultPayload = {
      action: 'save_score',
      grade: GB.currentGrade,
      nama: gs.student.name,
      kelas: gs.student.kelas,
      nipd: gs.student.nipd,
      skor: gs.score,
      bintang: `${gs.starsTotal}/${GB.TOTAL_STARS_MAX}`,
      benar_total: `${gs.correctCount}/${totalAns}`,
      zona: zonaStr,
      waktu: nowStr
    };

    if (GB.getCloudUrl()) sendScoreToSheet(gs.lastResultPayload);
    else document.getElementById('sheet-status-box').classList.add('hidden');
  };

  async function sendScoreToSheet(payload) {
    const url = GB.getCloudUrl();
    if (!url) return;
    const box = document.getElementById('sheet-status-box');
    const txt = document.getElementById('sheet-status-text');
    const retry = document.getElementById('btn-sheet-retry');
    box.classList.remove('hidden'); retry.classList.add('hidden');
    txt.textContent = `⏳ Mengirim skor ke tab SkorSiswa_${payload.grade}...`;
    txt.className = 'text-cyan-300';
    try {
      await fetch(url, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(payload) });
      txt.textContent = `✅ Skor berhasil dikirim ke SkorSiswa_${payload.grade}!`;
      txt.className = 'text-emerald-300 font-semibold';
      setTimeout(() => GB.fetchCloudData(false, true), 1800);
    } catch (e) {
      txt.textContent = '❌ Gagal mengirim skor.';
      txt.className = 'text-rose-300 font-semibold';
      retry.classList.remove('hidden');
    }
  }
  document.getElementById('btn-sheet-retry').addEventListener('click', () => {
    if (GB.gameState.lastResultPayload) sendScoreToSheet(GB.gameState.lastResultPayload);
  });
  document.getElementById('btn-end-print').addEventListener('click', () => window.print());

  /* =========================================================================
     3. UI START SCREEN & PANEL GURU MULTI-JENJANG (7, 8, 9)
     ========================================================================= */
  function updateGradeBadgesUI() {
    const g = GB.currentGrade;
    const pill = document.getElementById('start-grade-pill');
    if (pill) pill.textContent = `🎓 Kelas ${g}`;

    const classInput = document.getElementById('input-student-class');
    if (classInput) classInput.placeholder = `Contoh: ${g}A`;

    // Start screen grade selector vs locked mode
    const btnGroup = document.getElementById('start-grade-buttons');
    const lockBadge = document.getElementById('start-grade-lock-badge');
    const lockInfo = document.getElementById('start-grade-locked-info');

    if (GB.isGradeLocked) {
      if (btnGroup) btnGroup.classList.add('hidden');
      if (lockBadge) lockBadge.classList.remove('hidden');
      if (lockInfo) {
        lockInfo.textContent = `Mode Khusus Siswa Kelas ${g}`;
        lockInfo.classList.remove('hidden');
      }
    } else {
      if (btnGroup) btnGroup.classList.remove('hidden');
      if (lockBadge) lockBadge.classList.add('hidden');
      if (lockInfo) lockInfo.classList.add('hidden');
      document.querySelectorAll('.start-grade-btn').forEach(btn => {
        const active = btn.getAttribute('data-grade') === g;
        btn.className = active
          ? 'start-grade-btn game-btn py-2 rounded-xl bg-fuchsia-500/25 border-2 border-fuchsia-400 text-xs font-extrabold text-white'
          : 'start-grade-btn game-btn py-2 rounded-xl bg-slate-900 border-2 border-slate-700 text-xs font-bold text-slate-300 hover:border-slate-500';
      });
    }

    // Teacher Panel grade switcher buttons & dynamic labels
    document.querySelectorAll('.teacher-grade-btn').forEach(btn => {
      const active = btn.getAttribute('data-tgrade') === g;
      btn.className = active
        ? 'teacher-grade-btn game-btn px-3 py-1 rounded-lg bg-fuchsia-500 text-slate-950 text-xs font-extrabold shadow'
        : 'teacher-grade-btn game-btn px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold';
    });

    const targetEl = document.getElementById('teacher-sheet-target');
    if (targetEl) targetEl.textContent = `Tab Sheet: Pengaturan_${g} • BankSoal_${g} • SkorSiswa_${g}`;
    const h1 = document.getElementById('tab1-grade-heading');
    if (h1) h1.textContent = `📘 Identitas Modul (Kelas ${g})`;
    const h2 = document.getElementById('tab2-excel-heading');
    if (h2) h2.textContent = `📊 Kelola Soal Kelas ${g} dengan Excel (.xlsx)`;
    const saveBtn = document.getElementById('btn-save-modul-all');
    if (saveBtn) saveBtn.textContent = `💾 Simpan Pengaturan Kelas ${g} ke Cloud`;
  }

  GB.syncUI = function () {
    document.getElementById('start-title').textContent = GB.appData.config.title;
    document.getElementById('start-subject-badge').innerHTML =
      `<span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span><span>${GB.escapeHtml(GB.appData.config.subject)}</span>`;
    document.getElementById('start-objective').textContent = GB.appData.config.objective;
    document.getElementById('start-question-count').textContent = `${GB.appData.questions.length} Soal Aktif`;
    document.getElementById('tab-soal-count').textContent = GB.appData.questions.length;
    if (GB.getCloudUrl()) document.getElementById('cloud-sync-pill').classList.remove('hidden');

    updateGradeBadgesUI();
    GB.renderLeaderboard();
    if (typeof GB.renderResumeCard === 'function') GB.renderResumeCard();

    if (!GB.IS_TEACHER_MODE) {
      document.querySelectorAll('.teacher-only-btn').forEach(el => el.classList.add('hidden'));
    }
  };

  function getBaseShareUrl() {
    return window.location.origin && window.location.origin !== 'null'
      ? window.location.origin + window.location.pathname
      : 'https://username-anda.github.io/super-adventure-edu/';
  }

  function updateShareLinks() {
    const base = getBaseShareUrl();
    const map = {
      'share-url-7': base + '?kelas=7',
      'share-url-8': base + '?kelas=8',
      'share-url-9': base + '?kelas=9',
      'share-url-guru': base + '?panel=guru'
    };
    Object.keys(map).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = map[id];
    });
  }

  function copyTextSafe(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => GB.showToast(successMsg, 'success')).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }
  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); GB.showToast(successMsg, 'success'); } catch (e) {}
    ta.remove();
  }

  // Event tombol pilih jenjang di Layar Awal
  document.querySelectorAll('.start-grade-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (GB.isGradeLocked) return;
      const g = btn.getAttribute('data-grade');
      if (g !== GB.currentGrade) GB.switchGrade(g, { showNotif: false, noCache: false });
    });
  });

  // Event tombol pindah jenjang di Panel Guru
  document.querySelectorAll('.teacher-grade-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = btn.getAttribute('data-tgrade');
      if (g !== GB.currentGrade) {
        GB.showToast(`Memuat pengaturan & soal Kelas ${g}...`, 'info');
        GB.switchGrade(g, { showNotif: true, noCache: true });
      }
    });
  });

  const btnOpenTeacher = document.getElementById('btn-open-teacher-start');
  if (btnOpenTeacher) {
    btnOpenTeacher.addEventListener('click', () => {
      if (!GB.IS_TEACHER_MODE) return;
      document.getElementById('input-pin-login').value = '';
      document.getElementById('pin-error-msg').classList.add('hidden');
      document.getElementById('pin-modal').classList.remove('hidden');
      setTimeout(() => document.getElementById('input-pin-login').focus(), 80);
    });
  }
  document.getElementById('btn-pin-cancel').addEventListener('click', () => document.getElementById('pin-modal').classList.add('hidden'));

  function checkPin() {
    if (document.getElementById('input-pin-login').value.trim() === String(GB.appData.config.teacherPin || '1234')) {
      document.getElementById('pin-modal').classList.add('hidden');
      openTeacherPanel();
    } else {
      document.getElementById('pin-error-msg').classList.remove('hidden');
    }
  }
  document.getElementById('btn-pin-submit').addEventListener('click', checkPin);
  document.getElementById('input-pin-login').addEventListener('keydown', e => { if (e.key === 'Enter') checkPin(); });

  function toggleMaxAmmoWrap() {
    document.getElementById('wrap-max-ammo').classList.toggle('hidden', document.getElementById('set-uncapped-ammo').checked);
  }
  document.getElementById('set-uncapped-ammo').addEventListener('change', toggleMaxAmmoWrap);
  document.getElementById('set-start-ammo').addEventListener('input', e => document.getElementById('lbl-start-ammo').textContent = e.target.value);
  document.getElementById('set-max-ammo').addEventListener('input', e => document.getElementById('lbl-max-ammo').textContent = e.target.value);

  const elStartHearts = document.getElementById('set-start-hearts');
  const elMaxHearts = document.getElementById('set-max-hearts');
  elStartHearts.addEventListener('input', () => {
    const sh = Number(elStartHearts.value);
    document.getElementById('lbl-start-hearts').textContent = `${sh} ❤️`;
    if (Number(elMaxHearts.value) < sh) {
      elMaxHearts.value = sh;
      document.getElementById('lbl-max-hearts').textContent = `${sh} ❤️`;
    }
  });
  elMaxHearts.addEventListener('input', () => {
    const mh = Number(elMaxHearts.value);
    document.getElementById('lbl-max-hearts').textContent = `${mh} ❤️`;
    if (Number(elStartHearts.value) > mh) {
      elStartHearts.value = mh;
      document.getElementById('lbl-start-hearts').textContent = `${mh} ❤️`;
    }
  });

  GB.refreshTeacherPanelFields = function () {
    const modal = document.getElementById('teacher-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    document.getElementById('cfg-title').value = GB.appData.config.title;
    document.getElementById('cfg-subject').value = GB.appData.config.subject;
    document.getElementById('cfg-objective').value = GB.appData.config.objective;
    document.getElementById('cfg-sheet-url').value = GB.getCloudUrl();
    document.getElementById('set-start-zone').value = String(GB.appData.settings.startZone || 0);

    const sh = Math.max(1, Math.min(10, Number(GB.appData.settings.startHearts) || 3));
    const mh = Math.max(sh, Math.min(10, Number(GB.appData.settings.maxHearts) || 5));
    elStartHearts.value = sh; document.getElementById('lbl-start-hearts').textContent = `${sh} ❤️`;
    elMaxHearts.value = mh; document.getElementById('lbl-max-hearts').textContent = `${mh} ❤️`;

    document.getElementById('set-start-ammo').value = GB.appData.settings.startAmmo;
    document.getElementById('lbl-start-ammo').textContent = GB.appData.settings.startAmmo;
    document.getElementById('set-uncapped-ammo').checked = Boolean(GB.appData.settings.uncappedAmmo);
    document.getElementById('set-max-ammo').value = GB.appData.settings.maxAmmo;
    document.getElementById('lbl-max-ammo').textContent = GB.appData.settings.maxAmmo;
    document.getElementById('set-ammo-bonus').value = String(GB.appData.settings.ammoBonus);
    document.getElementById('set-unlimited-ammo').checked = Boolean(GB.appData.settings.unlimitedAmmo);
    toggleMaxAmmoWrap();
    updateGradeBadgesUI();
    updateShareLinks();
    resetQForm();
    renderQuestionList();
  };

  function openTeacherPanel() {
    if (!GB.IS_TEACHER_MODE) return;
    document.getElementById('teacher-modal').classList.remove('hidden');
    GB.refreshTeacherPanelFields();
  }
  document.getElementById('btn-teacher-close').addEventListener('click', () => document.getElementById('teacher-modal').classList.add('hidden'));

  document.querySelectorAll('.teacher-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.getAttribute('data-tab');
      document.querySelectorAll('.teacher-tab').forEach(b => {
        b.className = 'teacher-tab px-3.5 py-2 text-xs font-semibold rounded-t-xl border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap';
      });
      btn.className = 'teacher-tab px-3.5 py-2 text-xs font-bold rounded-t-xl border-b-2 border-cyan-400 text-cyan-300 bg-slate-800/60 whitespace-nowrap';
      document.querySelectorAll('.teacher-tab-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(t).classList.remove('hidden');
    });
  });

  document.getElementById('btn-save-modul-all').addEventListener('click', () => {
    const sh = Math.max(1, Math.min(10, Number(elStartHearts.value) || 3));
    const mh = Math.max(sh, Math.min(10, Number(elMaxHearts.value) || 5));
    GB.appData.config.title = document.getElementById('cfg-title').value.trim() || GB.DEFAULT_DATA.config.title;
    GB.appData.config.subject = document.getElementById('cfg-subject').value.trim() || `Materi Kelas ${GB.currentGrade}`;
    GB.appData.config.objective = document.getElementById('cfg-objective').value.trim() || GB.DEFAULT_DATA.config.objective;
    GB.appData.settings.startZone = Number(document.getElementById('set-start-zone').value) || 0;
    GB.appData.settings.startHearts = sh;
    GB.appData.settings.maxHearts = mh;
    GB.appData.settings.startAmmo = Number(document.getElementById('set-start-ammo').value) || 15;
    GB.appData.settings.uncappedAmmo = document.getElementById('set-uncapped-ammo').checked;
    GB.appData.settings.maxAmmo = Number(document.getElementById('set-max-ammo').value) || 30;
    GB.appData.settings.ammoBonus = Number(document.getElementById('set-ammo-bonus').value) || 10;
    GB.appData.settings.unlimitedAmmo = document.getElementById('set-unlimited-ammo').checked;
    GB.saveAppData(); GB.syncUI();
    GB.showToast(`Pengaturan Modul, Heart & Peluru Kelas ${GB.currentGrade} disimpan!`, 'success');
    GB.autoSyncCloud();
  });

  document.getElementById('btn-save-pin').addEventListener('click', () => {
    const p = document.getElementById('cfg-new-pin').value.trim();
    if (p.length < 4) return GB.showToast('PIN minimal 4 karakter!', 'warn');
    GB.appData.config.teacherPin = p;
    GB.saveAppData();
    document.getElementById('cfg-new-pin').value = '';
    GB.showToast('PIN Guru berhasil diubah untuk semua jenjang!', 'success');
    GB.autoSyncCloud();
  });

  function renderQuestionList() {
    const wrap = document.getElementById('question-list-container');
    document.getElementById('tab-soal-count').textContent = GB.appData.questions.length;
    wrap.innerHTML = GB.appData.questions.map((it, idx) => `
      <div class="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1">
        <div class="flex items-start justify-between gap-2">
          <div class="text-xs font-semibold text-slate-100"><span class="text-cyan-400">#${idx + 1}</span> ${GB.escapeHtml(it.q)}</div>
          <div class="flex gap-1 shrink-0">
            <button data-edit="${idx}" type="button" class="px-2 py-1 rounded-lg bg-indigo-500/20 text-indigo-200 text-[10px] font-bold">Edit</button>
            <button data-del="${idx}" type="button" class="px-2 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-[10px] font-bold">Hapus</button>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-1 text-[11px] text-slate-400">
          <div class="${it.key === 'A' ? 'text-emerald-300 font-bold' : ''}">A. ${GB.escapeHtml(it.a)}</div>
          <div class="${it.key === 'B' ? 'text-emerald-300 font-bold' : ''}">B. ${GB.escapeHtml(it.b)}</div>
          <div class="${it.key === 'C' ? 'text-emerald-300 font-bold' : ''}">C. ${GB.escapeHtml(it.c)}</div>
          <div class="${it.key === 'D' ? 'text-emerald-300 font-bold' : ''}">D. ${GB.escapeHtml(it.d)}</div>
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.getAttribute('data-edit'));
      const it = GB.appData.questions[i];
      document.getElementById('qform-index').value = i;
      document.getElementById('qform-heading').textContent = `Edit Soal #${i + 1} (Kelas ${GB.currentGrade})`;
      document.getElementById('btn-qform-cancel').classList.remove('hidden');
      document.getElementById('qform-q').value = it.q;
      document.getElementById('qform-a').value = it.a;
      document.getElementById('qform-b').value = it.b;
      document.getElementById('qform-c').value = it.c;
      document.getElementById('qform-d').value = it.d;
      document.getElementById('qform-key').value = it.key;
      document.getElementById('qform-exp').value = it.exp || '';
    }));

    wrap.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
      if (GB.appData.questions.length <= 1) return GB.showToast('Minimal 1 soal harus ada.', 'warn');
      GB.appData.questions.splice(Number(b.getAttribute('data-del')), 1);
      GB.saveAppData(); renderQuestionList(); GB.syncUI(); GB.autoSyncCloud();
    }));
  }

  function resetQForm() {
    document.getElementById('qform-index').value = '-1';
    document.getElementById('qform-heading').textContent = `Tambah Soal Baru (Kelas ${GB.currentGrade})`;
    document.getElementById('btn-qform-cancel').classList.add('hidden');
    ['qform-q', 'qform-a', 'qform-b', 'qform-c', 'qform-d', 'qform-exp'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('qform-key').value = 'A';
  }
  document.getElementById('btn-qform-cancel').addEventListener('click', resetQForm);
  document.getElementById('btn-qform-save').addEventListener('click', () => {
    const q = document.getElementById('qform-q').value.trim();
    const a = document.getElementById('qform-a').value.trim();
    const b = document.getElementById('qform-b').value.trim();
    const c = document.getElementById('qform-c').value.trim();
    const d = document.getElementById('qform-d').value.trim();
    const key = document.getElementById('qform-key').value;
    const exp = document.getElementById('qform-exp').value.trim();
    if (!q || !a || !b || !c || !d) return GB.showToast('Lengkapi pertanyaan & opsi A-D!', 'warn');
    const i = Number(document.getElementById('qform-index').value);
    if (i >= 0) GB.appData.questions[i] = { q, a, b, c, d, key, exp };
    else GB.appData.questions.push({ q, a, b, c, d, key, exp });
    GB.saveAppData(); resetQForm(); renderQuestionList(); GB.syncUI();
    GB.showToast(`Soal Kelas ${GB.currentGrade} tersimpan!`, 'success');
    GB.autoSyncCloud();
  });

  // Excel Template, Ekspor, Impor (Nama file menyertakan jenjang kelas)
  document.getElementById('btn-download-template').addEventListener('click', () => {
    if (typeof XLSX === 'undefined') return GB.showToast('Library Excel belum termuat.', 'error');
    const ws = XLSX.utils.json_to_sheet([{
      Pertanyaan: 'Contoh: 7 × 8 = ...', Opsi_A: '54', Opsi_B: '56', Opsi_C: '58', Opsi_D: '64', Kunci: 'B', Pembahasan: '7 dikali 8 sama dengan 56.'
    }]);
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Template_Soal');
    XLSX.writeFile(wb, `Template_Soal_Kelas${GB.currentGrade}.xlsx`);
  });

  document.getElementById('btn-export-excel').addEventListener('click', () => {
    if (typeof XLSX === 'undefined') return GB.showToast('Library Excel belum termuat.', 'error');
    const ws = XLSX.utils.json_to_sheet(GB.appData.questions.map(i => ({
      Pertanyaan: i.q, Opsi_A: i.a, Opsi_B: i.b, Opsi_C: i.c, Opsi_D: i.d, Kunci: i.key, Pembahasan: i.exp || ''
    })));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, `BankSoal_Kls${GB.currentGrade}`);
    XLSX.writeFile(wb, `Bank_Soal_Kelas${GB.currentGrade}.xlsx`);
  });

  const excelInput = document.getElementById('input-import-excel');
  document.getElementById('btn-trigger-import').addEventListener('click', () => excelInput.click());
  excelInput.addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    const rd = new FileReader();
    rd.onload = ev => {
      try {
        const wb = XLSX.read(new Uint8Array(ev.target.result), { type: 'array' });
        const json = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
        const imp = [];
        for (const r of json) {
          const q = String(r.Pertanyaan ?? '').trim();
          const a = String(r.Opsi_A ?? '').trim();
          const b = String(r.Opsi_B ?? '').trim();
          const c = String(r.Opsi_C ?? '').trim();
          const d = String(r.Opsi_D ?? '').trim();
          const key = String(r.Kunci ?? 'A').trim().toUpperCase();
          const exp = String(r.Pembahasan ?? '').trim();
          if (q && a && b && c && d && ['A', 'B', 'C', 'D'].includes(key)) imp.push({ q, a, b, c, d, key, exp });
        }
        if (!imp.length) return GB.showToast('Kolom Excel tidak sesuai template.', 'error');
        GB.appData.questions = imp;
        GB.saveAppData(); renderQuestionList(); GB.syncUI();
        GB.showToast(`Berhasil mengimpor ${imp.length} soal untuk Kelas ${GB.currentGrade}!`, 'success');
        GB.autoSyncCloud();
      } catch (err) {
        GB.showToast('Gagal membaca file Excel.', 'error');
      } finally {
        excelInput.value = '';
      }
    };
    rd.readAsArrayBuffer(file);
  });

  // Cloud Sync Buttons, Copy GAS & Copy Link per Jenjang
  document.getElementById('btn-sync-push').addEventListener('click', () => GB.pushCloudData(false));
  document.getElementById('btn-sync-pull').addEventListener('click', async () => {
    const url = document.getElementById('cfg-sheet-url').value.trim();
    if (!url) return GB.showToast('Isi URL Web App dulu!', 'warn');
    GB.setSharedCloudUrl(url);
    GB.saveAppData();
    await GB.fetchCloudData(true, true);
  });
  document.getElementById('btn-test-sheet').addEventListener('click', async () => {
    const url = document.getElementById('cfg-sheet-url').value.trim();
    if (!url) return GB.showToast('Isi URL Web App dulu!', 'warn');
    try {
      await fetch(url, {
        method: 'POST', mode: 'no-cors',
        body: new URLSearchParams({
          action: 'save_score', grade: GB.currentGrade,
          nama: 'TES GURU', kelas: `${GB.currentGrade}-TEST`, nipd: '000',
          skor: 999, bintang: '30/30', benar_total: '10/10', zona: 'TES OK',
          waktu: new Date().toLocaleString('id-ID')
        })
      });
      GB.showToast(`Data tes terkirim! Cek tab SkorSiswa_${GB.currentGrade} di Spreadsheet.`, 'success');
    } catch (e) {
      GB.showToast('Gagal mengirim tes.', 'error');
    }
  });
  document.getElementById('btn-copy-gas').addEventListener('click', () => {
    copyTextSafe(document.getElementById('gas-code-box').textContent, 'Kode Apps Script Multi-Jenjang disalin!');
  });

  document.querySelectorAll('.btn-copy-share').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-copy-link');
      const el = document.getElementById('share-url-' + target);
      if (!el) return;
      const label = target === 'guru' ? 'Link Khusus Guru' : `Link Siswa Kelas ${target}`;
      copyTextSafe(el.textContent, `${label} berhasil disalin!`);
    });
  });

  document.getElementById('btn-teacher-reset').addEventListener('click', () => {
    const g = GB.currentGrade;
    GB.showConfirm(`Reset Data Kelas ${g}?`, `Kembalikan modul, pengaturan Heart, peluru, dan bank soal khusus Kelas ${g} ke bawaan default?`, () => {
      const currentUrl = GB.getCloudUrl();
      GB.appData = GB.getDefaultDataForGrade(g);
      GB.appData.config.sheetUrl = currentUrl;
      GB.saveAppData(g); GB.syncUI(); GB.refreshTeacherPanelFields();
      GB.showToast(`Data Kelas ${g} dikembalikan ke default.`, 'info');
      GB.autoSyncCloud();
    });
  });

  /* =========================================================================
     4. EVENT LISTENERS: HERO, HUD, FULLSCREEN, KEYBOARD & MULTI-TOUCH GAMEPAD
     ========================================================================= */
  document.querySelectorAll('.hero-card').forEach(c => {
    c.addEventListener('click', () => {
      GB.selectedHeroId = c.getAttribute('data-hero');
      document.querySelectorAll('.hero-card').forEach(x => {
        x.className = 'hero-card game-btn p-2.5 sm:p-3 rounded-2xl bg-slate-900/80 border-2 border-slate-700 hover:border-slate-500 text-left flex flex-col gap-1';
      });
      c.className = 'hero-card game-btn p-2.5 sm:p-3 rounded-2xl bg-cyan-500/20 border-2 border-cyan-400 text-left flex flex-col gap-1';
    });
  });

  document.getElementById('btn-start-game').addEventListener('click', GB.startNewGame);

  const btnRefreshLb = document.getElementById('btn-refresh-lb');
  if (btnRefreshLb) {
    btnRefreshLb.addEventListener('click', async () => {
      if (!GB.getCloudUrl()) return GB.showToast('URL Cloud belum diatur di Panel Guru (Tab 3).', 'warn');
      btnRefreshLb.disabled = true; btnRefreshLb.classList.add('opacity-50');
      await GB.fetchCloudData(true, true);
      btnRefreshLb.disabled = false; btnRefreshLb.classList.remove('opacity-50');
    });
  }

  document.getElementById('btn-hud-refill').addEventListener('click', () => {
    if (GB.gameState.running && !GB.gameState.paused) GB.openQuiz('refill');
  });
  document.getElementById('btn-hud-bgm').addEventListener('click', e => {
    GB.SoundEngine.bgmOn = !GB.SoundEngine.bgmOn;
    e.currentTarget.textContent = GB.SoundEngine.bgmOn ? '🎵' : '🔇';
    e.currentTarget.classList.toggle('opacity-50', !GB.SoundEngine.bgmOn);
  });
  document.getElementById('btn-hud-sfx').addEventListener('click', e => {
    GB.SoundEngine.sfxOn = !GB.SoundEngine.sfxOn;
    e.currentTarget.textContent = GB.SoundEngine.sfxOn ? '🔊' : '🔇';
  });

  document.getElementById('btn-hud-fullscreen').addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (e) {
      GB.showToast('Putar HP ke mode Landscape untuk tampilan penuh yang lebih lega!', 'info');
    }
  });

  document.getElementById('btn-hud-home').addEventListener('click', () => {
    if (typeof GB.openHomeExitModal === 'function') {
      GB.openHomeExitModal();
    } else {
      GB.stopVictoryFX();
      GB.gameState.running = false; GB.gameState.paused = true; GB.SoundEngine.stopBgm();
      document.getElementById('game-screen').classList.add('hidden');
      document.getElementById('start-screen').classList.remove('hidden');
      GB.syncUI();
    }
  });

  document.getElementById('btn-end-replay').addEventListener('click', GB.startNewGame);
  document.getElementById('btn-end-home').addEventListener('click', () => {
    GB.stopVictoryFX();
    document.getElementById('end-modal').classList.add('hidden');
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('start-screen').classList.remove('hidden');
    GB.syncUI();
    if (GB.getCloudUrl()) GB.fetchCloudData(false, true);
  });

  // Keyboard Controls
  window.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') GB.keys.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') GB.keys.right = true;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      if (GB.gameState.running && !GB.gameState.paused) e.preventDefault();
      if (!e.repeat) GB.requestJump();
    }
    if (e.code === 'KeyF' || e.code === 'KeyJ') GB.shootPulse();
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') GB.triggerDash();
    if (e.code === 'KeyE' && GB.gameState.running && !GB.gameState.paused) GB.openQuiz('refill');
  });
  window.addEventListener('keyup', e => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') GB.keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') GB.keys.right = false;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') GB.releaseJump();
  });

  // Multi-Touch Gamepad
  function bindHold(id, onDown, onUp) {
    const el = document.getElementById(id);
    if (!el) return;
    const down = e => { e.preventDefault(); el.classList.add('pressed'); onDown(); };
    const up = e => { e.preventDefault(); el.classList.remove('pressed'); onUp(); };
    el.addEventListener('touchstart', down, { passive: false });
    el.addEventListener('touchend', up, { passive: false });
    el.addEventListener('touchcancel', up, { passive: false });
    el.addEventListener('mousedown', down);
    el.addEventListener('mouseup', up);
    el.addEventListener('mouseleave', up);
  }
  bindHold('ctrl-left', () => { GB.keys.left = true; }, () => { GB.keys.left = false; });
  bindHold('ctrl-right', () => { GB.keys.right = true; }, () => { GB.keys.right = false; });
  bindHold('ctrl-jump', GB.requestJump, GB.releaseJump);

  function bindTap(id, fn) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('touchstart', e => { e.preventDefault(); el.classList.add('pressed'); fn(); }, { passive: false });
    el.addEventListener('touchend', e => { e.preventDefault(); el.classList.remove('pressed'); }, { passive: false });
    el.addEventListener('mousedown', e => { e.preventDefault(); fn(); });
  }
  bindTap('ctrl-shoot', GB.shootPulse);
  bindTap('ctrl-dash', GB.triggerDash);

  /* =========================================================================
     5. INISIALISASI APLIKASI
     ========================================================================= */
  function initApp() {
    GB.syncUI();
    GB.resizeCanvas();
    requestAnimationFrame(GB.gameLoop);
    GB.fetchCloudData(false, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
  window.addEventListener('load', GB.resizeCanvas);
})(window.GB);