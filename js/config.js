window.GB = window.GB || {};

(function (GB) {
  'use strict';

  // Deteksi Mode Guru otomatis (muncul jika di laptop lokal atau URL memakai ?panel=guru)
  const urlParams = new URLSearchParams(window.location.search);
  const isLocalHost =
    window.location.protocol === 'file:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';
  GB.IS_TEACHER_MODE = isLocalHost || urlParams.get('panel') === 'guru';

  GB.DEFAULT_CLOUD_URL =
    typeof window.DEFAULT_CLOUD_URL === 'string'
      ? window.DEFAULT_CLOUD_URL
      : '';

  GB.STORAGE_KEY = 'super_adventure_edu_v6_data';
  GB.LEADERBOARD_KEY = 'super_adventure_edu_v6_lb';
  GB.TOTAL_STAGES = 10;
  GB.TOTAL_STARS_MAX = GB.TOTAL_STAGES * 3; // 30 Bintang
  GB.BASE_HEIGHT = 600;

  // Data 3 Karakter Hero (Model & warna dipertahankan)
  GB.HEROES = {
    aether: {
      id: 'aether',
      name: 'Aether (Cyber Knight)',
      body: '#0284c7',
      armor: '#e0f2fe',
      accent: '#38bdf8',
      scarf: '#0ea5e9',
      visor: '#67e8f9',
      proj: '#38bdf8',
      speed: 300,
      projSpeed: 700
    },
    nova: {
      id: 'nova',
      name: 'Nova (Arcane Mage)',
      body: '#6d28d9',
      armor: '#fbbf24',
      accent: '#c084fc',
      scarf: '#f59e0b',
      visor: '#fde047',
      proj: '#c084fc',
      speed: 290,
      projSpeed: 650
    },
    kuro: {
      id: 'kuro',
      name: 'Kuro (Shadow Ninja)',
      body: '#1e293b',
      armor: '#334155',
      accent: '#f43f5e',
      scarf: '#e11d48',
      visor: '#fb7185',
      proj: '#fb7185',
      speed: 340,
      projSpeed: 760
    }
  };
  GB.selectedHeroId = 'aether';

  // Data Modul, Pengaturan Heart & Peluru, serta 15 Bank Soal Default
  GB.DEFAULT_DATA = {
    config: {
      title: 'SUPER ADVENTURE EDU: Cosmic Odyssey',
      subject: 'IPA, IPS & Pengetahuan Umum (All Mapel)',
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

  GB.loadAppData = function () {
    try {
      const raw = localStorage.getItem(GB.STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && p.config && p.settings && Array.isArray(p.questions) && p.questions.length) {
          const merged = {
            config: { ...GB.DEFAULT_DATA.config, ...p.config },
            settings: { ...GB.DEFAULT_DATA.settings, ...p.settings },
            questions: p.questions
          };
          if (!merged.config.sheetUrl && GB.DEFAULT_CLOUD_URL) {
            merged.config.sheetUrl = GB.DEFAULT_CLOUD_URL;
          }
          return merged;
        }
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(GB.DEFAULT_DATA));
  };

  GB.appData = GB.loadAppData();
  GB.globalLeaderboard = null;
  GB.cloudLbStatus = 'idle';

  GB.saveAppData = function () {
    try {
      localStorage.setItem(GB.STORAGE_KEY, JSON.stringify(GB.appData));
    } catch (e) {}
  };

  GB.getCloudUrl = function () {
    return (GB.appData.config.sheetUrl || GB.DEFAULT_CLOUD_URL || '').trim();
  };

  GB.escapeHtml = function (str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  // Helper pembuat deretan koin untuk file stages
  GB.coinRow = function (x, y, n, step = 36) {
    return Array.from({ length: n }, (_, i) => ({
      x: x + i * step,
      y,
      collected: false
    }));
  };

  // Gabungkan Stage 1–5 dan Stage 6–10
  GB.buildAllZones = function () {
    const first = typeof GB.getStages1to5 === 'function' ? GB.getStages1to5() : [];
    const second = typeof GB.getStages6to10 === 'function' ? GB.getStages6to10() : [];
    return [...first, ...second];
  };

  // Notifikasi Toast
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

  // Modal Konfirmasi Kustom (tanpa alert/confirm bawaan browser)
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

  // Papan Peringkat Lokal & Global (Top 5)
  GB.loadLeaderboard = function () {
    try {
      return JSON.parse(localStorage.getItem(GB.LEADERBOARD_KEY) || '[]');
    } catch (e) {
      return [];
    }
  };

  GB.saveLeaderboardScore = function (entry) {
    const list = GB.loadLeaderboard();
    const key = `${entry.name}|${entry.kelas}`.toLowerCase();
    const existingIdx = list.findIndex(
      it => `${it.name}|${it.kelas}`.toLowerCase() === key
    );
    if (existingIdx >= 0) {
      if (entry.score > list[existingIdx].score) list[existingIdx] = entry;
    } else {
      list.push(entry);
    }
    list.sort((a, b) => b.score - a.score);
    try {
      localStorage.setItem(GB.LEADERBOARD_KEY, JSON.stringify(list.slice(0, 5)));
    } catch (e) {}
    GB.renderLeaderboard();
  };

  GB.renderLeaderboard = function () {
    const wrap = document.getElementById('start-leaderboard');
    const srcLabel = document.getElementById('leaderboard-source-label');
    if (!wrap) return;

    const hasCloud = Boolean(GB.getCloudUrl());
    const usingGlobal =
      hasCloud && GB.cloudLbStatus === 'ok' && Array.isArray(GB.globalLeaderboard);
    const list = usingGlobal ? GB.globalLeaderboard : GB.loadLeaderboard();

    if (srcLabel) {
      if (usingGlobal) {
        srcLabel.textContent = '☁️ Global (Sheet)';
        srcLabel.className = 'text-[10px] text-emerald-300 font-semibold';
      } else if (hasCloud && GB.cloudLbStatus === 'loading') {
        srcLabel.textContent = '⏳ Memuat Cloud...';
        srcLabel.className = 'text-[10px] text-cyan-300';
      } else if (hasCloud && GB.cloudLbStatus === 'outdated_script') {
        srcLabel.textContent = '⚠️ Update Apps Script';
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
          ? 'Belum ada skor siswa di Spreadsheet. Jadilah yang pertama!'
          : 'Belum ada skor tercatat. Jadilah yang pertama!'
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

  // Sinkronisasi Cloud 2 Arah (Google Spreadsheet)
  GB.fetchCloudData = async function (showNotif = false) {
    const url = GB.getCloudUrl();
    if (!url) {
      GB.cloudLbStatus = 'idle';
      GB.renderLeaderboard();
      return false;
    }
    GB.cloudLbStatus = 'loading';
    GB.renderLeaderboard();
    try {
      const resp = await fetch(
        url + (url.includes('?') ? '&' : '?') + 't=' + Date.now(),
        { redirect: 'follow' }
      );
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const cloud = await resp.json();
      if (cloud && cloud.config) {
        GB.appData.config = { ...GB.appData.config, ...cloud.config, sheetUrl: url };
      }
      if (cloud && cloud.settings) {
        GB.appData.settings = { ...GB.appData.settings, ...cloud.settings };
      }
      if (cloud && Array.isArray(cloud.questions) && cloud.questions.length > 0) {
        GB.appData.questions = cloud.questions;
      }
      if (cloud && Array.isArray(cloud.leaderboard)) {
        GB.globalLeaderboard = cloud.leaderboard;
        GB.cloudLbStatus = 'ok';
      } else {
        GB.globalLeaderboard = null;
        GB.cloudLbStatus = 'outdated_script';
      }
      GB.saveAppData();
      if (typeof GB.syncUI === 'function') GB.syncUI();
      const pill = document.getElementById('cloud-sync-pill');
      if (pill) pill.classList.remove('hidden');
      if (showNotif) {
        if (GB.cloudLbStatus === 'outdated_script') {
          GB.showToast('⚠️ Apps Script versi lama terdeteksi! Perbarui Code.gs & Deploy Versi Baru.', 'warn');
        } else {
          GB.showToast(`☁️ Peringkat Global (${GB.globalLeaderboard.length} pemain) & ${GB.appData.questions.length} soal diperbarui!`, 'success');
        }
      }
      return true;
    } catch (e) {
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
    if (!url) {
      if (!silent) GB.showToast('Isi URL Web App Apps Script terlebih dahulu!', 'warn');
      return false;
    }
    GB.appData.config.sheetUrl = url;
    GB.saveAppData();
    try {
      const payload = JSON.stringify({
        config: GB.appData.config,
        settings: GB.appData.settings,
        questions: GB.appData.questions
      });
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({ action: 'save_config', payload })
      });
      const pill = document.getElementById('cloud-sync-pill');
      if (pill) pill.classList.remove('hidden');
      GB.showToast(
        silent
          ? '☁️ Perubahan otomatis tersinkron ke Google Sheet!'
          : '☁️ Pengaturan & Bank Soal berhasil disinkronkan ke Google Sheet!',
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