(function () {
  'use strict';

  /* 1. WELCOME -> PAGE ROLL -> WARP-SPEED TECH PHOTO TUNNEL */
  const introStage = document.getElementById('intro-stage');
  const welcomeSheet = document.getElementById('welcome-sheet');
  const enterBtn = document.getElementById('enter-btn');
  const skipBtn = document.getElementById('skip-intro');
  const replayBtn = document.getElementById('replay-intro');
  const tunnelIdentity = document.getElementById('tunnel-identity');
  const warpStatus = document.getElementById('warp-status');
  const appShell = document.getElementById('app-shell');
  const canvas = document.getElementById('tunnel-canvas');
  const ctx = canvas.getContext('2d');

  let tunnelAnimId = null;
  let tunnelSpeed = 0.012;
  let warping = false;

  const TECH_CARDS = [
    { label: 'AWS / AZURE / GCP', sub: 'MULTI-CLOUD ARCH', accent: '#38bdf8' },
    { label: 'TERRAFORM & K8S', sub: 'INFRA AS CODE', accent: '#a78bfa' },
    { label: 'REACT + NODE.JS', sub: 'FULL-STACK APPS', accent: '#60a5fa' },
    { label: 'N8N & WORKATO', sub: 'AI AUTOMATIONS', accent: '#4ade80' },
    { label: 'DOCKER & CI/CD', sub: 'DEVOPS PIPELINES', accent: '#fb923c' },
    { label: 'LAMBDA & S3', sub: 'SERVERLESS CLOUD', accent: '#f472b6' },
    { label: 'PYTHON & C++', sub: 'SYSTEMS & APIS', accent: '#facc15' },
    { label: 'ESP32 & IOT', sub: 'EDGE HARDWARE', accent: '#2dd4bf' }
  ];

  let particles = [];
  function initTunnel() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = Array.from({ length: 44 }, (_, i) => ({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 1000,
      z: Math.random() * 1400 + 100,
      prevZ: 1500,
      card: TECH_CARDS[i % TECH_CARDS.length]
    }));
  }

  function renderTunnel() {
    const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2;
    ctx.fillStyle = warping ? 'rgba(7, 7, 9, 0.22)' : 'rgba(7, 7, 9, 0.55)';
    ctx.fillRect(0, 0, w, h);

    if (warping) tunnelSpeed = Math.min(tunnelSpeed * 1.11, 0.28);

    for (const p of particles) {
      p.prevZ = p.z;
      p.z -= 1400 * tunnelSpeed;
      if (p.z <= 12) {
        p.x = (Math.random() - 0.5) * 1600;
        p.y = (Math.random() - 0.5) * 1000;
        p.z = 1450;
        p.prevZ = 1450;
      }

      const scale = 340 / p.z;
      const sx = cx + p.x * scale, sy = cy + p.y * scale;
      const prevScale = 340 / p.prevZ;
      const px = cx + p.x * prevScale, py = cy + p.y * prevScale;

      if (warping && tunnelSpeed > 0.045) {
        ctx.strokeStyle = p.card.accent;
        ctx.lineWidth = Math.max(1.2, scale * 2.4);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      } else {
        const cw = Math.max(36, 136 * scale), ch = Math.max(22, 76 * scale);
        ctx.save();
        ctx.globalAlpha = Math.min(1, (1450 - p.z) / 500);
        ctx.fillStyle = '#121217';
        ctx.strokeStyle = p.card.accent;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(sx - cw / 2, sy - ch / 2, cw, ch, 6 * scale);
        } else {
          ctx.rect(sx - cw / 2, sy - ch / 2, cw, ch);
        }
        ctx.fill();
        ctx.stroke();

        if (cw > 52) {
          ctx.fillStyle = '#ffffff';
          ctx.font = '600 ' + Math.max(8, Math.round(11.5 * scale)) + 'px "JetBrains Mono", monospace';
          ctx.fillText(p.card.label, sx - cw / 2 + 8 * scale, sy - 2 * scale);
          ctx.fillStyle = '#9ca3af';
          ctx.font = '400 ' + Math.max(6, Math.round(8.5 * scale)) + 'px "JetBrains Mono", monospace';
          ctx.fillText(p.card.sub, sx - cw / 2 + 8 * scale, sy + 12 * scale);
        }
        ctx.restore();
      }
    }
    tunnelAnimId = requestAnimationFrame(renderTunnel);
  }

  function finishIntro() {
    cancelAnimationFrame(tunnelAnimId);
    introStage.classList.add('is-done');
    appShell.classList.remove('is-hidden');
  }

  function startSequence() {
    welcomeSheet.classList.add('is-rolling');
    initTunnel();
    tunnelSpeed = 0.011;
    warping = false;
    renderTunnel();

    setTimeout(() => {
      tunnelIdentity.classList.add('is-visible');
      warpStatus.textContent = 'Traversing engineering stack...';
    }, 550);

    setTimeout(() => {
      warping = true;
      warpStatus.textContent = 'WARP SPEED ENGAGED // LAUNCHING WORKSPACE';
      tunnelIdentity.classList.add('is-warping');
    }, 2600);

    setTimeout(finishIntro, 3900);
  }

  enterBtn.addEventListener('click', startSequence);
  skipBtn.addEventListener('click', finishIntro);
  replayBtn.addEventListener('click', () => {
    welcomeSheet.classList.remove('is-rolling');
    tunnelIdentity.classList.remove('is-visible', 'is-warping');
    appShell.classList.add('is-hidden');
    introStage.classList.remove('is-done');
  });

  window.addEventListener('resize', () => {
    if (!introStage.classList.contains('is-done')) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  });

  /* 2. PAGE DROPS FLAT & DRIVE THROUGH DAWN/SUNSET OR MOONLIT SAND DUNES */
  const pagePlane = document.getElementById('page-plane');
  const sunsetOverlay = document.getElementById('sunset-overlay');
  const hCanvas = document.getElementById('horizon-canvas');
  const hCtx = hCanvas ? hCanvas.getContext('2d') : null;
  const navLinks = document.querySelectorAll('.nav-link');
  let isTransitioning = false;
  let horizonRaf = null;

  function isDarkMode() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr) return attr === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function startHorizonDrive(durationMs) {
    if (!hCanvas || !hCtx) return;
    cancelAnimationFrame(horizonRaf);
    hCanvas.width = window.innerWidth;
    hCanvas.height = window.innerHeight;
    const dark = isDarkMode();
    const start = performance.now();

    const stars = Array.from({ length: 95 }, () => ({
      x: Math.random() * hCanvas.width,
      y: Math.random() * hCanvas.height * 0.56,
      r: Math.random() * 1.7 + 0.4,
      twinkle: Math.random() * Math.PI * 2
    }));
    const shooters = Array.from({ length: 5 }, (_, i) => ({
      x: hCanvas.width * (0.2 + i * 0.18),
      y: hCanvas.height * (0.06 + i * 0.06),
      vx: -(560 + Math.random() * 280),
      vy: 220 + Math.random() * 120,
      delay: i * 0.18
    }));

    function drawDuneLayer(w, h, horizonY, baseHeight, amp, freq, phase, color, highlight) {
      hCtx.beginPath();
      hCtx.moveTo(0, h);
      for (let x = 0; x <= w + 20; x += 14) {
        const y = horizonY + baseHeight
          - Math.sin(x * freq + phase) * amp
          - Math.cos(x * freq * 0.55 - phase * 0.7) * (amp * 0.48);
        hCtx.lineTo(x, y);
      }
      hCtx.lineTo(w, h);
      hCtx.closePath();
      hCtx.fillStyle = color;
      hCtx.fill();

      hCtx.strokeStyle = highlight;
      hCtx.lineWidth = 1.5;
      hCtx.stroke();
    }

    function frame(now) {
      const elapsed = (now - start) / 1000;
      const t = Math.min(1, (now - start) / durationMs);
      const w = hCanvas.width;
      const h = hCanvas.height;
      const horizonY = h * 0.52;

      const skyGrad = hCtx.createLinearGradient(0, 0, 0, horizonY + 35);
      if (dark) {
        skyGrad.addColorStop(0, '#02040a');
        skyGrad.addColorStop(0.55, '#0b132b');
        skyGrad.addColorStop(1, '#1e293b');
      } else {
        skyGrad.addColorStop(0, '#1e1b4b');
        skyGrad.addColorStop(0.36, '#7c2d12');
        skyGrad.addColorStop(0.74, '#ea580c');
        skyGrad.addColorStop(1, '#fde047');
      }
      hCtx.fillStyle = skyGrad;
      hCtx.fillRect(0, 0, w, h);

      if (dark) {
        for (const s of stars) {
          const alpha = 0.35 + 0.65 * Math.abs(Math.sin(elapsed * 3.5 + s.twinkle));
          hCtx.fillStyle = 'rgba(248, 250, 252, ' + alpha + ')';
          hCtx.beginPath();
          hCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          hCtx.fill();
        }

        const moonX = w * 0.5;
        const moonY = horizonY - 92 - t * 22;
        const moonGlow = hCtx.createRadialGradient(moonX, moonY, 12, moonX, moonY, 170);
        moonGlow.addColorStop(0, 'rgba(226, 232, 240, 0.65)');
        moonGlow.addColorStop(0.45, 'rgba(148, 163, 184, 0.18)');
        moonGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
        hCtx.fillStyle = moonGlow;
        hCtx.beginPath();
        hCtx.arc(moonX, moonY, 170, 0, Math.PI * 2);
        hCtx.fill();

        hCtx.fillStyle = '#f8fafc';
        hCtx.beginPath();
        hCtx.arc(moonX, moonY, 36, 0, Math.PI * 2);
        hCtx.fill();

        for (const sh of shooters) {
          const localT = elapsed - sh.delay;
          if (localT > 0 && localT < 0.75) {
            const sx = sh.x + sh.vx * localT;
            const sy = sh.y + sh.vy * localT;
            const tailX = sx - sh.vx * 0.18;
            const tailY = sy - sh.vy * 0.18;
            const grad = hCtx.createLinearGradient(sx, sy, tailX, tailY);
            grad.addColorStop(0, 'rgba(255,255,255,0.98)');
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            hCtx.strokeStyle = grad;
            hCtx.lineWidth = 2.2;
            hCtx.beginPath();
            hCtx.moveTo(sx, sy);
            hCtx.lineTo(tailX, tailY);
            hCtx.stroke();
          }
        }
      } else {
        const sunX = w * 0.5;
        const sunY = horizonY - 10 - t * 30;
        const sunGlow = hCtx.createRadialGradient(sunX, sunY, 18, sunX, sunY, 260);
        sunGlow.addColorStop(0, 'rgba(254, 240, 138, 0.98)');
        sunGlow.addColorStop(0.38, 'rgba(251, 146, 60, 0.5)');
        sunGlow.addColorStop(1, 'rgba(234, 88, 12, 0)');
        hCtx.fillStyle = sunGlow;
        hCtx.beginPath();
        hCtx.arc(sunX, sunY, 260, 0, Math.PI * 2);
        hCtx.fill();

        hCtx.fillStyle = '#fef08a';
        hCtx.beginPath();
        hCtx.arc(sunX, sunY, 56, 0, Math.PI * 2);
        hCtx.fill();
      }

      const driveDist = elapsed * 5.8;
      if (dark) {
        drawDuneLayer(w, h, horizonY, 26, 24, 0.0042, driveDist * 0.65, '#0f172a', 'rgba(148,163,184,0.4)');
        drawDuneLayer(w, h, horizonY, 85, 38, 0.0031, -driveDist * 1.2, '#090d16', 'rgba(203,213,225,0.3)');
        drawDuneLayer(w, h, horizonY, 165, 54, 0.0022, driveDist * 2.0, '#04060b', 'rgba(226,232,240,0.25)');
      } else {
        drawDuneLayer(w, h, horizonY, 24, 24, 0.0042, driveDist * 0.65, '#9a3412', 'rgba(253,224,71,0.5)');
        drawDuneLayer(w, h, horizonY, 82, 38, 0.0031, -driveDist * 1.2, '#7c2d12', 'rgba(251,146,60,0.42)');
        drawDuneLayer(w, h, horizonY, 162, 54, 0.0022, driveDist * 2.0, '#431407', 'rgba(253,186,116,0.32)');
      }

      const roadTop = horizonY + 10;
      hCtx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.26)' : 'rgba(253, 224, 71, 0.3)';
      hCtx.lineWidth = 1.2;
      for (let i = -5; i <= 5; i++) {
        hCtx.beginPath();
        hCtx.moveTo(w * 0.5 + i * 24, roadTop);
        hCtx.lineTo(w * 0.5 + i * 200, h);
        hCtx.stroke();
      }
      for (let r = 0; r < 8; r++) {
        const prog = ((r / 8) + elapsed * 2.0) % 1;
        const y = roadTop + Math.pow(prog, 2.2) * (h - roadTop);
        hCtx.beginPath();
        hCtx.moveTo(0, y);
        hCtx.lineTo(w, y);
        hCtx.stroke();
      }

      if (t < 1) {
        horizonRaf = requestAnimationFrame(frame);
      }
    }

    horizonRaf = requestAnimationFrame(frame);
  }

  function navigateSection(targetId) {
    const nextSec = document.getElementById('sec-' + targetId);
    if (!nextSec || isTransitioning || nextSec.classList.contains('active')) return;
    isTransitioning = true;

    navLinks.forEach(a => a.classList.toggle('active', a.dataset.nav === targetId));

    pagePlane.classList.add('is-dropping-flat');
    sunsetOverlay.classList.add('is-driving');
    startHorizonDrive(1350);

    setTimeout(() => {
      document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
      nextSec.classList.add('active');
      window.scrollTo({ top: 0 });
      pagePlane.classList.remove('is-dropping-flat');
      pagePlane.classList.add('is-entering-horizon');
    }, 760);

    setTimeout(() => {
      sunsetOverlay.classList.remove('is-driving');
      requestAnimationFrame(() => {
        pagePlane.classList.remove('is-entering-horizon');
        isTransitioning = false;
      });
    }, 1280);
  }

  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigateSection(el.dataset.nav);
    });
  });

  /* 3. EXPLODED ARCHITECTURE PROJECT CARDS */
  const PROJECTS = [
    {
      title: 'CloudDrive — Serverless Cloud Storage Platform',
      status: 'Production Serverless Architecture · React + AWS',
      summary: 'Multi-tenant cloud file storage platform featuring OIDC authentication, direct browser-to-S3 pre-signed transfers that bypass API Gateway payload bottlenecks, and real-time storage analytics.',
      tags: ['React', 'Node.js', 'AWS Cognito', 'Lambda', 'API Gateway', 'Amazon S3', 'DynamoDB'],
      links: [{ label: 'Source Repository ↗', href: 'https://github.com/aafaqsaadat/CloudDrive' }],
      layers: [
        { name: '01 // Client Dashboard', tech: 'React · Node.js', desc: 'Responsive file manager with direct browser-to-S3 pre-signed uploads and per-user storage tracking.', badge: 'Direct S3 Transfer' },
        { name: '02 // Serverless API Layer', tech: 'API Gateway · AWS Lambda', desc: 'Stateless REST microservices orchestrating signed URL generation, object indexing, and deletion.', badge: 'Zero Idle Compute' },
        { name: '03 // Storage & Metadata', tech: 'Amazon S3 · DynamoDB', desc: 'Prefix-isolated S3 object buckets backed by DynamoDB ownership and storage consumption records.', badge: 'Tenant Isolated' },
        { name: '04 // Identity & Access', tech: 'AWS Cognito · IAM', desc: 'OIDC user authentication with scoped per-user access control across storage and API tiers.', badge: 'OIDC Secured' }
      ]
    },
    {
      title: 'Acoustic Detection & Haptic Alert Wearable',
      status: 'Embedded IoT & Signal Processing System · ESP32',
      summary: 'Low-latency wearable hardware system engineered to capture environmental audio, isolate critical alert frequencies (doorbells, alarms), and deliver immediate tactile feedback.',
      tags: ['ESP32', 'Embedded C/C++', 'Signal Processing', 'Microphone Sensor', 'Proteus', 'IoT'],
      links: [
        { label: 'GitHub Repository ↗', href: 'https://github.com/aafaqsaadat/esp32-sound-detector-for-deaf' },
        { label: 'Architecture Report (PDF) ↗', href: 'https://github.com/aafaqsaadat/esp32-sound-detector-for-deaf/blob/main/ESP32%20PROJECT.pdf' }
      ],
      layers: [
        { name: '01 // Haptic Actuator Output', tech: 'Vibration Motor · Mobile Ext.', desc: 'Calibrated tactile wrist notification module with extensible smartphone visual alert pairing.', badge: 'Tactile Feedback' },
        { name: '02 // Embedded DSP Engine', tech: 'ESP32 · Embedded C/C++', desc: 'Real-time frequency-based signal processing filtering doorbells and emergency alarms from ambient noise.', badge: 'Frequency Filtering' },
        { name: '03 // Acoustic Sensor Array', tech: 'Microphone Transducer', desc: 'Continuous environmental sound sampling tuned for high-sensitivity domestic and safety cues.', badge: 'Real-Time Capture' },
        { name: '04 // Hardware Simulation', tech: 'Proteus EDA', desc: 'Full schematic verification, power-draw optimization, and timing validation prior to prototyping.', badge: 'Circuit Verified' }
      ]
    }
  ];

  const grid = document.getElementById('projects-grid');
  if (grid) {
    grid.innerHTML = PROJECTS.map((proj, pIdx) => {
      const total = proj.layers.length;
      const platesHtml = proj.layers.map((layer, idx) => {
        const depthOrder = total - 1 - idx;
        return '<div class="layer-plate" style="--z-collapsed:' + (depthOrder * 2) + 'px; --z-exploded:' + (depthOrder * 54) + 'px; --op-collapsed:' + (idx === 0 ? 1 : 0.35) + ';">' +
          '<div class="layer-head"><span class="layer-name">' + layer.name + '</span><span class="layer-tech">' + layer.tech + '</span></div>' +
          '<p class="layer-desc">' + layer.desc + '</p><span class="mobile-badge">' + layer.badge + '</span>' +
          '<div class="layer-callout" aria-hidden="true"><span class="callout-line"></span><span class="callout-tag">' + layer.badge + '</span></div>' +
        '</div>';
      }).join('');
      const tagsHtml = proj.tags.map(t => '<li>' + t + '</li>').join('');
      const linksHtml = proj.links.map(l => '<a href="' + l.href + '" target="_blank" rel="noopener noreferrer">' + l.label + '</a>').join('');
      return '<article class="project-card" data-project="' + pIdx + '">' +
        '<div class="project-top">' +
          '<div><span class="project-status">' + proj.status + '</span><h3 class="project-title">' + proj.title + '</h3></div>' +
          '<button type="button" class="explode-btn" aria-pressed="false">Explode Layers</button>' +
        '</div>' +
        '<div class="stage-viewport"><div class="stack-3d">' + platesHtml + '</div></div>' +
        '<p class="project-summary">' + proj.summary + '</p>' +
        '<div class="project-foot"><ul class="tag-list">' + tagsHtml + '</ul>' + (linksHtml ? '<div class="project-links">' + linksHtml + '</div>' : '') + '</div>' +
      '</article>';
    }).join('');

    grid.querySelectorAll('.explode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.project-card');
        const active = card.classList.toggle('is-exploded');
        btn.setAttribute('aria-pressed', String(active));
        btn.textContent = active ? 'Collapse Stack' : 'Explode Layers';
      });
    });

    grid.querySelectorAll('.project-card').forEach((card) => {
      const stack = card.querySelector('.stack-3d');
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        stack.style.transform = 'rotateX(' + (48 - ny * 14) + 'deg) rotateZ(' + (-26 + nx * 16) + 'deg) scale(0.86)';
      });
      card.addEventListener('pointerleave', () => {
        stack.style.transform = '';
      });
    });
  }

  /* 4. THEME & CLIPBOARD */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const introThemeBtn = document.getElementById('intro-theme-toggle');
  try { const saved = localStorage.getItem('theme'); if (saved) root.setAttribute('data-theme', saved); } catch (e) {}
  [themeBtn, introThemeBtn].filter(Boolean).forEach(btn => {
    btn.addEventListener('click', () => {
      const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const current = root.getAttribute('data-theme') || (sysDark ? 'dark' : 'light');
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  });

  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('aafaqsaadat@gmail.com').then(() => {
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = 'Copy Email'; }, 2000);
        });
      }
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* 5. DYNAMIC SERVICE INQUIRY LINKS (WHATSAPP + EMAIL) */
  const serviceSelect = document.getElementById('service-select');
  const waCta = document.getElementById('whatsapp-cta');
  const emailCta = document.getElementById('email-cta');
  function updateInquiryLinks() {
    if (!serviceSelect) return;
    const svc = serviceSelect.value;
    const msg = encodeURIComponent(`Hi Aafaq, I visited your portfolio and would like to discuss: ${svc}.`);
    const subj = encodeURIComponent(`Project Inquiry: ${svc}`);
    if (waCta) waCta.href = `https://wa.me/919541432788?text=${msg}`;
    if (emailCta) emailCta.href = `mailto:aafaqsaadat@gmail.com?subject=${subj}&body=${msg}`;
  }
  if (serviceSelect) {
    serviceSelect.addEventListener('change', updateInquiryLinks);
    updateInquiryLinks();
  }
})();


// Project Image Lightbox
(function(){
  const box = document.getElementById('img-lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-cap');
  const closeBtn = document.getElementById('lightbox-close');
  if (!box || !img) return;
  document.querySelectorAll('.case-media, .zoom-trigger').forEach(fig => {
    if (fig.classList.contains('zoom-trigger')) fig.addEventListener('click', e => e.preventDefault());
    fig.addEventListener('click', () => {
      img.src = fig.dataset.zoom || fig.querySelector('img').src;
      img.alt = fig.dataset.caption || '';
      cap.textContent = fig.dataset.caption || '';
      box.removeAttribute('hidden');
    });
  });
  const close = () => { box.setAttribute('hidden', ''); img.src = ''; };
  closeBtn.addEventListener('click', close);
  box.querySelector('.lightbox-backdrop').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hasAttribute('hidden')) close(); });
})();
