window.GB = window.GB || {};

(function (GB) {
  'use strict';

  GB.getSaveSessionKey = function (grade) {
    return 'super_adventure_edu_v6_session_g' + (grade || GB.currentGrade || '7');
  };

  // Simpan progres sesi saat ini ke localStorage HP/browser (dipisah per jenjang 7/8/9)
  GB.saveGameSession = function (reason = 'auto', opts = {}) {
    const gs = GB.gameState;
    if (!gs || !gs.player || !gs.student || !gs.student.name) return false;

    const p = gs.player;
    const isStageClear = opts && typeof opts.nextZoneIndex === 'number';
    const targetZone = isStageClear ? opts.nextZoneIndex : gs.zoneIndex;
    const elapsedSec = Math.max(0, Math.floor((Date.now() - (gs.startTimeMs || Date.now())) / 1000));

    // Jika sedang melayang di atas jurang saat disimpan, amankan posisi ke titik respawn terakhir
    const safeX = isStageClear ? 90 : Math.round(p.onGround ? p.x : gs.respawn.x);
    const safeY = isStageClear ? 420 : Math.round(p.onGround ? p.y : gs.respawn.y);

    const payload = {
      version: 1,
      grade: GB.currentGrade,
      reason,
      savedAt: Date.now(),
      heroId: GB.selectedHeroId || 'aether',
      student: {
        name: gs.student.name,
        kelas: gs.student.kelas,
        nipd: gs.student.nipd || '-'
      },
      zoneIndex: Math.max(0, Math.min(GB.TOTAL_STAGES - 1, targetZone)),
      score: Number(gs.score) || 0,
      kills: Number(gs.kills) || 0,
      starsTotal: Number(gs.starsTotal) || 0,
      starsInZone: isStageClear ? 0 : (Number(gs.starsInZone) || 0),
      correctCount: Number(gs.correctCount) || 0,
      wrongCount: Number(gs.wrongCount) || 0,
      streak: Number(gs.streak) || 0,
      sessionMaxAmmoBonus: Number(gs.sessionMaxAmmoBonus) || 0,
      elapsedSec,
      checkpointReached: isStageClear ? false : Boolean(gs.checkpointReached),
      respawn: isStageClear ? { x: 90, y: 420 } : { x: Math.round(gs.respawn.x), y: Math.round(gs.respawn.y) },
      player: {
        x: safeX,
        y: safeY,
        hp: Math.max(1, Number(p.hp) || 1),
        maxHp: Math.max(1, Number(p.maxHp) || 3),
        shield: Boolean(p.shield),
        ammo: Number(p.ammo) || 0
      },
      // Catat bintang & kristal yang sudah diambil di stage ini agar tidak bisa di-farming saat reload
      collectedStarIndices: isStageClear
        ? []
        : gs.starCoins.map((s, i) => (s.collected ? i : -1)).filter(i => i >= 0),
      usedCrystalIndices: isStageClear
        ? []
        : gs.crystals.map((c, i) => (c.used ? i : -1)).filter(i => i >= 0)
    };

    try {
      localStorage.setItem(GB.getSaveSessionKey(GB.currentGrade), JSON.stringify(payload));
      return true;
    } catch (e) {
      return false;
    }
  };

  GB.loadGameSession = function (grade) {
    try {
      const raw = localStorage.getItem(GB.getSaveSessionKey(grade || GB.currentGrade));
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || !data.student || !data.student.name || typeof data.zoneIndex !== 'number') return null;
      return data;
    } catch (e) {
      return null;
    }
  };

  GB.clearGameSession = function (grade) {
    try {
      localStorage.removeItem(GB.getSaveSessionKey(grade || GB.currentGrade));
    } catch (e) {}
    GB.renderResumeCard();
  };

  function hasMeaningfulProgress(save) {
    if (!save) return false;
    return (
      save.zoneIndex > 0 ||
      save.checkpointReached ||
      save.score > 0 ||
      save.correctCount > 0 ||
      save.starsTotal > 0
    );
  }

  // Tampilkan atau sembunyikan Kartu "Sesi Tersimpan" di Layar Awal
  GB.renderResumeCard = function () {
    const box = document.getElementById('resume-session-box');
    const infoEl = document.getElementById('resume-session-info');
    const metaEl = document.getElementById('resume-session-meta');
    if (!box) return;

    const save = GB.loadGameSession(GB.currentGrade);
    if (!hasMeaningfulProgress(save)) {
      box.classList.add('hidden');
      return;
    }

    const stageNum = save.zoneIndex + 1;
    const cpLabel = save.checkpointReached ? ' • 🏁 Checkpoint' : '';
    if (infoEl) {
      infoEl.textContent = `${save.student.name} (${save.student.kelas}) — Stage ${stageNum}/10${cpLabel}`;
    }
    if (metaEl) {
      metaEl.textContent = `Skor: ${save.score} • ⭐ ${save.starsTotal}/${GB.TOTAL_STARS_MAX} • ❤️ ${save.player.hp}/${save.player.maxHp}`;
    }
    box.classList.remove('hidden');
  };

  // Lanjutkan permainan persis dari sesi yang tersimpan di HP
  GB.resumeSavedGame = function () {
    const save = GB.loadGameSession(GB.currentGrade);
    if (!save) {
      GB.showToast('Tidak ada sesi tersimpan ditemukan.', 'warn');
      return;
    }
    if (typeof GB.stopVictoryFX === 'function') GB.stopVictoryFX();

    // Pulihkan pilihan Hero & kolom identitas di Layar Awal
    if (save.heroId && GB.HEROES[save.heroId]) {
      GB.selectedHeroId = save.heroId;
      document.querySelectorAll('.hero-card').forEach(x => {
        const isSel = x.getAttribute('data-hero') === save.heroId;
        x.className = isSel
          ? 'hero-card game-btn p-2.5 sm:p-3 rounded-2xl bg-cyan-500/20 border-2 border-cyan-400 text-left flex flex-col gap-1'
          : 'hero-card game-btn p-2.5 sm:p-3 rounded-2xl bg-slate-900/80 border-2 border-slate-700 hover:border-slate-500 text-left flex flex-col gap-1';
      });
    }

    const nameIn = document.getElementById('input-student-name');
    const classIn = document.getElementById('input-student-class');
    const nipdIn = document.getElementById('input-student-nipd');
    if (nameIn) nameIn.value = save.student.name || '';
    if (classIn) classIn.value = save.student.kelas || '';
    if (nipdIn) nipdIn.value = save.student.nipd === '-' ? '' : (save.student.nipd || '');

    const gs = GB.gameState;
    gs.student = { ...save.student };
    gs.score = Number(save.score) || 0;
    gs.kills = Number(save.kills) || 0;
    gs.starsTotal = Number(save.starsTotal) || 0;
    gs.correctCount = Number(save.correctCount) || 0;
    gs.wrongCount = Number(save.wrongCount) || 0;
    gs.streak = Number(save.streak) || 0;
    gs.sessionMaxAmmoBonus = Number(save.sessionMaxAmmoBonus) || 0;
    gs.startTimeMs = Date.now() - (Number(save.elapsedSec) || 0) * 1000;
    gs.player = null;
    gs.running = true;
    gs.paused = false;

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('end-modal').classList.add('hidden');
    document.getElementById('stage-clear-modal').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');

    GB.SoundEngine.init();
    GB.resizeCanvas();

    const safeZoneIdx = Math.max(0, Math.min(GB.TOTAL_STAGES - 1, save.zoneIndex));
    GB.loadZone(safeZoneIdx, true);

    // Terapkan ulang posisi, checkpoint, nyawa, peluru, bintang & kristal yang sudah diambil
    gs.checkpointReached = Boolean(save.checkpointReached);
    gs.respawn = save.respawn ? { ...save.respawn } : { x: 90, y: 420 };
    gs.starsInZone = Number(save.starsInZone) || 0;

    const p = gs.player;
    if (p && save.player) {
      p.maxHp = Math.max(1, Number(save.player.maxHp) || p.maxHp);
      p.hp = Math.min(p.maxHp, Math.max(1, Number(save.player.hp) || p.hp));
      p.shield = Boolean(save.player.shield);
      p.ammo = Math.max(0, Number(save.player.ammo) || 0);
      p.x = Math.max(10, Number(save.player.x) || 90);
      p.y = Math.min(450, Math.max(40, Number(save.player.y) || 420));
    }

    (save.collectedStarIndices || []).forEach(idx => {
      if (gs.starCoins[idx]) gs.starCoins[idx].collected = true;
    });
    (save.usedCrystalIndices || []).forEach(idx => {
      if (gs.crystals[idx]) gs.crystals[idx].used = true;
    });

    GB.updateHUD();
    GB.showToast(`💾 Melanjutkan Stage ${safeZoneIdx + 1}/10 — Skor ${gs.score}!`, 'success');
  };

  // Kirim skor langsung dari Kartu Sesi Tersimpan (tanpa lanjut bermain)
  GB.finishSavedSessionNow = function () {
    const save = GB.loadGameSession(GB.currentGrade);
    if (!save) return;

    GB.showConfirm(
      'Kirim Skor Sesi Tersimpan?',
      `Skor ${save.score} milik ${save.student.name} (${save.student.kelas}) di Stage ${save.zoneIndex + 1}/10 akan dikirim ke Google Spreadsheet dan sesi tersimpan di HP akan diselesaikan.`,
      () => {
        const gs = GB.gameState;
        gs.student = { ...save.student };
        gs.zoneIndex = Math.max(0, Math.min(GB.TOTAL_STAGES - 1, save.zoneIndex));
        gs.score = Number(save.score) || 0;
        gs.kills = Number(save.kills) || 0;
        gs.starsTotal = Number(save.starsTotal) || 0;
        gs.correctCount = Number(save.correctCount) || 0;
        gs.wrongCount = Number(save.wrongCount) || 0;
        gs.startTimeMs = Date.now() - (Number(save.elapsedSec) || 0) * 1000;
        if (save.heroId && GB.HEROES[save.heroId]) GB.selectedHeroId = save.heroId;

        if (typeof GB.finishGame === 'function') {
          GB.finishGame(false, true);
        }
      }
    );
  };

  // Buka Dialog 3 Pilihan saat tombol 🏠 diklik di tengah permainan
  GB.openHomeExitModal = function () {
    const gs = GB.gameState;
    const modal = document.getElementById('home-exit-modal');
    if (!gs.running || !modal) {
      if (typeof GB.stopVictoryFX === 'function') GB.stopVictoryFX();
      gs.running = false;
      gs.paused = true;
      GB.SoundEngine.stopBgm();
      document.getElementById('game-screen').classList.add('hidden');
      document.getElementById('start-screen').classList.remove('hidden');
      GB.syncUI();
      return;
    }

    gs.paused = true;
    const z = GB.ZONES[gs.zoneIndex] || { id: gs.zoneIndex + 1, name: '' };
    const totalAns = gs.correctCount + gs.wrongCount;
    const acc = totalAns > 0 ? Math.round((gs.correctCount / totalAns) * 100) : 100;

    const elStage = document.getElementById('exit-stage-info');
    const elScore = document.getElementById('exit-score-info');
    const elMeta = document.getElementById('exit-meta-info');
    if (elStage) elStage.textContent = `Stage ${z.id}/10: ${z.name}`;
    if (elScore) elScore.textContent = String(gs.score);
    if (elMeta) elMeta.textContent = `⭐ ${gs.starsTotal}/${GB.TOTAL_STARS_MAX} • Akurasi ${acc}%`;

    modal.classList.remove('hidden');
  };

  // Bind tombol-tombol Kartu Resume & Modal Jeda Keluar
  const btnResumePlay = document.getElementById('btn-resume-play');
  if (btnResumePlay) btnResumePlay.addEventListener('click', GB.resumeSavedGame);

  const btnResumeFinish = document.getElementById('btn-resume-finish');
  if (btnResumeFinish) btnResumeFinish.addEventListener('click', GB.finishSavedSessionNow);

  const btnResumeDiscard = document.getElementById('btn-resume-discard');
  if (btnResumeDiscard) {
    btnResumeDiscard.addEventListener('click', () => {
      GB.showConfirm(
        'Hapus Sesi Tersimpan?',
        'Progres lokal yang tersimpan di perangkat ini akan dihapus (skor belum dikirim ke Spreadsheet). Lanjutkan?',
        () => {
          GB.clearGameSession(GB.currentGrade);
          GB.showToast('Sesi tersimpan dihapus.', 'info');
        }
      );
    });
  }

  const btnExitResume = document.getElementById('btn-exit-resume');
  if (btnExitResume) {
    btnExitResume.addEventListener('click', () => {
      document.getElementById('home-exit-modal').classList.add('hidden');
      GB.gameState.paused = false;
    });
  }

  const btnExitFinish = document.getElementById('btn-exit-finish');
  if (btnExitFinish) {
    btnExitFinish.addEventListener('click', () => {
      document.getElementById('home-exit-modal').classList.add('hidden');
      if (typeof GB.finishGame === 'function') {
        GB.finishGame(false, true);
      }
    });
  }

  const btnExitSaveMenu = document.getElementById('btn-exit-save-menu');
  if (btnExitSaveMenu) {
    btnExitSaveMenu.addEventListener('click', () => {
      GB.saveGameSession('pause');
      document.getElementById('home-exit-modal').classList.add('hidden');
      if (typeof GB.stopVictoryFX === 'function') GB.stopVictoryFX();
      GB.gameState.running = false;
      GB.gameState.paused = true;
      GB.SoundEngine.stopBgm();
      document.getElementById('game-screen').classList.add('hidden');
      document.getElementById('start-screen').classList.remove('hidden');
      GB.syncUI();
      GB.showToast('💾 Progres disimpan di perangkat! Kamu bisa klik Lanjutkan kapan saja.', 'success');
    });
  }

  // Pengaman 3: Peringatan Tutup/Refresh Tab + Auto-Save Darurat sebelum halaman tertutup
  window.addEventListener('beforeunload', function (e) {
    const gs = GB.gameState;
    if (gs && gs.running && (gs.zoneIndex > 0 || gs.checkpointReached || gs.score > 0 || gs.correctCount > 0)) {
      GB.saveGameSession('beforeunload');
      e.preventDefault();
      e.returnValue = '';
    }
  });
})(window.GB);