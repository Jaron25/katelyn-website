/* ======================================================
   "Will You Be My Girlfriend?" - Interactive Script
   ====================================================== */

/* ======================================================
   "Will You Be My Girlfriend?" - Interactive Script
   ====================================================== */

(function () {
  'use strict';

  // ---- Elements ----
  const introScreen    = document.getElementById('introScreen');
  const messageScreen  = document.getElementById('messageScreen');
  const questionScreen = document.getElementById('questionScreen');
  const celebrateScreen= document.getElementById('celebrateScreen');
  const openBtn        = document.getElementById('openBtn');
  const envelope       = document.getElementById('envelope');
  const goToQuestion   = document.getElementById('goToQuestion');
  const yesBtn         = document.getElementById('yesBtn');
  const noBtn          = document.getElementById('noBtn');
  const heartsBg       = document.getElementById('heartsBg');
  const slidesContainer= document.getElementById('slidesContainer');
  const progressDots   = document.getElementById('progressDots');

  const slides = document.querySelectorAll('.slide');
  let currentSlide = 0;

  // ---- Floating hearts background ----
  function spawnFloatingHearts() {
    const hearts = ['❤️','💕','💖','💗','💓','🩷','♥️'];
    setInterval(() => {
      const heart = document.createElement('span');
      heart.className = 'floating-heart';
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = Math.random() * 100 + '%';
      heart.style.fontSize = (14 + Math.random() * 18) + 'px';
      heart.style.animationDuration = (6 + Math.random() * 8) + 's';
      heart.style.animationDelay = '0s';
      heartsBg.appendChild(heart);
      setTimeout(() => heart.remove(), 14000);
    }, 600);
  }
  spawnFloatingHearts();

  // ---- Sparkle trail on touch/move ----
  const sparkles = ['✨','⭐','💫','🌟','✦'];
  let lastSparkle = 0;
  function createSparkle(x, y) {
    const now = Date.now();
    if (now - lastSparkle < 80) return;
    lastSparkle = now;
    const el = document.createElement('span');
    el.className = 'sparkle';
    el.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }
  document.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    createSparkle(t.clientX, t.clientY);
  }, { passive: true });
  document.addEventListener('mousemove', (e) => {
    createSparkle(e.clientX, e.clientY);
  });

  // ---- Screen transitions ----
  function switchScreen(from, to) {
    from.classList.remove('active');
    setTimeout(() => to.classList.add('active'), 100);
  }

  // ---- INTRO: Open envelope ----
  openBtn.addEventListener('click', () => {
    envelope.classList.add('open');
    setTimeout(() => {
      switchScreen(introScreen, messageScreen);
      initSlides();
    }, 900);
  });

  // ---- SLIDES ----
  function initSlides() {
    // Create dots
    slides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      progressDots.appendChild(dot);
    });
    slides[0].classList.add('active');
    setupSwipe();
  }

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    const prev = slides[currentSlide];
    const next = slides[index];

    prev.classList.remove('active');
    prev.classList.add('exit-left');
    setTimeout(() => prev.classList.remove('exit-left'), 600);

    next.classList.add('active');

    // Update dots
    const dots = progressDots.querySelectorAll('.dot');
    dots.forEach((d, i) => d.classList.toggle('active', i === index));

    currentSlide = index;
  }

  // ---- Swipe handling ----
  function setupSwipe() {
    let startX = 0;
    let startY = 0;
    let isDragging = false;

    slidesContainer.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isDragging = true;
    }, { passive: true });

    slidesContainer.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const dx = endX - startX;
      const dy = endY - startY;

      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
        if (dx < 0) {
          // Swipe left -> next
          goToSlide(currentSlide + 1);
        } else {
          // Swipe right -> prev
          goToSlide(currentSlide - 1);
        }
      }
    }, { passive: true });

    // Mouse fallback for desktop
    slidesContainer.addEventListener('mousedown', (e) => {
      startX = e.clientX;
      isDragging = true;
    });
    slidesContainer.addEventListener('mouseup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 50) {
        if (dx < 0) goToSlide(currentSlide + 1);
        else goToSlide(currentSlide - 1);
      }
    });
  }

  // ---- Go to question button ----
  goToQuestion.addEventListener('click', () => {
    switchScreen(messageScreen, questionScreen);
  });

  // ---- YES button ----
  yesBtn.addEventListener('click', () => {
    switchScreen(questionScreen, celebrateScreen);
    launchConfetti();
    spawnHeartRain();
  });

  // ---- NO button (runs away) ----
  let noClickCount = 0;
  const noMessages = [
    "Are you sure? 🥺",
    "Think again... 💔",
    "Please? 🥹",
    "I'll be so good to you! 😢",
    "You can't say no! 💕"
  ];

  noBtn.addEventListener('click', (e) => {
    noClickCount++;

    // Make the button smaller and move randomly
    const btn = e.target;
    const parent = btn.parentElement;
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 60;

    btn.textContent = noMessages[Math.min(noClickCount - 1, noMessages.length - 1)];
    btn.style.fontSize = Math.max(0.4, 0.75 - noClickCount * 0.06) + 'rem';
    btn.style.position = 'fixed';
    btn.style.left = Math.random() * maxX + 'px';
    btn.style.top = Math.random() * maxY + 'px';
    btn.style.zIndex = '100';
    btn.style.transition = 'all 0.3s ease';

    // Make yes button bigger each time
    const currentSize = parseFloat(getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize + 2) + 'px';
    yesBtn.style.padding = `${16 + noClickCount * 3}px ${50 + noClickCount * 8}px`;

    // After 5 clicks, hide the no button
    if (noClickCount >= 5) {
      btn.style.opacity = '0';
      setTimeout(() => btn.style.display = 'none', 300);
    }
  });

  // ---- CONFETTI ----
  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#ff4172','#ff6b8a','#ffb6c8','#ff9cbb','#fff','#ffd700','#ff69b4','#ff1493'];

    for (let i = 0; i < 150; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: 6 + Math.random() * 8,
        h: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 4,
        vy: 2 + Math.random() * 4,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        opacity: 1
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      pieces.forEach(p => {
        if (p.opacity <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.vy += 0.05;

        if (p.y > canvas.height) {
          p.opacity -= 0.02;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (alive) requestAnimationFrame(animate);
    }
    animate();

    // Second wave
    setTimeout(() => {
      for (let i = 0; i < 100; i++) {
        pieces.push({
          x: Math.random() * canvas.width,
          y: -20,
          w: 6 + Math.random() * 8,
          h: 4 + Math.random() * 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: (Math.random() - 0.5) * 6,
          vy: 3 + Math.random() * 5,
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 10,
          opacity: 1
        });
      }
      animate();
    }, 1500);
  }

  // ---- Heart rain on celebration ----
  function spawnHeartRain() {
    const container = document.getElementById('heartRain');
    const hearts = ['❤️','💖','💕','💗','💓','🩷','💘','💝'];

    function drop() {
      const h = document.createElement('span');
      h.className = 'rain-heart';
      h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      h.style.left = Math.random() * 100 + '%';
      h.style.fontSize = (16 + Math.random() * 24) + 'px';
      h.style.animationDuration = (3 + Math.random() * 4) + 's';
      container.appendChild(h);
      setTimeout(() => h.remove(), 7000);
    }

    setInterval(drop, 200);
    // Initial burst
    for (let i = 0; i < 20; i++) setTimeout(drop, i * 50);
  }

})();
