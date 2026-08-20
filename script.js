/* =========================================================
   KAMU BISA EDIT BAGIAN INI TANPA PERLU NGERTI KODE LAINNYA
   ========================================================= */
const WISHES = [
  "Setiap tugas yang kamu selesaikan adalah bukti kamu makin dekat sama gelar impianmu 🎓",
  "Nggak apa-apa capek, asal jangan berhenti. Kamu udah luar biasa sejauh ini.",
  "Semoga setiap begadangmu dibayar dengan hasil yang sepadan.",
  "Kamu boleh pelan, yang penting jangan berhenti melangkah.",
  "Skripsi/tugas boleh berat, tapi semangatmu jauh lebih berat buat dijatuhkan.",
  "Aku percaya sama kamu, bahkan di hari kamu ragu sama diri sendiri."
];
/* ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Floating hearts background ---------- */
  const floaters = document.getElementById('floaters');
  const symbols = ['♥','✦','✧'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left = Math.random()*100 + 'vw';
    el.style.fontSize = (12 + Math.random()*16) + 'px';
    el.style.animationDuration = (10 + Math.random()*14) + 's';
    el.style.animationDelay = (Math.random()*10) + 's';
    floaters.appendChild(el);
  }

  /* ---------- Section navigation ---------- */
  const scroller = document.getElementById('scroller');
  const panels = Array.from(document.querySelectorAll('.panel'));
  const dots = Array.from(document.querySelectorAll('.dot'));

  function goTo(index) {
    panels[index].scrollIntoView({ behavior: 'smooth' });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => goTo(parseInt(dot.dataset.target)));
  });

  document.querySelectorAll('[data-next]').forEach(btn => {
    btn.addEventListener('click', () => goTo(parseInt(btn.dataset.next)));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = panels.indexOf(entry.target);
        dots.forEach(d => d.classList.remove('active'));
        if (dots[idx]) dots[idx].classList.add('active');
      }
    });
  }, { threshold: 0.5 });
  panels.forEach(p => observer.observe(p));

  /* ---------- Sync editable name across all slots ---------- */
  const nameSlots = document.querySelectorAll('[data-editable^="nama-penerima"]');
  nameSlots.forEach(slot => {
    slot.setAttribute('contenteditable', 'true');
    slot.addEventListener('input', () => {
      const value = slot.textContent;
      nameSlots.forEach(other => {
        if (other !== slot) other.textContent = value;
      });
    });
  });

  /* ---------- SECTION 0: Envelope ---------- */
  const envelope = document.getElementById('envelope');
  const envelopeHint = document.getElementById('envelope-hint');
  let envelopeOpened = false;
  envelope.addEventListener('click', () => {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelope.classList.add('open');
    envelopeHint.textContent = 'Yuk lanjut baca ✨';
    setTimeout(() => goTo(1), 900);
  });

  /* ---------- SECTION 1: Book ---------- */
  const book = document.getElementById('book');
  let bookOpened = false;
  book.addEventListener('click', () => {
    if (bookOpened) return;
    bookOpened = true;
    book.classList.add('open');
  });

  /* ---------- SECTION 2: Cake slider ---------- */
  const track = document.getElementById('sliderTrack');
  const fill = document.getElementById('sliderFill');
  const label = document.getElementById('sliderLabel');
  const knife = document.getElementById('knife');
  const cake = document.getElementById('cake');
  const toWishesBtn = document.getElementById('toWishes');
  let dragging = false;
  let cakeDone = false;

  function setSliderProgress(clientX) {
    const rect = track.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(0, Math.min(100, pct));
    fill.style.width = pct + '%';
    knife.style.left = pct + '%';
    if (pct > 92 && !cakeDone) {
      cakeDone = true;
      cake.classList.add('cut');
      label.textContent = 'Yeay, satu langkah lagi dirayakan! 🎉';
      document.querySelectorAll('.flame').forEach(f => f.style.opacity = '0');
      burstConfetti();
      toWishesBtn.classList.remove('hidden');
    }
  }

  track.addEventListener('pointerdown', (e) => {
    dragging = true;
    setSliderProgress(e.clientX);
  });
  window.addEventListener('pointermove', (e) => {
    if (dragging) setSliderProgress(e.clientX);
  });
  window.addEventListener('pointerup', () => dragging = false);

  /* ---------- SECTION 3: Bubbles ---------- */
  const bubbleField = document.getElementById('bubbleField');
  const wishCard = document.getElementById('wishCard');
  const wishText = document.getElementById('wishText');
  const toGiftBtn = document.getElementById('toGift');
  let poppedCount = 0;

  function layoutBubbles() {
    bubbleField.innerHTML = '';
    const w = bubbleField.clientWidth;
    const h = bubbleField.clientHeight;
    WISHES.forEach((wish, i) => {
      const b = document.createElement('div');
      b.className = 'bubble';
      b.textContent = '💭';
      const x = 40 + Math.random() * (w - 120);
      const y = 30 + Math.random() * (h - 110);
      b.style.left = x + 'px';
      b.style.top = y + 'px';
      b.style.animationDelay = (Math.random()*2) + 's';
      b.addEventListener('click', () => popBubble(b, wish));
      bubbleField.appendChild(b);
    });
  }

  function popBubble(bubbleEl, wish) {
    if (bubbleEl.classList.contains('popped')) return;
    bubbleEl.classList.add('popped');
    wishText.textContent = wish;
    wishCard.classList.remove('hidden');
    poppedCount++;
    if (poppedCount >= WISHES.length) {
      toGiftBtn.classList.remove('hidden');
    }
  }

  layoutBubbles();
  window.addEventListener('resize', () => {
    if (poppedCount === 0) layoutBubbles();
  });

  /* ---------- SECTION 4: Gift box ---------- */
  const gift = document.getElementById('gift');
  const finalMessage = document.getElementById('finalMessage');
  let giftOpened = false;
  gift.addEventListener('click', () => {
    if (giftOpened) return;
    giftOpened = true;
    gift.classList.add('open');
    setTimeout(() => {
      finalMessage.classList.remove('hidden');
      burstConfetti();
    }, 400);
  });

  /* ---------- Confetti ---------- */
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const colors = ['#E8577A', '#F0A93E', '#FFB3C6', '#C93F60', '#FFFFFF'];
  let particles = [];

  function burstConfetti() {
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * -10 - 4,
        size: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        life: 100
      });
    }
    if (!animating) {
      animating = true;
      requestAnimationFrame(animateConfetti);
    }
  }

  let animating = false;
  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rotation += p.rotSpeed;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(p.life / 100, 0);
      ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size * 0.6);
      ctx.restore();
    });
    particles = particles.filter(p => p.life > 0 && p.y < canvas.height + 50);
    if (particles.length > 0) {
      requestAnimationFrame(animateConfetti);
    } else {
      animating = false;
    }
  }

});