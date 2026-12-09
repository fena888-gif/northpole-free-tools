
/* North Pole free tools — 純 Canvas，零外部依賴 */
(function () {
  const CREAM1 = '#fffdf6', CREAM2 = '#f5e6c4', RED = '#8b1a1a', REDD = '#5e0e0e',
        GOLD = '#c99738', GOLDL = '#eed494', INK = '#342419';

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function spaced(ctx, text, cx, y, spacing) {
    const prev = ctx.textAlign; ctx.textAlign = 'left';
    const chars = [...text];
    const widths = chars.map(c => ctx.measureText(c).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
    let x = cx - total / 2;
    chars.forEach((c, i) => { ctx.fillText(c, x, y); x += widths[i] + spacing; });
    ctx.textAlign = prev;
  }
  function wrap(ctx, text, maxW) {
    const words = text.split(/\s+/), lines = [], cur = [];
    let line = '';
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
      else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }
  function drawSeal(ctx, cx, cy, r) {
    const g = ctx.createRadialGradient(cx - r * .35, cy - r * .35, r * .1, cx, cy, r * 1.15);
    g.addColorStop(0, '#f8e3a1'); g.addColorStop(.55, GOLD); g.addColorStop(1, '#8b5d12');
    ctx.save();
    ctx.beginPath();
    const pts = 40;
    for (let i = 0; i < pts; i++) {
      const a = (i / pts) * Math.PI * 2, rad = r * (.94 + (i % 2 ? .06 : 0));
      const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath(); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = '#6e4708'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r * .72, 0, Math.PI * 2);
    ctx.fillStyle = RED; ctx.fill(); ctx.strokeStyle = '#f5dc93'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r * .62, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(245,220,147,.8)'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#f8e3a1'; ctx.textAlign = 'center';
    ctx.font = 'bold 10px Georgia, serif'; ctx.fillText('NORTH POLE', cx, cy - r * .3);
    ctx.fillStyle = '#fff'; ctx.font = 'bold ' + Math.round(r * .34) + 'px Georgia, serif';
    ctx.fillText('APPROVED', cx, cy + r * .08);
    ctx.fillStyle = '#f8e3a1'; ctx.font = 'bold 9px Georgia, serif';
    ctx.fillText('★ NICE LIST ★', cx, cy + r * .34);
    ctx.restore();
  }

  function drawCertificate(canvas, o) {
    const W = 1056, H = 816, S = 2;
    canvas.width = W * S; canvas.height = H * S;
    canvas.style.aspectRatio = '11 / 8.5';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(S, 0, 0, S, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createRadialGradient(W / 2, H * .45, 40, W / 2, H * .45, W * .72);
    bg.addColorStop(0, CREAM1); bg.addColorStop(.65, '#f9efd8'); bg.addColorStop(1, '#f3e4c3');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.strokeRect(30, 30, W - 60, H - 60);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2.5; ctx.strokeRect(46, 46, W - 92, H - 92);
    ctx.strokeStyle = 'rgba(201,151,56,.7)'; ctx.lineWidth = 1; ctx.strokeRect(53, 53, W - 106, H - 106);
    // 四角金飾
    ctx.strokeStyle = GOLD; ctx.lineWidth = 4;
    const c = 40;
    [[56, 56, 1, 1], [W - 56, 56, -1, 1], [56, H - 56, 1, -1], [W - 56, H - 56, -1, -1]].forEach(([x, y, sx, sy]) => {
      ctx.beginPath(); ctx.moveTo(x + sx * c, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * c); ctx.stroke();
    });

    // 緞帶
    ctx.font = 'bold 12.5px Georgia, serif';
    const rib = '★ OFFICIAL NORTH POLE WORKSHOP DECREE ★';
    const ribW = ctx.measureText(rib).width + 44;
    ctx.fillStyle = RED; ctx.fillRect(W / 2 - ribW / 2, 74, ribW, 30);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 1.5; ctx.strokeRect(W / 2 - ribW / 2, 74, ribW, 30);
    ctx.fillStyle = GOLDL; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(rib, W / 2, 89.5);
    ctx.textBaseline = 'alphabetic';

    ctx.textAlign = 'center';
    ctx.fillStyle = REDD; ctx.font = 'bold 46px Georgia, "Times New Roman", serif';
    ctx.fillText('OFFICIAL NICE LIST', W / 2, 152);

    ctx.fillStyle = '#8c6623'; ctx.font = 'bold 15px Georgia, serif';
    spaced(ctx, 'CERTIFICATE OF CHRISTMAS EXCELLENCE', W / 2, 180, 3.4);

    const g = ctx.createLinearGradient(W / 2 - 220, 0, W / 2 + 220, 0);
    g.addColorStop(0, 'rgba(201,151,56,0)'); g.addColorStop(.35, GOLD);
    g.addColorStop(.5, RED); g.addColorStop(.65, GOLD); g.addColorStop(1, 'rgba(201,151,56,0)');
    ctx.fillStyle = g; ctx.fillRect(W / 2 - 220, 196, 440, 2);

    ctx.fillStyle = '#554233'; ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('This Official Polar Scroll Proudly Certifies That', W / 2, 232);

    // 名字
    const name = (o.name || 'Child Name').trim().slice(0, 28);
    ctx.save();
    let fs = 62;
    ctx.font = '600 ' + fs + 'px "Brush Script MT", "Segoe Script", Georgia, cursive';
    while (ctx.measureText(name).width > 620 && fs > 26) {
      fs -= 3; ctx.font = '600 ' + fs + 'px "Brush Script MT", "Segoe Script", Georgia, cursive';
    }
    ctx.fillStyle = RED; ctx.fillText(name, W / 2, 300);
    const nw = Math.max(420, ctx.measureText(name).width + 70);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(W / 2 - nw / 2, 314); ctx.lineTo(W / 2 + nw / 2, 314); ctx.stroke();
    ctx.restore();

    // 內文
    const age = (o.age || '').trim();
    const agePh = age ? ' (Age ' + age + ')' : '';
    const body = name + agePh + " has been checked twice in Santa's Great Golden Book and is hereby officially placed on the North Pole Nice List for showing remarkable kindness, courage, and holiday spirit throughout the year.";
    ctx.fillStyle = INK; ctx.font = '18px Georgia, serif';
    const lines = wrap(ctx, body, 790);
    const bodyTop = 352;
    lines.forEach((l, i) => ctx.fillText(l, W / 2, bodyTop + i * 29));

    // 表揚框
    const praise = (o.praise || '').trim();
    const praiseTxt = praise ? '"Special North Pole Commendation for ' + praise + '!"'
                             : '"Keep shining bright and spreading Christmas joy all year long!"';
    ctx.font = 'italic 18px Georgia, serif';
    const pLines = wrap(ctx, praiseTxt, 700);
    const boxH = pLines.length * 28 + 26;
    const boxY = bodyTop + lines.length * 29 + 16;
    ctx.fillStyle = 'rgba(201,151,56,.13)'; ctx.fillRect(W / 2 - 400, boxY, 800, boxH);
    ctx.fillStyle = RED; ctx.fillRect(W / 2 - 400, boxY, 4, boxH); ctx.fillRect(W / 2 + 396, boxY, 4, boxH);
    ctx.fillStyle = REDD;
    pLines.forEach((l, i) => ctx.fillText(l, W / 2, boxY + 30 + i * 28));

    // 頁腳
    const fy = 726;
    ctx.textAlign = 'center';
    const dt = (o.date || 'December 2026').trim();
    ctx.fillStyle = REDD; ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(dt, 210, fy - 26);
    ctx.fillStyle = '#6b4e22'; ctx.font = 'bold 11px Georgia, serif';
    spaced(ctx, 'DATE SEALED AT THE NORTH POLE', 210, fy - 4, 1.6);

    drawSeal(ctx, W / 2, fy - 20, 74);

    ctx.fillStyle = REDD; ctx.font = 'italic 40px "Brush Script MT", "Segoe Script", cursive';
    ctx.fillText('Santa Claus', W - 210, fy - 22);
    ctx.strokeStyle = '#6b4e22'; ctx.lineWidth = 1.5; ctx.beginPath();
    ctx.moveTo(W - 340, fy - 10); ctx.lineTo(W - 80, fy - 10); ctx.stroke();
    ctx.fillStyle = '#6b4e22'; ctx.font = 'bold 11px Georgia, serif';
    spaced(ctx, 'OFFICIAL SIGNATURE OF SANTA CLAUS', W - 210, fy + 10, 1.4);

    const code = (name.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'MAGIC');
    ctx.textAlign = 'right'; ctx.fillStyle = '#9c7f52';
    ctx.font = '10px monospace';
    ctx.fillText('NP-2026-' + code + '-VERIFIED', W - 66, H - 68);
  }

  /* ---------- 禪意書法壁紙 ---------- */
  const PAPER = '#f4efe4';
  function drawEnso(ctx, cx, cy, R) {
    ctx.save();
    ctx.translate(cx, cy);
    const start = -Math.PI * 1.58, end = Math.PI * 0.36;   // 留一道缺口＝一筆未閉之圓
    const seg = 150;
    ctx.lineCap = 'round';
    for (let i = 0; i < seg; i++) {
      const t0 = i / seg, t1 = (i + 1) / seg;
      const a0 = start + (end - start) * t0, a1 = start + (end - start) * t1;
      const w = 0.22 + 0.78 * Math.sin(Math.min(1, t0 * 1.06 + 0.04) * Math.PI);
      const wob = Math.sin(t0 * 17) * R * 0.008;
      const r = R + wob;
      ctx.strokeStyle = 'rgba(22,18,14,' + (0.3 + 0.5 * w).toFixed(3) + ')';
      ctx.lineWidth = R * (0.012 + 0.085 * w);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a0) * r, Math.sin(a0) * r * 0.97);
      ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r * 0.97);
      ctx.stroke();
    }
    // 飛白墨點
    let sd = 991;
    const rnd2 = () => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return sd / 0x7fffffff; };
    for (let i = 0; i < 26; i++) {
      const a = start + (end - start) * rnd2();
      const rr2 = R * (0.9 + rnd2() * 0.18);
      ctx.beginPath();
      ctx.arc(Math.cos(a) * rr2, Math.sin(a) * rr2 * 0.97, R * (0.004 + rnd2() * 0.008), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(22,18,14,' + (0.25 + rnd2() * 0.45).toFixed(2) + ')';
      ctx.fill();
    }
    ctx.restore();
  }

  function drawWallpaper(canvas, o) {
    const W = o.w || 1170, H = o.h || 2532;
    canvas.width = W; canvas.height = H;
    canvas.style.aspectRatio = W + ' / ' + H;
    const ctx = canvas.getContext('2d');
    const S = Math.min(W, H);                 // 短邊基準：任何比例都不溢出
    const wide = W > H * 1.15;                // 桌面橫式走左右分欄

    // 宣紙底
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#fdfaf3'); bg.addColorStop(.5, PAPER); bg.addColorStop(1, '#e9e0cf');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    // 纖維（固定種子，重跑一致）
    let seed = W * 7 + H;
    const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    ctx.save();
    for (let i = 0; i < 900; i++) {
      const x = rnd() * W, y = rnd() * H, len = 6 + rnd() * 40;
      ctx.strokeStyle = 'rgba(120,105,85,' + (0.03 + rnd() * 0.06).toFixed(3) + ')';
      ctx.lineWidth = 0.6 + rnd() * 1.4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y + (rnd() - .5) * 8); ctx.stroke();
    }
    ctx.restore();

    // 一筆圓相
    const cx = wide ? W * 0.30 : W * 0.5;
    const cy = wide ? H * 0.50 : H * 0.34;
    drawEnso(ctx, cx, cy, S * 0.27);

    const lang = o.lang === 'cn' ? 'cn' : 'en';
    const word = (o.word || (lang === 'cn' ? '靜' : 'Breathe')).trim().slice(0, 18);
    const tx = wide ? W * 0.69 : cx;
    const ty = wide ? H * 0.50 : H * 0.66;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#17130f';

    let blockBottom = ty;
    if (lang === 'cn') {
      const chars = [...word];
      const per = chars.length > 2 ? 3 : chars.length;      // 每欄字數（直書）
      const cols = Math.ceil(chars.length / per);
      const size = Math.min(S * 0.24, (H * 0.40) / per);
      const colGap = size * 1.12;
      ctx.font = '700 ' + Math.round(size) + 'px "Noto Serif TC","Songti TC","PingFang TC","Microsoft JhengHei",serif';
      const x0 = tx + (cols > 1 ? colGap * (cols - 1) / 2 : 0);
      const y0 = ty - ((per - 1) * size * 0.54) / 2;
      chars.forEach((ch, i) => {
        const col = Math.floor(i / per), row = i % per;
        ctx.fillText(ch, x0 - col * colGap, y0 + row * size * 0.54 * 2);
      });
      blockBottom = y0 + ((per - 1) * size * 0.54);
    } else {
      const words = word.split(/\s+/);
      let fs = S * 0.17;
      const maxW = wide ? W * 0.44 : W * 0.80;
      const measure = (px) => {
        ctx.font = 'italic 600 ' + Math.round(px) + 'px Georgia, "Times New Roman", serif';
        let widest = 0;
        words.forEach((w) => {
          const sp = w.length > 1 ? Math.min(24, Math.max(4, px * 0.09)) : 0;
          widest = Math.max(widest, ctx.measureText(w).width + sp * (w.length - 1));
        });
        return widest;
      };
      while (measure(fs) > maxW && fs > S * 0.06) { fs -= 3; }
      const lineH = fs * 1.18;
      const totalH = lineH * words.length;
      let y = ty - totalH / 2 + lineH / 2;
      words.forEach((w) => {
        ctx.font = 'italic 600 ' + Math.round(fs) + 'px Georgia, "Times New Roman", serif';
        const sp = w.length > 1 ? Math.min(24, Math.max(4, fs * 0.09)) : 0;
        const chars = [...w];
        const widths = chars.map(ch => ctx.measureText(ch).width);
        const total = widths.reduce((a, b) => a + b, 0) + sp * (chars.length - 1);
        let x = tx - total / 2;
        chars.forEach((ch, i) => { ctx.fillText(ch, x + widths[i] / 2, y); x += widths[i] + sp; });
        y += lineH;
      });
      blockBottom = ty + totalH / 2 - lineH / 2;
    }
    ctx.textBaseline = 'alphabetic';

    // 朱紅印章
    const sealSize = S * 0.075;
    const sx = Math.min(W * 0.86, tx + S * 0.2);
    const sy = Math.min(H * 0.86, blockBottom + S * 0.13);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.05);
    ctx.fillStyle = '#c0342b'; ctx.fillRect(-sealSize / 2, -sealSize / 2, sealSize, sealSize);
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = sealSize * 0.025;
    ctx.strokeRect(-sealSize / 2 + sealSize * 0.09, -sealSize / 2 + sealSize * 0.09, sealSize * 0.82, sealSize * 0.82);
    ctx.fillStyle = '#fff8f2';
    ctx.font = '600 ' + Math.round(sealSize * 0.42) + 'px "Noto Serif TC","Songti TC","PingFang TC",serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('禪', 0, 0);
    ctx.restore();

    // 品牌小字
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(60,50,40,.4)';
    ctx.font = '600 ' + Math.round(S * 0.016) + 'px -apple-system,Segoe UI,sans-serif';
    ctx.fillText('NORTH POLE MAGIC STUDIO · FREE WALLPAPER', W / 2, H * 0.94);
  }

  /* ---------- 下載 / 列印 / 加購 ---------- */
  function toast(msg) {
    let el = document.querySelector('.dl-toast');
    if (!el) { el = document.createElement('div'); el.className = 'dl-toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2600);
  }
  function download(canvas, filename) {
    const a = document.createElement('a');
    a.download = filename;
    a.href = canvas.toDataURL('image/png');
    document.body.appendChild(a); a.click(); a.remove();
    toast('✅ 已下載 PNG：' + filename + '（加購優惠見下方）');
    openUpsell();
  }
  function printCanvas(canvas, landscape) {
    const w = window.open('', '_blank');
    if (!w) { toast('請允許彈出視窗以列印'); return; }
    const img = canvas.toDataURL('image/png');
    w.document.write('<!doctype html><html><head><title>Print</title><style>' +
      '@page{size:' + (landscape ? '11in 8.5in' : '8.5in 11in') + ';margin:0}' +
      'body{margin:0}img{width:100%;display:block}</style></head><body><img src="' + img + '">' +
      '<script>img=document.images[0];img.onload=function(){setTimeout(function(){window.print()},250)}<' + '/script>' +
      '</body></html>');
    w.document.close();
    openUpsell();
  }
  function openUpsell() {
    const el = document.getElementById('upsell');
    if (el) { setTimeout(() => el.classList.add('on'), 350); }
  }

  window.NPTools = { drawCertificate, drawWallpaper, download, printCanvas, openUpsell, toast };
})();
