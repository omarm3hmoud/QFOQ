/* ═══════════════════════════════════════════════════════════════
   OFOQ COFFEE — Contact Links Page
   Interactive Enhancements
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Floating Particles ──
  createParticles();

  // ── Card Ripple Effect ──
  initRippleEffects();

  // ── Intersection Observer for scroll animations ──
  initScrollAnimations();

});

/* ─────────────────────────────────────
   Floating Particles
   ───────────────────────────────────── */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = window.innerWidth < 500 ? 15 : 25;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 6 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 12;
    const delay = Math.random() * 10;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}%`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    // Vary opacity
    particle.style.opacity = `${Math.random() * 0.4 + 0.05}`;

    container.appendChild(particle);
  }
}

/* ─────────────────────────────────────
   Ripple Effect on Cards
   ───────────────────────────────────── */
function initRippleEffects() {
  const cards = document.querySelectorAll('.link-card, .social-card');

  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      // Create ripple
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(200, 163, 122, 0.15);
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        transform: scale(0);
        pointer-events: none;
        z-index: 10;
      `;

      this.appendChild(ripple);

      // Animate
      ripple.animate([
        { transform: 'scale(0)', opacity: 1 },
        { transform: 'scale(1)', opacity: 0 }
      ], {
        duration: 600,
        easing: 'ease-out'
      }).onfinish = () => ripple.remove();
    });
  });
}

/* ─────────────────────────────────────
   Scroll-Based Animations
   ───────────────────────────────────── */
function initScrollAnimations() {
  // Parallax on header
  const header = document.querySelector('.brand-header');
  if (!header) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const opacity = Math.max(0, 1 - scrollY / 300);
        const translateY = scrollY * 0.3;

        header.style.transform = `translateY(${translateY}px)`;
        header.style.opacity = opacity;
        ticking = false;
      });
      ticking = true;
    }
  });
}
