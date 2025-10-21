/* Global interactivity: counters, reveal on scroll, newsletter modal */
(function () {
  // Reveal on scroll
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    revealEls.forEach(el => io.observe(el));
  }

  // Count-up stats
  const counters = Array.from(document.querySelectorAll('[data-count]'));
  if (counters.length) {
    const startCount = (el) => {
      const target = parseInt(el.getAttribute('data-count') || '0', 10);
      const duration = 1200; // ms
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const value = Math.floor(target * (0.1 + 0.9 * p*p));
        el.textContent = value.toLocaleString();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io2 = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          startCount(e.target);
          io2.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => io2.observe(el));
  }

  // Newsletter modal
  const makeModal = () => {
    if (localStorage.getItem('careertech_newsletter')) return; // already subscribed
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="newsletterTitle">
        <div class="modal-header">
          <strong id="newsletterTitle">Join our newsletter</strong>
          <button class="close-btn" aria-label="Close" id="nlClose">✕</button>
        </div>
        <div class="modal-body">
          <p>Get internships, job alerts, and event updates directly in your inbox.</p>
          <div class="form-row">
            <div class="form-group">
              <label for="nlName">Name</label>
              <input class="input" id="nlName" placeholder="Your name"/>
            </div>
            <div class="form-group">
              <label for="nlEmail">Email</label>
              <input class="input" id="nlEmail" type="email" placeholder="you@example.com"/>
            </div>
          </div>
          <div class="mt-3" style="display:flex; gap: 8px; align-items:center;">
            <button class="btn btn-primary" id="nlJoin">Subscribe</button>
            <button class="btn btn-ghost" id="nlLater">Maybe later</button>
          </div>
          <small id="nlMsg" class="mt-2 text-muted" style="display:block"></small>
        </div>
      </div>`;
    document.body.appendChild(backdrop);

    const open = () => backdrop.classList.add('open');
    const close = () => backdrop.classList.remove('open');

    setTimeout(open, 2200);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
    document.getElementById('nlClose')?.addEventListener('click', close);
    document.getElementById('nlLater')?.addEventListener('click', close);
    document.getElementById('nlJoin')?.addEventListener('click', () => {
      const name = (document.getElementById('nlName') as HTMLInputElement).value.trim();
      const email = (document.getElementById('nlEmail') as HTMLInputElement).value.trim();
      const msg = document.getElementById('nlMsg');
      if (!email) { msg && (msg.textContent = 'Please enter your email.'); return; }
      try {
        localStorage.setItem('careertech_newsletter', email);
        msg && (msg.textContent = 'Thanks for subscribing!');
        setTimeout(close, 800);
      } catch (e) {
        msg && (msg.textContent = 'Saved locally. Thank you!');
      }
    });
  };

  try { makeModal(); } catch (e) { /* ignore */ }
})();
