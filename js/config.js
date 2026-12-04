window.GB = window.GB || {};

(function (GB) {
  'use strict';

  // Deteksi Mode Guru & Parameter Jenjang (?kelas=7 / ?kelas=8 / ?kelas=9)
  const urlParams = new URLSearchParams(window.location.search);
  const isLocalHost =
    window.location.protocol === 'file:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  GB.IS_TEACHER_MODE = isLocalHost || urlParams.get('panel') === 'guru';

  const VALID_GRADES = ['7', '8', '9'];
  const rawGradeParam = String(urlParams.get('kelas') || urlParams.get('grade') || '').replace(/[^\d]/g, '');
  const hasUrlGrade = VALID_GRADES.includes(rawGradeParam);

  let initialGrade = '7';
  if (hasUrlGrade) {
    initialGrade = rawGradeParam;
  } else {
    try {
      const savedG = localStorage.getItem('super_adventure_edu_last_grade');
      if (VALID_GRADES.includes(savedG)) initialGrade = savedG;
    } catch (e) {}
  }

  GB.currentGrade = initialGrade;
  // Jika siswa membuka link ?kelas=7/8/9, jenjang terkunci agar tidak salah kamar
  GB.isGradeLocked = hasUrlGrade && !GB.IS_TEACHER_MODE;

  GB.DEFAULT_CLOUD_URL =
    typeof window.DEFAULT_CLOUD_URL === 'string'
      ? window.DEFAULT_CLOUD_URL
      : '';

  GB.CLOUD_URL_KEY = 'super_adventure_edu_v6_cloud_url';
  GB.TOTAL_STAGES = 10;
  GB.TOTAL_STARS_MAX = GB.TOTAL_STAGES * 3; // 30 Bintang
  GB.BASE_HEIGHT = 600;

  GB.getStorageKey = function (grade) {
    return 'super_adventure_edu_v6_data_g' + (grade || GB.currentGrade);
  };
  GB.getLeaderboardKey = function (grade) {
    return 'super_adventure_edu_v6_lb_g' + (grade || GB.currentGrade);
  };

  // Data 3 Karakter Hero (Model & warna dipertahankan)
  GB.HEROES = {
    aether: {
      id: 'aether', name: 'Aether (Cyber Knight)',
      body: '#0284c7', armor: '#e0f2fe', accent: '#38bdf8',
      scarf: '#0ea5e9', visor: '#67e8f9', proj: '#38bdf8',
      speed: 300, projSpeed: 700
    },
    nova: {
      id: 'nova', name: 'Nova (Arcane Mage)',
      body: '#6d28d9', armor: '#fbbf24', accent: '#c084fc',
      scarf: '#f59e0b', visor: '#fde047', proj: '#c084fc',
      speed: 290, projSpeed: 650
    },
    kuro: {
      id: 'kuro', name: 'Kuro (Shadow Ninja)',
      body: '#1e293b', armor: '#334155', accent: '#f43f5e',
      scarf: '#e11d48', visor: '#fb7185', proj: '#fb7185',
      speed: 340, projSpeed: 760
    }
  };
  GB.selectedHeroId = 'aether';

  // Data Default
  GB.DEFAULT_DATA = {
    config: {
      title: 'SUPER ADVENTURE EDU',
      subject: 'IPA, IPS & Pengetahuan Umum',
      objective:
        'Taklukkan 10 dunia penuh rintangan, kumpulkan 30 Bintang Rahasia, raih Item Super dari Kristal Kuis, kalahkan 3 Bos Penjaga & Final Boss Raja Portal Omega!',
      teacherPin: '1234',
      sheetUrl: GB.DEFAULT_CLOUD_URL
    },
    settings: {
      startZone: 0,
      startHearts: 3,
      maxHearts: 5,
      startAmmo: 15,
      uncappedAmmo: true,
      maxAmmo: 30,
      ammoBonus: 10,
      unlimitedAmmo: false
    },
    questions: [
      { q: 'Planet dalam tata surya yang dikenal sebagai Planet Merah karena kaya oksida besi adalah...', a: 'Venus', b: 'Mars', c: 'Jupiter', d: 'Saturnus', key: 'B', exp: 'Permukaan Mars mengandung banyak oksida besi sehingga tampak kemerahan.' },
      { q: 'Organ utama pernapasan manusia tempat terjadinya pertukaran O2 dan CO2 adalah...', a: 'Jantung', b: 'Lambung', c: 'Paru-paru', d: 'Ginjal', key: 'C', exp: 'Pertukaran gas oksigen dan karbon dioksida berlangsung di alveolus paru-paru.' },
      { q: 'Hewan yang sumber makanan utamanya berasal dari tumbuhan disebut...', a: 'Karnivora', b: 'Herbivora', c: 'Omnivora', d: 'Insektivora', key: 'B', exp: 'Herbivora adalah hewan pemakan tumbuhan, seperti sapi, kelinci, dan kambing.' },
      { q: 'Bagian tumbuhan yang berfungsi utama menyerap air dan mineral dari tanah adalah...', a: 'Akar', b: 'Batang', c: 'Daun', d: 'Bunga', key: 'A', exp: 'Rambut akar menyerap air dan unsur hara dari dalam tanah.' },
      { q: 'Proklamasi Kemerdekaan Republik Indonesia dibacakan pada tanggal...', a: '17 Agustus 1944', b: '17 Agustus 1945', c: '18 Agustus 1945', d: '20 Mei 1945', key: 'B', exp: 'Ir. Soekarno dan Drs. Moh. Hatta memproklamasikan kemerdekaan pada 17 Agustus 1945.' },
      { q: 'Perubahan wujud benda dari cair menjadi gas akibat pemanasan disebut...', a: 'Membeku', b: 'Mencair', c: 'Menguap', d: 'Menyublim', key: 'C', exp: 'Menguap adalah perubahan wujud zat cair menjadi gas.' },
      { q: 'Garis khayal 0° lintang yang membagi bumi menjadi belahan utara dan selatan adalah...', a: 'Garis Bujur', b: 'Khatulistiwa', c: 'Meridian', d: 'Garis Wallace', key: 'B', exp: 'Garis Khatulistiwa (Ekuator) membagi bumi menjadi belahan utara dan selatan.' },
      { q: 'Satuan Internasional (SI) untuk mengukur besaran gaya adalah...', a: 'Joule', b: 'Watt', c: 'Newton', d: 'Pascal', key: 'C', exp: 'Gaya diukur dalam satuan Newton (N).' },
      { q: 'Kerajaan Hindu tertua di Indonesia yang terletak di Kalimantan Timur adalah...', a: 'Majapahit', b: 'Sriwijaya', c: 'Kutai', d: 'Tarumanegara', key: 'C', exp: 'Kerajaan Kutai (abad ke-4 M) adalah kerajaan Hindu tertua di Nusantara.' },
      { q: 'Jika sebuah persegi memiliki panjang sisi 12 cm, berapakah luasnya?', a: '48 cm²', b: '124 cm²', c: '144 cm²', d: '24 cm²', key: 'C', exp: 'Luas persegi = sisi × sisi = 12 × 12 = 144 cm².' },
      { q: 'Proses pembuatan makanan pada tumbuhan hijau dengan bantuan cahaya matahari disebut...', a: 'Respirasi', b: 'Fotosintesis', c: 'Transpirasi', d: 'Adaptasi', key: 'B', exp: 'Fotosintesis mengubah air dan CO2 menjadi glukosa dan oksigen dengan bantuan cahaya.' },
      { q: 'Benua terluas di permukaan bumi adalah benua...', a: 'Afrika', b: 'Amerika', c: 'Asia', d: 'Eropa', key: 'C', exp: 'Benua Asia merupakan benua terluas dan berpenduduk terbanyak di dunia.' },
      { q: 'Alat musik tradisional Angklung berasal dari provinsi...', a: 'Jawa Tengah', b: 'Jawa Barat', c: 'Bali', d: 'Sumatera Barat', key: 'B', exp: 'Angklung adalah alat musik bambu khas masyarakat Sunda, Jawa Barat.' },
      { q: 'Zat hijau daun yang berperan penting dalam proses fotosintesis disebut...', a: 'Klorofil', b: 'Stomata', c: 'Xilem', d: 'Floem', key: 'A', exp: 'Klorofil adalah pigmen hijau pada daun yang menyerap energi cahaya matahari.' },
      { q: 'Hasil dari 15 × 6 − 20 adalah...', a: '60', b: '70', c: '80', d: '90', key: 'B', exp: '15 × 6 = 90, kemudian 90 − 20 = 70.' }
    ]
  };

  GB.getDefaultDataForGrade = function (grade) {
    const g = grade || GB.currentGrade;
    const d = JSON.parse(JSON.stringify(GB.DEFAULT_DATA));
    d.config.subject = `Materi Pembelajaran — Kelas ${g}`;
    return d;
  };

  GB.getCloudUrl = function () {
    let shared = '';
    try { shared = localStorage.getItem(GB.CLOUD_URL_KEY) || ''; } catch (e) {}
    return ((GB.appData && GB.appData.config && GB.appData.config.sheetUrl) || shared || GB.DEFAULT_CLOUD_URL || '').trim();
  };

  GB.setSharedCloudUrl = function (url) {
    const clean = String(url || '').trim();
    if (GB.appData && GB.appData.config) GB.appData.config.sheetUrl = clean;
    try { localStorage.setItem(GB.CLOUD_URL_KEY, clean); } catch (e) {}
  };

  GB.loadAppData = function (grade) {
    const g = grade || GB.currentGrade;
    const def = GB.getDefaultDataForGrade(g);
    let sharedUrl = GB.DEFAULT_CLOUD_URL;
    try {
      const savedUrl = localStorage.getItem(GB.CLOUD_URL_KEY);
      if (savedUrl) sharedUrl = savedUrl;
    } catch (e) {}

    try {
      const raw = localStorage.getItem(GB.getStorageKey(g));
      if (raw) {
        const p = JSON.parse(raw);
        if (p && p.config && p.settings && Array.isArray(p.questions) && p.questions.length) {
          const merged = {
            config: { ...def.config, ...p.config },
            settings: { ...def.settings, ...p.settings },
            questions: p.questions
          };
          if (!merged.config.sheetUrl && sharedUrl) merged.config.sheetUrl = sharedUrl;
          return merged;
        }
      }
    } catch (e) {}
    def.config.sheetUrl = sharedUrl;
    return def;
  };

  GB.appData = GB.loadAppData(GB.currentGrade);
  GB.globalLeaderboard = null;
  GB.cloudLbStatus = 'idle';

  GB.saveAppData = function (grade) {
    const g = grade || GB.currentGrade;
    try {
      localStorage.setItem(GB.getStorageKey(g), JSON.stringify(GB.appData));
      if (GB.appData && GB.appData.config && GB.appData.config.sheetUrl) {
        localStorage.setItem(GB.CLOUD_URL_KEY, GB.appData.config.sheetUrl);
      }
    } catch (e) {}
  };

  // Berpindah Jenjang Kelas 7 / 8 / 9 secara mulus
  GB.switchGrade = function (newGrade, opts = {}) {
    const g = String(newGrade || '7');
    if (!VALID_GRADES.includes(g)) return;
    GB.currentGrade = g;
    try { localStorage.setItem('super_adventure_edu_last_grade', g); } catch (e) {}
    GB.appData = GB.loadAppData(g);
    GB.globalLeaderboard = null;
    GB.cloudLbStatus = 'idle';
    if (typeof GB.resetQuizHistory === 'function') GB.resetQuizHistory();
    if (typeof GB.syncUI === 'function') GB.syncUI();
    if (typeof GB.refreshTeacherPanelFields === 'function') GB.refreshTeacherPanelFields();
    GB.fetchCloudData(Boolean(opts.showNotif), Boolean(opts.noCache));
  };

  GB.escapeHtml = function (str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  GB.coinRow = function (x, y, n, step = 36) {
    return Array.from({ length: n }, (_, i) => ({ x: x + i * step, y, collected: false }));
  };

  GB.buildAllZones = function () {
    const first = typeof GB.getStages1to5 === 'function' ? GB.getStages1to5() : [];
    const second = typeof GB.getStages6to10 === 'function' ? GB.getStages6to10() : [];
    return [...first, ...second];
  };

  GB.showToast = function (msg, type = 'info') {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const map = {
      info: 'bg-slate-900/95 border-cyan-400/50 text-cyan-200',
      success: 'bg-emerald-950/95 border-emerald-400/60 text-emerald-200',
      error: 'bg-rose-950/95 border-rose-400/60 text-rose-200',
      warn: 'bg-amber-950/95 border-amber-400/60 text-amber-200',
      super: 'bg-fuchsia-950/95 border-amber-300/80 text-amber-200'
    };
    const el = document.createElement('div');
    el.className = `pointer-events-auto px-3.5 py-2.5 rounded-2xl border shadow-xl text-xs font-semibold transition-all duration-300 ${map[type] || map.info}`;
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(16px)';
      setTimeout(() => el.remove(), 300);
    }, 3200);
  };

  // Modal Konfirmasi Kustom
  let confirmCb = null;
  GB.showConfirm = function (title, desc, onYes) {
    const tEl = document.getElementById('confirm-title');
    const dEl = document.getElementById('confirm-desc');
    const mEl = document.getElementById('confirm-modal');
    if (!mEl) return;
    if (tEl) tEl.textContent = title;
    if (dEl) dEl.textContent = desc;
    confirmCb = onYes;
    mEl.classList.remove('hidden');
  };

  const btnConfirmNo = document.getElementById('btn-confirm-no');
  const btnConfirmYes = document.getElementById('btn-confirm-yes');
  if (btnConfirmNo) {
    btnConfirmNo.addEventListener('click', () => {
      document.getElementById('confirm-modal').classList.add('hidden');
      confirmCb = null;
    });
  }
  if (btnConfirmYes) {
    btnConfirmYes.addEventListener('click', () => {
      document.getElementById('confirm-modal').classList.add('hidden');
      if (typeof confirmCb === 'function') confirmCb();
      confirmCb = null;
    });
  }

  // Papan Peringkat Lokal & Global per Jenjang (Top 5)
  GB.loadLeaderboard = function (grade) {
    try {
      return JSON.parse(localStorage.getItem(GB.getLeaderboardKey(grade || GB.currentGrade)) || '[]');
    } catch (e) {
      return [];
    }
  };

  GB.saveLeaderboardScore = function (entry) {
    const g = GB.currentGrade;
    const list = GB.loadLeaderboard(g);
    const key = `${entry.name}|${entry.kelas}`.toLowerCase();
    const existingIdx = list.findIndex(it => `${it.name}|${it.kelas}`.toLowerCase() === key);
    if (existingIdx >= 0) {
      if (entry.score > list[existingIdx].score) list[existingIdx] = entry;
    } else {
      list.push(entry);
    }
    list.sort((a, b) => b.score - a.score);
    try {
      localStorage.setItem(GB.getLeaderboardKey(g), JSON.stringify(list.slice(0, 5)));
    } catch (e) {}
    GB.renderLeaderboard();
  };

  GB.renderLeaderboard = function () {
    const wrap = document.getElementById('start-leaderboard');
    const srcLabel = document.getElementById('leaderboard-source-label');
    const titleEl = document.getElementById('leaderboard-title');
    if (titleEl) titleEl.textContent = `🏆 Papan Peringkat Kelas ${GB.currentGrade} (Top 5)`;
    if (!wrap) return;

    const hasCloud = Boolean(GB.getCloudUrl());
    const usingGlobal =
      hasCloud && GB.cloudLbStatus === 'ok' && Array.isArray(GB.globalLeaderboard);
    const list = usingGlobal ? GB.globalLeaderboard : GB.loadLeaderboard(GB.currentGrade);

    if (srcLabel) {
      if (usingGlobal) {
        srcLabel.textContent = `☁️ Global Kls ${GB.currentGrade}`;
        srcLabel.className = 'text-[10px] text-emerald-300 font-semibold';
      } else if (hasCloud && GB.cloudLbStatus === 'loading') {
        srcLabel.textContent = '⏳ Memuat Cloud...';
        srcLabel.className = 'text-[10px] text-cyan-300';
      } else if (hasCloud && GB.cloudLbStatus === 'outdated_script') {
        srcLabel.textContent = '⚠️ Update Code.gs';
        srcLabel.className = 'text-[10px] text-amber-300 font-semibold';
      } else if (hasCloud && GB.cloudLbStatus === 'error') {
        srcLabel.textContent = '⚠️ Offline (Lokal)';
        srcLabel.className = 'text-[10px] text-rose-300';
      } else {
        srcLabel.textContent = 'Lokal';
        srcLabel.className = 'text-[10px] text-slate-400';
      }
    }

    if (!list.length) {
      wrap.innerHTML = `<div class="text-slate-500 italic">${
        usingGlobal
          ? `Belum ada skor Kelas ${GB.currentGrade} di Spreadsheet. Jadilah yang pertama!`
          : `Belum ada skor Kelas ${GB.currentGrade} tercatat. Jadilah yang pertama!`
      }</div>`;
      return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    wrap.innerHTML = list
      .map((it, i) => {
        const cleanStar = /^\d+\/\d+$/.test(String(it.stars || '').trim())
          ? String(it.stars).trim()
          : '';
        return `
        <div class="flex items-center justify-between py-1 border-b border-slate-800/70 last:border-0">
          <div class="truncate pr-2">
            <span class="font-bold text-amber-300 mr-1">${medals[i] || '#' + (i + 1)}</span>
            <span>${GB.escapeHtml(it.name)}</span>
            <span class="text-slate-500">(${GB.escapeHtml(it.kelas)})</span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${cleanStar ? `<span class="text-[10px] text-yellow-300/90">⭐${GB.escapeHtml(cleanStar)}</span>` : ''}
            <span class="font-display font-bold text-cyan-300">${Number(it.score) || 0}</span>
          </div>
        </div>
      `;
      })
      .join('');
  };

  // Sinkronisasi Cloud 2 Arah per Jenjang (dilindungi dari race condition)
  GB.fetchCloudData = async function (showNotif = false, noCache = false) {
    const url = GB.getCloudUrl();
    const reqGrade = GB.currentGrade;
    if (!url) {
      GB.cloudLbStatus = 'idle';
      GB.renderLeaderboard();
      return false;
    }
    GB.cloudLbStatus = 'loading';
    GB.renderLeaderboard();
    try {
      const sep = url.includes('?') ? '&' : '?';
      const query = `${sep}grade=${encodeURIComponent(reqGrade)}${noCache ? '&nocache=1' : ''}&t=${Date.now()}`;
      const resp = await fetch(url + query, { redirect: 'follow' });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const cloud = await resp.json();

      // Abaikan respons jika pengguna sudah berpindah jenjang di tengah jalan
      if (reqGrade !== GB.currentGrade) return false;

      if (cloud && cloud.config && Object.keys(cloud.config).length > 0) {
        GB.appData.config = { ...GB.appData.config, ...cloud.config, sheetUrl: url };
      }
      if (cloud && cloud.settings && Object.keys(cloud.settings).length > 0) {
        GB.appData.settings = { ...GB.appData.settings, ...cloud.settings };
      }
      if (cloud && Array.isArray(cloud.questions) && cloud.questions.length > 0) {
        GB.appData.questions = cloud.questions;
      }

      if (cloud && Array.isArray(cloud.leaderboard)) {
        GB.globalLeaderboard = cloud.leaderboard;
        GB.cloudLbStatus = cloud.grade ? 'ok' : 'outdated_script';
      } else {
        GB.globalLeaderboard = null;
        GB.cloudLbStatus = 'outdated_script';
      }

      GB.saveAppData(reqGrade);
      if (typeof GB.syncUI === 'function') GB.syncUI();
      if (typeof GB.refreshTeacherPanelFields === 'function') GB.refreshTeacherPanelFields();

      const pill = document.getElementById('cloud-sync-pill');
      if (pill) pill.classList.remove('hidden');

      if (showNotif) {
        if (GB.cloudLbStatus === 'outdated_script') {
          GB.showToast('⚠️ Code.gs belum versi Multi-Jenjang! Salin Code.gs dari Tab 3 & Deploy Versi Baru.', 'warn');
        } else {
          GB.showToast(`☁️ Data Kelas ${reqGrade} (${GB.appData.questions.length} soal & ${GB.globalLeaderboard.length} peringkat) diperbarui!`, 'success');
        }
      }
      return true;
    } catch (e) {
      if (reqGrade !== GB.currentGrade) return false;
      GB.cloudLbStatus = 'error';
      GB.renderLeaderboard();
      if (showNotif) {
        GB.showToast('Gagal memuat Cloud. Pastikan Apps Script sudah di-Deploy (Anyone).', 'error');
      }
      return false;
    }
  };

  GB.pushCloudData = async function (silent = false) {
    const inputEl = document.getElementById('cfg-sheet-url');
    const url = (inputEl && inputEl.value.trim()) || GB.getCloudUrl();
    const g = GB.currentGrade;
    if (!url) {
      if (!silent) GB.showToast('Isi URL Web App Apps Script terlebih dahulu!', 'warn');
      return false;
    }
    GB.setSharedCloudUrl(url);
    GB.saveAppData(g);
    try {
      const payload = JSON.stringify({
        config: GB.appData.config,
        settings: GB.appData.settings,
        questions: GB.appData.questions
      });
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({ action: 'save_config', grade: g, payload })
      });
      const pill = document.getElementById('cloud-sync-pill');
      if (pill) pill.classList.remove('hidden');
      GB.showToast(
        silent
          ? `☁️ Perubahan Kelas ${g} otomatis tersinkron ke Google Sheet!`
          : `☁️ Pengaturan & Bank Soal Kelas ${g} berhasil disinkronkan ke Sheet!`,
        'success'
      );
      return true;
    } catch (e) {
      if (!silent) GB.showToast('Gagal mengirim pengaturan ke Google Sheet.', 'error');
      return false;
    }
  };

  GB.autoSyncCloud = function () {
    if (GB.getCloudUrl()) GB.pushCloudData(true);
  };
})(window.GB);