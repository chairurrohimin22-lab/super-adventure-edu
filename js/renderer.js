window.GB = window.GB || {};

(function (GB) {
  'use strict';

  GB.renderGame = function () {
    const gs = GB.gameState;
    const canvas = GB.canvas;
    const ctx = GB.ctx;
    if (!gs.running || !gs.player || !canvas || !ctx) return;

    const z = GB.ZONES[gs.zoneIndex];
    const BASE_HEIGHT = GB.BASE_HEIGHT;
    const scale = canvas.height / BASE_HEIGHT;
    const viewW = canvas.width / scale;

    ctx.save();
    ctx.scale(scale, scale);
    if (gs.shakeTime > 0) ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);

    // 1. Langit Gradasi + Benda Langit Tematik (10 Dunia)
    const sky = ctx.createLinearGradient(0, 0, 0, BASE_HEIGHT);
    sky.addColorStop(0, z.skyTop); sky.addColorStop(0.55, z.skyMid); sky.addColorStop(1, z.skyBot);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, viewW, BASE_HEIGHT);

    const celX = viewW * 0.78, celY = 105;
    ctx.save();
    if (z.theme === 'emerald' || z.theme === 'sky') {
      const sunG = ctx.createRadialGradient(celX, celY, 10, celX, celY, 95);
      sunG.addColorStop(0, '#fef9c3'); sunG.addColorStop(0.35, 'rgba(253,224,71,0.55)'); sunG.addColorStop(1, 'rgba(253,224,71,0)');
      ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(celX, celY, 95, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(celX, celY, 30, 0, Math.PI * 2); ctx.fill();
    } else if (z.theme === 'sunset' || z.theme === 'desert') {
      const sunG = ctx.createRadialGradient(celX, celY + 35, 18, celX, celY + 35, 130);
      sunG.addColorStop(0, '#fef08a'); sunG.addColorStop(0.4, 'rgba(249,115,22,0.55)'); sunG.addColorStop(1, 'rgba(249,115,22,0)');
      ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(celX, celY + 35, 130, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = z.theme === 'desert' ? '#facc15' : '#fb923c'; ctx.beginPath(); ctx.arc(celX, celY + 35, 46, 0, Math.PI * 2); ctx.fill();
    } else if (z.theme === 'ice') {
      ctx.fillStyle = '#e0f2fe'; ctx.shadowColor = '#7dd3fc'; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.arc(celX, celY, 28, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      const aur = ctx.createLinearGradient(0, 35, viewW, 190);
      aur.addColorStop(0, 'rgba(52,211,153,0)'); aur.addColorStop(0.45, 'rgba(52,211,153,0.32)'); aur.addColorStop(0.75, 'rgba(56,189,248,0.26)'); aur.addColorStop(1, 'rgba(168,85,247,0)');
      ctx.fillStyle = aur;
      ctx.beginPath(); ctx.moveTo(0, 130);
      for (let x = 0; x <= viewW; x += 50) ctx.lineTo(x, 85 + Math.sin(x * 0.012 + gs.time * 1.4) * 32);
      ctx.lineTo(viewW, 210); ctx.lineTo(0, 210); ctx.closePath(); ctx.fill();
    } else if (z.theme === 'volcano') {
      const vmG = ctx.createRadialGradient(celX, celY, 12, celX, celY, 100);
      vmG.addColorStop(0, '#fca5a5'); vmG.addColorStop(0.4, 'rgba(220,38,38,0.45)'); vmG.addColorStop(1, 'rgba(220,38,38,0)');
      ctx.fillStyle = vmG; ctx.beginPath(); ctx.arc(celX, celY, 100, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(celX, celY, 32, 0, Math.PI * 2); ctx.fill();
    } else if (z.theme === 'swamp') {
      const swG = ctx.createRadialGradient(celX, celY, 12, celX, celY, 95);
      swG.addColorStop(0, '#d9f99d'); swG.addColorStop(0.4, 'rgba(132,204,22,0.4)'); swG.addColorStop(1, 'rgba(132,204,22,0)');
      ctx.fillStyle = swG; ctx.beginPath(); ctx.arc(celX, celY, 95, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#bef264'; ctx.beginPath(); ctx.arc(celX, celY, 28, 0, Math.PI * 2); ctx.fill();
    } else if (z.theme === 'cyber') {
      ctx.strokeStyle = 'rgba(6,182,212,0.16)'; ctx.lineWidth = 1;
      for (let gx = 0; gx < viewW; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, BASE_HEIGHT); ctx.stroke(); }
      for (let gy = 0; gy < BASE_HEIGHT; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(viewW, gy); ctx.stroke(); }
      ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 3; ctx.shadowColor = '#22d3ee'; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.arc(celX, celY, 34, 0, Math.PI * 2); ctx.stroke();
    } else if (z.theme === 'cosmic') {
      ctx.translate(celX, celY + 10); ctx.rotate(gs.time * 0.25);
      const cg = ctx.createRadialGradient(0, 0, 10, 0, 0, 115);
      cg.addColorStop(0, '#fef08a'); cg.addColorStop(0.3, 'rgba(232,121,249,0.55)'); cg.addColorStop(0.65, 'rgba(56,189,248,0.28)'); cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, 115, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(250,204,21,0.5)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(0, 0, 72, 22, 0.3, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(56,189,248,0.55)';
      ctx.beginPath(); ctx.ellipse(0, 0, 56, 18, -0.5, 0, Math.PI * 2); ctx.stroke();
    } else {
      const ecG = ctx.createRadialGradient(celX, celY, 26, celX, celY, 95);
      ecG.addColorStop(0, '#c084fc'); ecG.addColorStop(0.35, 'rgba(168,85,247,0.45)'); ecG.addColorStop(1, 'rgba(168,85,247,0)');
      ctx.fillStyle = ecG; ctx.beginPath(); ctx.arc(celX, celY, 95, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#09091a'; ctx.strokeStyle = '#e879f9'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(celX, celY, 30, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    if (gs.lightningFlash > 0) {
      ctx.fillStyle = `rgba(224,242,254,${gs.lightningFlash * 2.4})`;
      ctx.fillRect(0, 0, viewW, BASE_HEIGHT);
    }

    // Awan / Bintang
    if (z.weather === 'clouds') {
      for (let i = 0; i < 8; i++) {
        const cx = ((i * 270) - gs.cameraX * 0.1) % (viewW + 340);
        const dx = cx < -120 ? cx + viewW + 340 : cx;
        const cy = 62 + (i % 3) * 44;
        ctx.fillStyle = 'rgba(240,249,255,0.9)';
        ctx.beginPath();
        ctx.roundRect(dx - 28, cy - 6, 92, 24, 12);
        ctx.arc(dx, cy - 6, 20, 0, Math.PI * 2);
        ctx.arc(dx + 24, cy - 14, 24, 0, Math.PI * 2);
        ctx.arc(dx + 46, cy - 4, 18, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      for (let i = 0; i < 36; i++) {
        const sx = ((i * 157) - gs.cameraX * 0.06) % (viewW + 100);
        const tw = 0.35 + 0.55 * Math.abs(Math.sin(gs.time * 2 + i));
        ctx.fillStyle = `rgba(255,255,255,${tw})`;
        ctx.fillRect(sx < 0 ? sx + viewW + 100 : sx, 18 + (i * 41) % 220, (i % 3 === 0) ? 2.5 : 1.5, (i % 3 === 0) ? 2.5 : 1.5);
      }
    }

    // 2. Paralaks Pegunungan / Piramida / Awan / Menara
    ctx.fillStyle = z.mtn1;
    ctx.beginPath(); ctx.moveTo(0, BASE_HEIGHT);
    if (z.theme === 'desert') {
      for (let i = 0; i < 8; i++) {
        const px = ((i * 340) - gs.cameraX * 0.14) % (viewW + 400);
        const dx = px < -160 ? px + viewW + 400 : px;
        ctx.moveTo(dx - 110, BASE_HEIGHT); ctx.lineTo(dx, 260 + (i % 2) * 50); ctx.lineTo(dx + 110, BASE_HEIGHT);
      }
    } else {
      for (let x = 0; x <= viewW + 160; x += 120) {
        const py = 295 + Math.sin((x + gs.cameraX * 0.14) * 0.0065) * 78;
        ctx.lineTo(x, py);
      }
      ctx.lineTo(viewW + 160, BASE_HEIGHT);
    }
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = z.mtn2;
    ctx.beginPath(); ctx.moveTo(0, BASE_HEIGHT);
    for (let x = 0; x <= viewW + 120; x += 90) {
      ctx.lineTo(x, 385 + Math.cos((x + gs.cameraX * 0.28) * 0.009) * 48);
    }
    ctx.lineTo(viewW + 120, BASE_HEIGHT); ctx.closePath(); ctx.fill();

    ctx.save();
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = z.theme === 'emerald' || z.theme === 'swamp' ? '#022c22' : (z.theme === 'ice' ? '#083344' : '#090916');
    for (let i = 0; i < 12; i++) {
      const bx = ((i * 210) - gs.cameraX * 0.38) % (viewW + 260);
      const dx = bx < -80 ? bx + viewW + 260 : bx;
      if (z.theme === 'emerald' || z.theme === 'ice' || z.theme === 'swamp') {
        ctx.beginPath(); ctx.moveTo(dx, 420); ctx.lineTo(dx + 22, 355); ctx.lineTo(dx + 44, 420); ctx.fill();
        ctx.beginPath(); ctx.moveTo(dx + 4, 455); ctx.lineTo(dx + 22, 390); ctx.lineTo(dx + 40, 455); ctx.fill();
        ctx.fillRect(dx + 18, 450, 8, 50);
      } else if (z.theme !== 'sky') {
        const h = 75 + (i % 3) * 35;
        ctx.fillRect(dx, 500 - h, 34, h);
        ctx.fillRect(dx - 5, 500 - h, 44, 10);
      }
    }
    ctx.restore();

    // Air / Lava / Asam / Siber / Void / Awan Jurang
    if (['water', 'lava', 'acid', 'cyber', 'void', 'clouds'].includes(z.pitType)) {
      const pitGrad = ctx.createLinearGradient(0, 552, 0, 605);
      if (z.pitType === 'lava') { pitGrad.addColorStop(0, '#f97316'); pitGrad.addColorStop(1, '#991b1b'); }
      else if (z.pitType === 'acid') { pitGrad.addColorStop(0, '#84cc16'); pitGrad.addColorStop(1, '#14532d'); }
      else if (z.pitType === 'cyber') { pitGrad.addColorStop(0, '#06b6d4'); pitGrad.addColorStop(1, '#082f49'); }
      else if (z.pitType === 'void') { pitGrad.addColorStop(0, '#a855f7'); pitGrad.addColorStop(1, '#1e0638'); }
      else if (z.pitType === 'clouds') { pitGrad.addColorStop(0, '#f8fafc'); pitGrad.addColorStop(1, '#bae6fd'); }
      else { pitGrad.addColorStop(0, '#38bdf8'); pitGrad.addColorStop(1, '#0369a1'); }
      ctx.fillStyle = pitGrad; ctx.fillRect(0, 558, viewW, 46);
      ctx.fillStyle = z.pitType === 'lava' ? '#fef08a' : (z.pitType === 'acid' ? '#d9f99d' : (z.pitType === 'void' ? '#f0abfc' : '#e0f2fe'));
      for (let x = 0; x < viewW; x += 36) {
        ctx.beginPath(); ctx.arc(x + Math.sin(gs.time * 4 + x) * 6, 558, 9, Math.PI, 0); ctx.fill();
      }
    }

    // --- DUNIA KAMERA ---
    ctx.save();
    ctx.translate(-gs.cameraX, 0);

    // Zona Angin Naik (Updraft)
    for (const wz of gs.windZones) {
      const wg = ctx.createLinearGradient(wz.x, wz.y + wz.h, wz.x, wz.y);
      wg.addColorStop(0, 'rgba(224,242,254,0.28)'); wg.addColorStop(1, 'rgba(224,242,254,0.02)');
      ctx.fillStyle = wg; ctx.fillRect(wz.x, wz.y, wz.w, wz.h);
      ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const sx = wz.x + 18 + i * (wz.w / 4);
        const sy = wz.y + wz.h - ((gs.time * 240 + i * 85) % wz.h);
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.sin(gs.time * 8 + i) * 5, sy - 34); ctx.stroke();
      }
    }

    // Geysers Lava / Asam
    for (const g of gs.geysers) {
      if (g.height > 4) {
        const isAcid = g.color === 'acid';
        ctx.fillStyle = isAcid ? '#65a30d' : '#f97316';
        ctx.beginPath(); ctx.roundRect(g.x - 16, 560 - g.height, 32, g.height, 14); ctx.fill();
        ctx.fillStyle = isAcid ? '#ecfccb' : '#fef08a';
        ctx.beginPath(); ctx.roundRect(g.x - 8, 568 - g.height, 16, g.height - 8, 8); ctx.fill();
      }
    }

    // 3. Platform Solid Bertekstur
    for (const pl of gs.platforms) {
      if (pl.x + pl.w < gs.cameraX - 60 || pl.x > gs.cameraX + viewW + 60) continue;
      const pg = ctx.createLinearGradient(0, pl.y, 0, pl.y + pl.h);
      pg.addColorStop(0, z.groundBody); pg.addColorStop(1, z.theme === 'sky' ? '#cbd5e1' : '#090d1a');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.roundRect(pl.x, pl.y, pl.w, pl.h, 8); ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      for (let bx = pl.x + 12; bx < pl.x + pl.w - 28; bx += 46) {
        ctx.beginPath(); ctx.roundRect(bx, pl.y + 22, 26, 12, 4); ctx.fill();
        if (pl.h > 45) { ctx.beginPath(); ctx.roundRect(bx + 18, pl.y + 44, 22, 10, 4); ctx.fill(); }
      }

      ctx.fillStyle = pl.surface === 'conveyor' ? '#475569' : (pl.surface === 'quicksand' ? '#d97706' : z.groundTop);
      ctx.beginPath(); ctx.roundRect(pl.x, pl.y, pl.w, 13, [8, 8, 3, 3]); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.fillRect(pl.x + 6, pl.y + 2, pl.w - 12, 3);

      if (pl.surface === 'conveyor') {
        ctx.fillStyle = '#fbbf24';
        const dir = (pl.beltSpeed || 100) > 0 ? 1 : -1;
        const off = (gs.time * 60 * dir) % 28;
        for (let bx = pl.x + 12; bx < pl.x + pl.w - 16; bx += 28) ctx.fillRect(bx + (off % 28) * 0.3, pl.y + 4, 12, 5);
      } else if (pl.surface === 'quicksand') {
        ctx.fillStyle = '#fef08a';
        for (let qx = pl.x + 14; qx < pl.x + pl.w - 16; qx += 26) {
          ctx.beginPath(); ctx.arc(qx + Math.sin(gs.time * 4 + qx) * 3, pl.y + 7, 3, 0, Math.PI * 2); ctx.fill();
        }
      } else if (z.theme === 'emerald' || z.theme === 'swamp') {
        ctx.fillStyle = z.theme === 'swamp' ? '#65a30d' : '#16a34a';
        for (let gx = pl.x + 10; gx < pl.x + pl.w - 12; gx += 22) {
          ctx.beginPath(); ctx.moveTo(gx, pl.y + 13); ctx.lineTo(gx + 5, pl.y + 19); ctx.lineTo(gx + 10, pl.y + 13); ctx.fill();
        }
      } else if (pl.surface === 'ice') {
        ctx.fillStyle = '#a5f3fc';
        for (let gx = pl.x + 16; gx < pl.x + pl.w - 16; gx += 34) {
          ctx.beginPath(); ctx.moveTo(gx, pl.y + 13); ctx.lineTo(gx + 4, pl.y + 21); ctx.lineTo(gx + 8, pl.y + 13); ctx.fill();
        }
      }
    }

    // Moving, Crumbling, & Sinking Platforms
    for (const mp of gs.movingPlatforms) {
      ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.roundRect(mp.x, mp.y, mp.w, mp.h, 8); ctx.fill();
      ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#e0f2fe'; ctx.fillRect(mp.x + 10, mp.y + 4, mp.w - 20, 4);
    }
    for (const cp of gs.crumblingPlatforms) {
      if (cp.state === 'gone') continue;
      const sx = cp.state === 'shaking' ? (Math.random() - 0.5) * 6 : 0;
      ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.roundRect(cp.x + sx, cp.y, cp.w, cp.h, 6); ctx.fill();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cp.x + sx + 22, cp.y + 2); ctx.lineTo(cp.x + sx + 32, cp.y + 12); ctx.lineTo(cp.x + sx + 26, cp.y + 20); ctx.stroke();
    }
    for (const sp of gs.sinkingPlatforms) {
      ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.roundRect(sp.x, sp.y, sp.w, sp.h, 6); ctx.fill();
      ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#84cc16'; ctx.fillRect(sp.x + 6, sp.y + 2, sp.w - 12, 4);
    }

    // Shock Floors & Arrow Traps
    for (const sf of gs.shockFloors) {
      ctx.fillStyle = sf.active ? '#facc15' : (sf.warning ? '#fb923c' : '#334155');
      ctx.fillRect(sf.x, sf.y, sf.w, 10);
      if (sf.active) {
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(sf.x, sf.y);
        for (let ex = sf.x; ex <= sf.x + sf.w; ex += 14) ctx.lineTo(ex, sf.y - 4 - Math.random() * 14);
        ctx.stroke();
      }
    }
    for (const at of gs.arrowTraps) {
      ctx.fillStyle = '#92400e'; ctx.beginPath(); ctx.roundRect(at.x - 8, at.y - 14, 24, 28, 4); ctx.fill();
      ctx.fillStyle = '#1c1917'; ctx.beginPath(); ctx.arc(at.x - 2, at.y, 5, 0, Math.PI * 2); ctx.fill();
    }

    // 4. Blok ? & Batu Bata Pecah
    for (const b of gs.blocks) {
      if (b.broken) continue;
      const by = b.y + b.bumpY;
      if (b.kind === 'q') {
        const bg = ctx.createLinearGradient(b.x, by, b.x, by + b.h);
        if (b.used) { bg.addColorStop(0, '#64748b'); bg.addColorStop(1, '#334155'); }
        else { bg.addColorStop(0, '#fbbf24'); bg.addColorStop(1, '#d97706'); }
        ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(b.x, by, b.w, b.h, 7); ctx.fill();
        ctx.strokeStyle = b.used ? '#1e293b' : '#fef08a'; ctx.lineWidth = 2.5;
        ctx.strokeRect(b.x + 2, by + 2, b.w - 4, b.h - 4);
        ctx.fillStyle = b.used ? '#1e293b' : '#92400e';
        [[5,5],[32,5],[5,32],[32,32]].forEach(([rx,ry]) => ctx.fillRect(b.x + rx, by + ry, 3, 3));
        if (!b.used) {
          ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.font = '900 22px Orbitron'; ctx.textAlign = 'center';
          ctx.fillText('?', b.x + 21, by + 30);
          ctx.fillStyle = '#ffffff'; ctx.fillText('?', b.x + 20, by + 28);
        }
      } else {
        ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.roundRect(b.x, by, b.w, b.h, 5); ctx.fill();
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2; ctx.strokeRect(b.x + 1, by + 1, b.w - 2, b.h - 2);
        ctx.beginPath();
        ctx.moveTo(b.x, by + 14); ctx.lineTo(b.x + 40, by + 14);
        ctx.moveTo(b.x, by + 28); ctx.lineTo(b.x + 40, by + 28);
        ctx.moveTo(b.x + 20, by); ctx.lineTo(b.x + 20, by + 14);
        ctx.moveTo(b.x + 10, by + 14); ctx.lineTo(b.x + 10, by + 28);
        ctx.moveTo(b.x + 28, by + 28); ctx.lineTo(b.x + 28, by + 40);
        ctx.stroke();
      }
    }

    // Pegas, Duri, Stalaktit, Bandul, Laser
    for (const sp of gs.springs) {
      const str = sp.anim * 10;
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(sp.x + 12, sp.y + 8 - str, 12, 16 + str);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.roundRect(sp.x, sp.y - str, sp.w, 10, 4); ctx.fill();
      ctx.fillStyle = '#fca5a5'; ctx.fillRect(sp.x + 4, sp.y + 2 - str, sp.w - 8, 3);
    }
    for (const sk of gs.spikes) {
      for (let sx = sk.x; sx < sk.x + sk.w; sx += 16) {
        ctx.fillStyle = '#be123c';
        ctx.beginPath(); ctx.moveTo(sx, sk.y + sk.h); ctx.lineTo(sx + 8, sk.y); ctx.lineTo(sx + 16, sk.y + sk.h); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fda4af';
        ctx.beginPath(); ctx.moveTo(sx + 4, sk.y + sk.h); ctx.lineTo(sx + 8, sk.y + 3); ctx.lineTo(sx + 9, sk.y + sk.h); ctx.closePath(); ctx.fill();
      }
    }
    for (const st of gs.stalactites) {
      if (st.state === 'respawn') continue;
      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath(); ctx.moveTo(st.x - 11, st.y); ctx.lineTo(st.x + 11, st.y); ctx.lineTo(st.x, st.y + 38); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath(); ctx.moveTo(st.x - 4, st.y); ctx.lineTo(st.x + 2, st.y); ctx.lineTo(st.x, st.y + 30); ctx.closePath(); ctx.fill();
    }
    for (const pn of gs.pendulums) {
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(pn.cx, pn.cy); ctx.lineTo(pn.bx, pn.by); ctx.stroke();
      ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(pn.bx, pn.by, 18, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(pn.bx, pn.by, 6, 0, Math.PI * 2); ctx.fill();
    }
    for (const ls of gs.lasers) {
      ctx.fillStyle = '#334155'; ctx.fillRect(ls.x - 10, ls.y1 - 8, 20, 10); ctx.fillRect(ls.x - 10, ls.y2 - 2, 20, 10);
      if (ls.active) {
        ctx.save(); ctx.shadowColor = '#f43f5e'; ctx.shadowBlur = 16;
        ctx.fillStyle = '#f43f5e'; ctx.fillRect(ls.x - 4, ls.y1, 8, ls.y2 - ls.y1);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(ls.x - 1.5, ls.y1, 3, ls.y2 - ls.y1);
        ctx.restore();
      }
    }

    // Checkpoint Flag
    const cp = z.checkpoint;
    ctx.fillStyle = '#e2e8f0'; ctx.fillRect(cp.x, cp.y, 6, 90);
    ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cp.x + 3, cp.y, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = gs.checkpointReached ? '#22c55e' : '#f43f5e';
    const fWave = Math.sin(gs.time * 6) * 3;
    ctx.beginPath(); ctx.moveTo(cp.x + 6, cp.y + 4); ctx.lineTo(cp.x + 48, cp.y + 18 + fWave); ctx.lineTo(cp.x + 6, cp.y + 34); ctx.closePath(); ctx.fill();

    // Koin, Bintang, Kristal Biasa & Super, Power-ups
    for (const c of gs.coins) {
      if (c.collected) continue;
      const bob = Math.sin(gs.time * 6 + c.x) * 3;
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(c.x, c.y + bob, 9.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(c.x - 2, c.y + bob - 2, 5, 0, Math.PI * 2); ctx.fill();
    }
    for (const st of gs.starCoins) {
      if (st.collected) continue;
      const bob = Math.sin(gs.time * 4 + st.x) * 5;
      ctx.save(); ctx.translate(st.x, st.y + bob); ctx.shadowColor = '#fde047'; ctx.shadowBlur = 18;
      ctx.font = '26px Inter'; ctx.textAlign = 'center'; ctx.fillText('⭐', 0, 9); ctx.restore();
    }
    for (const cr of gs.crystals) {
      if (cr.used) continue;
      const bob = Math.sin(gs.time * 5 + cr.x) * 4;
      ctx.save();
      ctx.translate(cr.x + cr.w / 2, cr.y + cr.h / 2 + bob);
      if (cr.super) {
        const pulse = 1 + Math.sin(gs.time * 7) * 0.1;
        ctx.scale(pulse, pulse);
        ctx.shadowColor = '#facc15'; ctx.shadowBlur = 24;
        ctx.strokeStyle = 'rgba(250,204,21,0.75)'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, 26, gs.time * 2, gs.time * 2 + Math.PI * 1.4); ctx.stroke();
        const sg = ctx.createLinearGradient(0, -24, 0, 24);
        sg.addColorStop(0, '#fef08a'); sg.addColorStop(0.5, '#f59e0b'); sg.addColorStop(1, '#d946ef');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.moveTo(0, -23); ctx.lineTo(17, 0); ctx.lineTo(0, 23); ctx.lineTo(-17, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(7, 0); ctx.lineTo(0, 12); ctx.lineTo(-7, 0); ctx.closePath(); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fef08a'; ctx.font = '900 10px Orbitron'; ctx.textAlign = 'center';
        ctx.fillText('★ SUPER ★', 0, -28);
      } else {
        ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 16;
        ctx.fillStyle = '#0ea5e9'; ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(13, 0); ctx.lineTo(0, 19); ctx.lineTo(-13, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(6, 0); ctx.lineTo(0, 11); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    for (const pw of gs.powerups) {
      if (pw.collected) continue;
      const icon = pw.type === 'shield' ? '🛡️' : (pw.type === 'triple' ? '🔥' : (pw.type === 'speed' ? '👟' : (pw.type === 'heart' ? '❤️' : '⚡')));
      ctx.font = '20px Inter'; ctx.textAlign = 'center'; ctx.fillText(icon, pw.x, pw.y + 7 + Math.sin(gs.time * 6) * 3);
    }

    // Portal Akhir (Khusus Stage 10 = Grand Cosmic Stargate!)
    const pt = gs.portal;
    ctx.save();
    const ptCx = pt.x + pt.w / 2, ptCy = pt.y + pt.h / 2;
    if (pt.isFinal) {
      const beamG = ctx.createLinearGradient(ptCx, ptCy - 260, ptCx, ptCy + 70);
      beamG.addColorStop(0, 'rgba(250,204,21,0)');
      beamG.addColorStop(0.5, 'rgba(232,121,249,0.22)');
      beamG.addColorStop(1, 'rgba(56,189,248,0.42)');
      ctx.fillStyle = beamG; ctx.fillRect(ptCx - 42, ptCy - 260, 84, 330);

      ctx.fillStyle = '#312e81'; ctx.beginPath(); ctx.roundRect(ptCx - 58, pt.y + pt.h - 14, 116, 18, 6); ctx.fill();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.stroke();

      ctx.save(); ctx.translate(ptCx, ptCy); ctx.rotate(gs.time * 1.1);
      ctx.shadowColor = '#facc15'; ctx.shadowBlur = 30;
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        ctx.fillStyle = k % 2 === 0 ? '#38bdf8' : '#f472b6';
        ctx.beginPath(); ctx.arc(Math.cos(a) * 52, Math.sin(a) * 52, 6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      ctx.save(); ctx.translate(ptCx, ptCy); ctx.rotate(-gs.time * 2.4);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5; ctx.setLineDash([14, 8]);
      ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      const coreG = ctx.createRadialGradient(ptCx, ptCy, 4, ptCx, ptCy, 36);
      coreG.addColorStop(0, '#ffffff'); coreG.addColorStop(0.35, '#fef08a'); coreG.addColorStop(0.7, '#d946ef'); coreG.addColorStop(1, 'rgba(79,70,229,0.2)');
      ctx.fillStyle = coreG; ctx.beginPath(); ctx.arc(ptCx, ptCy, 35, 0, Math.PI * 2); ctx.fill();

      ctx.font = 'bold 11px Orbitron'; ctx.textAlign = 'center';
      ctx.fillStyle = '#fef08a'; ctx.fillText('👑 FINAL PORTAL 👑', ptCx, pt.y - 12);
    } else {
      ctx.translate(ptCx, ptCy); ctx.rotate(gs.time * 2.5);
      ctx.shadowColor = '#d946ef'; ctx.shadowBlur = 26;
      ctx.strokeStyle = '#f0abfc'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(0, 0, 32, 44, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(192,38,211,0.5)'; ctx.beginPath(); ctx.ellipse(0, 0, 22, 34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(0, 0, 8, 14, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // 5. MONSTER & 4 BOS MONSTER + BAR HP MONSTER
    let activeBoss = null;
    for (const m of gs.monsters) {
      if (!m.alive) continue;
      if (GB.isBossKind(m.kind)) activeBoss = m;
      ctx.save();
      const flash = m.flash > 0;
      const cx = m.x + m.w / 2;

      if (m.kind === 'slime') {
        const sq = Math.sin(gs.time * 7 + m.x) * 3;
        ctx.fillStyle = flash ? '#ffffff' : '#10b981';
        ctx.beginPath();
        ctx.arc(cx, m.y + m.h - 14 + sq * 0.4, m.w * 0.52, Math.PI, 0);
        ctx.lineTo(m.x + m.w, m.y + m.h); ctx.lineTo(m.x, m.y + m.h); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#047857'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(cx - 7, m.y + 14, 5, 3, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(cx - 6 + m.dir * 3, m.y + 22, 3.2, 0, Math.PI * 2); ctx.arc(cx + 6 + m.dir * 3, m.y + 22, 3.2, 0, Math.PI * 2); ctx.fill();
      } else if (m.kind === 'spiky') {
        ctx.fillStyle = flash ? '#ffffff' : '#be123c';
        ctx.beginPath(); ctx.arc(cx, m.y + m.h - 8, m.w * 0.48, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fde047';
        for (let sx = m.x + 5; sx < m.x + m.w - 6; sx += 9) {
          ctx.beginPath(); ctx.moveTo(sx, m.y + 14); ctx.lineTo(sx + 4.5, m.y + 1); ctx.lineTo(sx + 9, m.y + 14); ctx.fill();
        }
        ctx.fillStyle = '#1e293b'; ctx.fillRect(m.x + 4, m.y + m.h - 8, m.w - 8, 8);
        ctx.fillStyle = '#fef08a'; ctx.fillRect(cx + m.dir * 6 - 3, m.y + 20, 6, 4);
      } else if (m.kind === 'bat') {
        const flap = Math.sin(gs.time * 16 + m.x) * 12;
        ctx.fillStyle = flash ? '#ffffff' : '#581c87';
        ctx.beginPath(); ctx.moveTo(cx, m.y + 18); ctx.lineTo(m.x - 12, m.y + 6 + flap); ctx.lineTo(m.x + 4, m.y + 28); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx, m.y + 18); ctx.lineTo(m.x + m.w + 12, m.y + 6 + flap); ctx.lineTo(m.x + m.w - 4, m.y + 28); ctx.closePath(); ctx.fill();
        ctx.fillStyle = flash ? '#ffffff' : '#7c3aed';
        ctx.beginPath(); ctx.arc(cx, m.y + 20, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f43f5e'; ctx.fillRect(cx - 6, m.y + 17, 4, 4); ctx.fillRect(cx + 2, m.y + 17, 4, 4);
      } else if (m.kind === 'goblin') {
        ctx.fillStyle = flash ? '#ffffff' : '#3f6212';
        ctx.beginPath(); ctx.roundRect(m.x + 6, m.y + 18, m.w - 12, m.h - 18, 6); ctx.fill();
        ctx.fillStyle = '#84cc16'; ctx.beginPath(); ctx.arc(cx, m.y + 14, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#581c87'; ctx.beginPath(); ctx.moveTo(cx - 13, m.y + 9); ctx.lineTo(cx + 13, m.y + 9); ctx.lineTo(cx, m.y - 8); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.arc(m.x + m.w - 2, m.y + 16, 5, 0, Math.PI * 2); ctx.fill();
      } else if (m.kind === 'icegolem') {
        ctx.fillStyle = flash ? '#ffffff' : '#0891b2';
        ctx.beginPath(); ctx.roundRect(m.x + 2, m.y + 12, m.w - 4, m.h - 12, 8); ctx.fill();
        ctx.strokeStyle = '#a5f3fc'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#67e8f9'; ctx.beginPath(); ctx.moveTo(cx, m.y); ctx.lineTo(cx + 14, m.y + 14); ctx.lineTo(cx - 14, m.y + 14); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.fillRect(cx - 9, m.y + 22, 6, 5); ctx.fillRect(cx + 3, m.y + 22, 6, 5);
      } else if (m.kind === 'magma') {
        ctx.fillStyle = flash ? '#ffffff' : '#9a3412';
        ctx.beginPath(); ctx.roundRect(m.x + 3, m.y + 10, m.w - 6, m.h - 10, 10); ctx.fill();
        ctx.fillStyle = '#f97316';
        for (let fx = m.x + 6; fx < m.x + m.w - 6; fx += 9) {
          ctx.beginPath(); ctx.moveTo(fx, m.y + 12); ctx.lineTo(fx + 4, m.y - 2 - Math.sin(gs.time * 12 + fx) * 4); ctx.lineTo(fx + 8, m.y + 12); ctx.fill();
        }
        ctx.fillStyle = '#fef08a'; ctx.fillRect(cx - 8, m.y + 18, 6, 5); ctx.fillRect(cx + 2, m.y + 18, 6, 5);
      } else if (m.kind === 'knight') {
        ctx.fillStyle = flash ? '#ffffff' : '#1e293b';
        ctx.beginPath(); ctx.roundRect(m.x + 5, m.y + 14, m.w - 10, m.h - 14, 7); ctx.fill();
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#ef4444'; ctx.fillRect(cx - 9, m.y + 20, 18, 4);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(m.dir > 0 ? m.x + m.w - 4 : m.x - 10, m.y + 24, 14, 4);
      } else if (m.kind === 'frog') {
        ctx.fillStyle = flash ? '#ffffff' : '#4d7c0f';
        ctx.beginPath(); ctx.ellipse(cx, m.y + 26, 18, 13, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.arc(cx - 8, m.y + 13, 6, 0, Math.PI * 2); ctx.arc(cx + 8, m.y + 13, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx - 8 + m.dir * 2, m.y + 13, 2.5, 0, Math.PI * 2); ctx.arc(cx + 8 + m.dir * 2, m.y + 13, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#bef264'; ctx.fillRect(cx - 10, m.y + 28, 20, 4);
      } else if (m.kind === 'mummy') {
        ctx.fillStyle = flash ? '#ffffff' : '#e7e5e4';
        ctx.beginPath(); ctx.roundRect(m.x + 7, m.y + 8, m.w - 14, m.h - 8, 8); ctx.fill();
        ctx.strokeStyle = '#a8a29e'; ctx.lineWidth = 2;
        for (let my = m.y + 16; my < m.y + m.h - 6; my += 9) { ctx.beginPath(); ctx.moveTo(m.x + 7, my); ctx.lineTo(m.x + m.w - 7, my + 2); ctx.stroke(); }
        ctx.fillStyle = '#facc15'; ctx.fillRect(cx - 9, m.y + 16, 6, 4); ctx.fillRect(cx + 3, m.y + 16, 6, 4);
      } else if (m.kind === 'scarab') {
        const flap = Math.sin(gs.time * 22 + m.x) * 8;
        ctx.fillStyle = 'rgba(254,240,138,0.7)';
        ctx.beginPath(); ctx.ellipse(cx - 14, m.y + 14 + flap * 0.5, 10, 5, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 14, m.y + 14 + flap * 0.5, 10, 5, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = flash ? '#ffffff' : '#ca8a04';
        ctx.beginPath(); ctx.ellipse(cx, m.y + 20, 14, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(cx - 5, m.y + 18, 10, 4);
      } else if (m.kind === 'drone') {
        ctx.fillStyle = flash ? '#ffffff' : '#0ea5e9';
        ctx.beginPath(); ctx.roundRect(m.x + 4, m.y + 10, m.w - 8, 18, 8); ctx.fill();
        ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(cx, m.y + 19, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(m.x - 4, m.y + 4, m.w + 8, 3);
      } else if (m.kind === 'turret') {
        ctx.fillStyle = flash ? '#ffffff' : '#334155';
        ctx.beginPath(); ctx.roundRect(m.x + 4, m.y + 24, m.w - 8, m.h - 24, 5); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(cx, m.y + 22, 14, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = '#06b6d4'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#f43f5e'; ctx.fillRect(m.x - 6, m.y + 14, 16, 6);
      } else if (m.kind === 'void_eye') {
        ctx.fillStyle = flash ? '#ffffff' : '#581c87';
        ctx.beginPath(); ctx.arc(cx, m.y + 19, 16, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#e879f9'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.ellipse(cx, m.y + 19, 10, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(cx + m.dir * 3, m.y + 19, 4, 0, Math.PI * 2); ctx.fill();
      } else if (m.kind === 'boss_frost') {
        if (m.enraged) { ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 22; }
        ctx.fillStyle = flash ? '#ffffff' : (m.enraged ? '#0369a1' : '#0e7490');
        ctx.beginPath(); ctx.roundRect(m.x + 6, m.y + 18, m.w - 12, m.h - 18, 14); ctx.fill();
        ctx.strokeStyle = '#a5f3fc'; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = '#67e8f9';
        ctx.beginPath(); ctx.moveTo(m.x + 14, m.y + 18); ctx.lineTo(m.x + 24, m.y - 12); ctx.lineTo(cx, m.y + 10); ctx.lineTo(m.x + m.w - 24, m.y - 12); ctx.lineTo(m.x + m.w - 14, m.y + 18); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.fillRect(cx - 18, m.y + 34, 12, 7); ctx.fillRect(cx + 6, m.y + 34, 12, 7);
        ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.arc(cx, m.y + 62, 11, 0, Math.PI * 2); ctx.fill();
      } else if (m.kind === 'boss_hydra') {
        if (m.enraged) { ctx.shadowColor = '#84cc16'; ctx.shadowBlur = 22; }
        ctx.fillStyle = flash ? '#ffffff' : (m.enraged ? '#365314' : '#14532d');
        ctx.beginPath(); ctx.roundRect(m.x + 8, m.y + 28, m.w - 16, m.h - 28, 16); ctx.fill();
        ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 3; ctx.stroke();
        [-24, 0, 24].forEach((hx, idx) => {
          const bobH = Math.sin(gs.time * 6 + idx * 2) * 5;
          ctx.fillStyle = flash ? '#ffffff' : '#4d7c0f';
          ctx.beginPath(); ctx.arc(cx + hx, m.y + 18 + bobH, 15, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#bef264'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = '#fef08a'; ctx.fillRect(cx + hx - 6, m.y + 14 + bobH, 4, 4); ctx.fillRect(cx + hx + 2, m.y + 14 + bobH, 4, 4);
        });
      } else if (m.kind === 'boss_mecha') {
        if (m.enraged) { ctx.shadowColor = '#f43f5e'; ctx.shadowBlur = 24; }
        if (m.shieldTimer > 0) {
          ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(cx, m.y + m.h / 2, 62, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = flash ? '#ffffff' : '#1e293b';
        ctx.beginPath(); ctx.roundRect(m.x + 4, m.y + 14, m.w - 8, m.h - 14, 12); ctx.fill();
        ctx.strokeStyle = m.enraged ? '#f43f5e' : '#06b6d4'; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = '#475569'; ctx.fillRect(m.x - 10, m.y + 24, 16, 12); ctx.fillRect(m.x + m.w - 6, m.y + 24, 16, 12);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(cx - 24, m.y + 28, 48, 8);
        ctx.fillStyle = '#22d3ee'; ctx.beginPath(); ctx.arc(cx, m.y + 58, 12, 0, Math.PI * 2); ctx.fill();
      } else if (m.kind === 'boss_final') {
        ctx.shadowColor = m.bossPhase === 3 ? '#facc15' : (m.bossPhase === 2 ? '#e879f9' : '#a855f7');
        ctx.shadowBlur = 28;
        if (m.shieldTimer > 0) {
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(cx, m.y + m.h / 2, 68, 0, Math.PI * 2); ctx.stroke();
        }
        const wFlap = Math.sin(gs.time * 8) * 10;
        ctx.fillStyle = m.bossPhase === 3 ? 'rgba(250,204,21,0.45)' : 'rgba(192,38,211,0.4)';
        ctx.beginPath(); ctx.moveTo(cx, m.y + 42); ctx.lineTo(m.x - 32, m.y + 8 + wFlap); ctx.lineTo(m.x - 18, m.y + 68); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx, m.y + 42); ctx.lineTo(m.x + m.w + 32, m.y + 8 + wFlap); ctx.lineTo(m.x + m.w + 18, m.y + 68); ctx.closePath(); ctx.fill();
        ctx.fillStyle = m.bossPhase === 3 ? '#7f1d1d' : '#3b0764';
        ctx.beginPath(); ctx.moveTo(m.x + 8, m.y + 24); ctx.lineTo(m.x - 16, m.y + m.h); ctx.lineTo(m.x + m.w + 16, m.y + m.h); ctx.lineTo(m.x + m.w - 8, m.y + 24); ctx.closePath(); ctx.fill();
        ctx.fillStyle = flash ? '#ffffff' : (m.bossPhase === 3 ? '#991b1b' : '#1e1b4b');
        ctx.beginPath(); ctx.roundRect(m.x + 6, m.y + 14, m.w - 12, m.h - 14, 16); ctx.fill();
        ctx.strokeStyle = m.bossPhase === 3 ? '#facc15' : '#e879f9'; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.moveTo(m.x + 14, m.y + 16); ctx.lineTo(m.x - 2, m.y - 22); ctx.lineTo(m.x + 32, m.y + 12); ctx.fill();
        ctx.beginPath(); ctx.moveTo(m.x + m.w - 14, m.y + 16); ctx.lineTo(m.x + m.w + 2, m.y - 22); ctx.lineTo(m.x + m.w - 32, m.y + 12); ctx.fill();
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(cx, m.y + 4, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = m.bossPhase === 3 ? '#fde047' : '#e879f9';
        ctx.beginPath(); ctx.arc(cx, m.y + 60, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(cx - 20, m.y + 32, 14, 6); ctx.fillRect(cx + 6, m.y + 32, 14, 6);
      }
      ctx.restore();

      // Bar HP Monster Biasa (muncul setelah ditembak!)
      if (!GB.isBossKind(m.kind) && m.hpBarTimer > 0) {
        const bw = Math.max(36, m.w + 4), bh = 6;
        const bx = cx - bw / 2, by = m.y - 13;
        ctx.save();
        ctx.globalAlpha = Math.min(1, m.hpBarTimer * 1.5);
        ctx.fillStyle = 'rgba(15,23,42,0.88)';
        ctx.beginPath(); ctx.roundRect(bx - 1.5, by - 1.5, bw + 3, bh + 3, 4); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(bx, by, bw * Math.max(0, m.displayHp / m.maxHp), bh);
        const ratio = Math.max(0, m.hp / m.maxHp);
        ctx.fillStyle = ratio > 0.5 ? '#22c55e' : (ratio > 0.25 ? '#f59e0b' : '#ef4444');
        ctx.fillRect(bx, by, bw * ratio, bh);
        ctx.restore();
      }
    }

    // Laser Beams
    for (const lb of gs.laserBeams) {
      const alpha = lb.life / lb.maxLife;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowColor = '#e879f9'; ctx.shadowBlur = 22;
      ctx.strokeStyle = '#d946ef'; ctx.lineWidth = 16 * alpha;
      ctx.beginPath(); ctx.moveTo(lb.x1, lb.y); ctx.lineTo(lb.x2, lb.y); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 9 * alpha;
      ctx.beginPath(); ctx.moveTo(lb.x1, lb.y); ctx.lineTo(lb.x2, lb.y); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4 * alpha;
      ctx.beginPath(); ctx.moveTo(lb.x1, lb.y); ctx.lineTo(lb.x2, lb.y); ctx.stroke();
      ctx.restore();
    }

    // Proyektil
    for (const pr of gs.projectiles) {
      ctx.save(); ctx.shadowColor = pr.color; ctx.shadowBlur = 14; ctx.fillStyle = pr.color;
      ctx.beginPath(); ctx.arc(pr.x, pr.y, pr.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(pr.x, pr.y, pr.r * 0.45, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    for (const ep of gs.enemyProjectiles) {
      ctx.save();
      const col = ep.color || '#fb7185';
      ctx.shadowColor = col; ctx.shadowBlur = 12;
      if (ep.style === 'arrow') {
        ctx.fillStyle = '#facc15'; ctx.fillRect(ep.x - 12, ep.y - 2.5, 24, 5);
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.moveTo(ep.x - 16, ep.y); ctx.lineTo(ep.x - 8, ep.y - 5); ctx.lineTo(ep.x - 8, ep.y + 5); ctx.fill();
      } else {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(ep.x, ep.y, ep.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Dash Afterimages
    const hero = GB.HEROES[GB.selectedHeroId];
    for (const ai of gs.afterimages) {
      ctx.globalAlpha = ai.life * 2.2; ctx.fillStyle = hero.accent;
      ctx.beginPath(); ctx.roundRect(ai.x + 5, ai.y + 14, 24, 30, 8); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 6. KARAKTER HERO DETAIL
    const p = gs.player;
    if (p.invuln === 0 || p.superShieldTimer > 0 || Math.floor(p.invuln * 16) % 2 === 0) {
      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h); ctx.scale(p.scaleX, p.scaleY); ctx.translate(-(p.x + p.w / 2), -(p.y + p.h));
      const cx = p.x + p.w / 2;
      const bob = p.onGround && Math.abs(p.vx) > 20 ? Math.abs(Math.sin(p.walkFrame)) * -2.5 : 0;

      if (p.superShieldTimer > 0) {
        const hue = (gs.time * 420) % 360;
        ctx.save();
        ctx.shadowColor = `hsl(${hue},100%,60%)`; ctx.shadowBlur = 24;
        ctx.strokeStyle = `hsl(${hue},100%,65%)`; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, p.y + p.h / 2, 36 + Math.sin(gs.time * 18) * 3, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 3; k++) {
          const ang = gs.time * 7 + (k * Math.PI * 2) / 3;
          ctx.fillStyle = `hsl(${(hue + k * 120) % 360},100%,70%)`;
          ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * 38, p.y + p.h / 2 + Math.sin(ang) * 38, 4.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      } else if (p.shield) {
        ctx.strokeStyle = 'rgba(56,189,248,0.9)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, p.y + p.h / 2, 33, 0, Math.PI * 2); ctx.stroke();
      }

      const wave = Math.sin(gs.time * 14) * 5;
      ctx.fillStyle = p.superShieldTimer > 0 ? `hsl(${(gs.time * 420) % 360},95%,60%)` : hero.scarf;
      ctx.beginPath(); ctx.moveTo(cx - p.facing * 4, p.y + 18 + bob);
      ctx.quadraticCurveTo(cx - p.facing * 24, p.y + 24 + wave + bob, cx - p.facing * 32, p.y + 42 - wave * 0.5);
      ctx.lineTo(cx - p.facing * 8, p.y + 38); ctx.closePath(); ctx.fill();

      const leg = p.onGround ? Math.sin(p.walkFrame) * 6 : 4;
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.roundRect(p.x + 7, p.y + 34, 7, 14 + leg * 0.35, 3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(p.x + 20, p.y + 34, 7, 14 - leg * 0.35, 3); ctx.fill();
      ctx.fillStyle = hero.accent;
      ctx.fillRect(p.x + 7, p.y + 44, 8, 4); ctx.fillRect(p.x + 20, p.y + 44, 8, 4);

      ctx.fillStyle = p.superShieldTimer > 0 ? `hsl(${(gs.time * 420 + 60) % 360},90%,58%)` : hero.body;
      ctx.beginPath(); ctx.roundRect(p.x + 4, p.y + 17 + bob, 26, 21, 8); ctx.fill();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = hero.armor; ctx.beginPath(); ctx.roundRect(p.x + 9, p.y + 20 + bob, 16, 7, 3); ctx.fill();
      ctx.fillStyle = '#fbbf24'; ctx.fillRect(p.x + 6, p.y + 32 + bob, 22, 3);

      ctx.fillStyle = '#fed7aa';
      ctx.beginPath(); ctx.arc(cx, p.y + 11 + bob, 10.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.5; ctx.stroke();

      if (hero.id === 'nova') {
        ctx.fillStyle = '#4c1d95';
        ctx.beginPath(); ctx.ellipse(cx, p.y + 5 + bob, 16, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx - 12, p.y + 4 + bob); ctx.lineTo(cx + 12, p.y + 4 + bob); ctx.lineTo(cx - p.facing * 4, p.y - 16 + bob); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(cx - 9, p.y + 1 + bob, 18, 3);
      } else if (hero.id === 'aether') {
        ctx.fillStyle = '#0284c7';
        ctx.beginPath(); ctx.arc(cx, p.y + 9 + bob, 11, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#e0f2fe'; ctx.fillRect(cx - 2, p.y - 4 + bob, 4, 7);
      } else {
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.arc(cx, p.y + 10 + bob, 11, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#f43f5e'; ctx.fillRect(cx - 11, p.y + 4 + bob, 22, 4);
      }

      ctx.fillStyle = hero.visor; ctx.shadowColor = hero.visor; ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.roundRect(p.facing > 0 ? cx + 1 : cx - 11, p.y + 8 + bob, 10, 4.5, 2); ctx.fill();
      ctx.shadowBlur = 0;

      if (hero.id === 'nova') {
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(p.facing > 0 ? p.x + 25 : p.x - 7, p.y + 22 + bob, 16, 4);
        ctx.fillStyle = p.laserTimer > 0 ? '#e879f9' : '#c084fc'; ctx.beginPath(); ctx.arc(p.facing > 0 ? p.x + 42 : p.x - 8, p.y + 24 + bob, 5, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.roundRect(p.facing > 0 ? p.x + 24 : p.x - 6, p.y + 22 + bob, 16, 6, 3); ctx.fill();
        ctx.fillStyle = p.laserTimer > 0 ? '#e879f9' : hero.accent; ctx.fillRect(p.facing > 0 ? p.x + 34 : p.x - 6, p.y + 23 + bob, 6, 4);
      }
      if (p.muzzleFlash > 0) {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(p.facing > 0 ? p.x + 43 : p.x - 9, p.y + 24 + bob, 7.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Partikel & Floating Text
    for (const pt of gs.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife); ctx.fillStyle = pt.color; ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;
    for (const ft of gs.floatingTexts) {
      ctx.globalAlpha = Math.max(0, ft.life); ctx.fillStyle = ft.color; ctx.font = '800 14px Inter'; ctx.textAlign = 'center'; ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;

    ctx.restore(); // End camera

    // Partikel Cuaca
    if (['snow', 'embers', 'spores', 'sand'].includes(z.weather)) {
      ctx.fillStyle = z.weather === 'snow' ? 'rgba(255,255,255,0.75)' : (z.weather === 'spores' ? 'rgba(190,242,100,0.75)' : (z.weather === 'sand' ? 'rgba(253,224,71,0.65)' : 'rgba(251,146,60,0.8)'));
      for (const wp of gs.weatherParticles) {
        ctx.beginPath(); ctx.arc(((wp.x % viewW) + viewW) % viewW, wp.y, wp.r, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Bar HP Bos Monster (Muncul saat Player mencapai Area Bos!)
    if (activeBoss && gs.bossBarVisible) {
      const bw = Math.min(400, viewW * 0.76), bx = (viewW - bw) / 2;
      const isFinal = activeBoss.kind === 'boss_final';
      ctx.fillStyle = 'rgba(15,23,42,0.92)';
      ctx.beginPath(); ctx.roundRect(bx - 12, 10, bw + 24, 44, 12); ctx.fill();
      ctx.strokeStyle = activeBoss.enraged ? '#facc15' : (isFinal ? '#e879f9' : '#f43f5e');
      ctx.lineWidth = 2; ctx.stroke();

      const phaseLabel = isFinal
        ? (activeBoss.bossPhase === 3 ? '🔥 FASE 3: OMEGA MURKA' : (activeBoss.bossPhase === 2 ? '⚡ FASE 2: BADAI KOSMIK' : '👑 FINAL BOSS'))
        : (activeBoss.enraged ? '🔥 FASE 2 MURKA' : '⚔️ BOS STAGE ' + z.id);

      ctx.fillStyle = activeBoss.enraged ? '#fde047' : '#f8fafc';
      ctx.font = 'bold 11px Orbitron'; ctx.textAlign = 'left';
      ctx.fillText(`${phaseLabel} — ${activeBoss.bossName}`, bx, 25);
      ctx.textAlign = 'right'; ctx.fillStyle = '#fda4af';
      ctx.fillText(`HP ${Math.max(0, Math.ceil(activeBoss.hp))}/${activeBoss.maxHp}`, bx + bw, 25);

      ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.roundRect(bx, 31, bw, 13, 6); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.roundRect(bx, 31, bw * Math.max(0, activeBoss.displayHp / activeBoss.maxHp), 13, 6); ctx.fill();

      const bg = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      if (isFinal) { bg.addColorStop(0, '#c026d3'); bg.addColorStop(1, '#f43f5e'); }
      else if (activeBoss.kind === 'boss_frost') { bg.addColorStop(0, '#0284c7'); bg.addColorStop(1, '#67e8f9'); }
      else if (activeBoss.kind === 'boss_hydra') { bg.addColorStop(0, '#16a34a'); bg.addColorStop(1, '#a3e635'); }
      else { bg.addColorStop(0, '#dc2626'); bg.addColorStop(1, '#fb923c'); }
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.roundRect(bx, 31, bw * Math.max(0, activeBoss.hp / activeBoss.maxHp), 13, 6); ctx.fill();
    }

    ctx.restore();
  };
})(window.GB);
