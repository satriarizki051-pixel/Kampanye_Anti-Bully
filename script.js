document.addEventListener('DOMContentLoaded', () => {
  // ==== Scroll progress bar ====
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = scrolled + '%';
  });

  // ==== Fade-in on scroll ====
  const sections = document.querySelectorAll('.content, .stats, .hero-inner, .card-grid');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(s => {
    s.classList.add('fade-in');
    observer.observe(s);
  });

  // ==== Ripple effect on buttons ====
  document.querySelectorAll('.btn, .social-btn').forEach(btn => {
    btn.style.position = btn.style.position || 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const r = document.createElement('span');
      r.style.cssText = `
        position:absolute; border-radius:50%; pointer-events:none;
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY - rect.top - size/2}px;
        background:rgba(255,255,255,0.4);
        transform:scale(0);
        transition:transform 0.6s ease, opacity 0.6s ease;
      `;
      this.appendChild(r);
      requestAnimationFrame(() => {
        r.style.transform = 'scale(2.5)';
        r.style.opacity = '0';
      });
      setTimeout(() => r.remove(), 650);
    });
  });

  // ==== Log klik sosmed (opsional) ====
  document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      console.log(`Membuka: ${btn.textContent.trim()}`);
    });
  });
});