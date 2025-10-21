/* Injects shared header and footer across pages, and adds JSON-LD */
(function () {
  const container = document.createElement('div');
  const current = window.location.pathname.split('/').pop() || 'index.html';

  const links = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    { href: 'services.html', label: 'Services' },
    { href: 'community.html', label: 'Community' },
    { href: 'events.html', label: 'Events' },
    { href: 'blog.html', label: 'Blog' },
    { href: 'contact.html', label: 'Contact' },
  ];

  const navLinks = links.map(link => `<a href="${link.href}" class="${current === link.href ? 'active' : ''}">${link.label}</a>`).join('');

  const headerHtml = `
    <header class="site-header">
      <div class="container navbar">
        <a class="brand" href="index.html" aria-label="Career Tech Pvt Ltd home">
          <img class="logo" src="favicon.svg" alt="Career Tech logo"/>
          Career Tech Pvt Ltd
        </a>
        <nav class="nav-links" id="navLinks">
          ${navLinks}
        </nav>
        <div class="nav-cta">
          <a class="btn btn-outline" href="community.html#join">Join</a>
          <a class="btn btn-primary" href="#" aria-label="Login">Login</a>
          <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle navigation">☰</button>
        </div>
      </div>
    </header>`;

  const footerHtml = `
    <footer class="site-footer section">
      <div class="container footer-top">
        <div>
          <div class="brand" style="color:#fff;">
            <img class="logo" src="favicon.svg" alt="logo"/>
            Career Tech Pvt Ltd
          </div>
          <p class="mt-3" style="max-width:560px;">Empowering youth careers and startups with guidance, opportunities, skills, and mentorship.</p>
          <div class="social mt-3">
            <a href="#" aria-label="LinkedIn" title="LinkedIn">🔗</a>
            <a href="#" aria-label="X (Twitter)" title="Twitter">🐦</a>
            <a href="#" aria-label="Instagram" title="Instagram">📸</a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <div class="mt-2" style="display:flex; flex-direction:column; gap:8px;">
            <a href="about.html">About</a>
            <a href="services.html">Services</a>
            <a href="community.html">Community</a>
            <a href="events.html">Events</a>
          </div>
        </div>
        <div>
          <h4>Resources</h4>
          <div class="mt-2" style="display:flex; flex-direction:column; gap:8px;">
            <a href="blog.html">Blog</a>
            <a href="contact.html">Contact</a>
            <a href="sitemap.xml">Sitemap</a>
          </div>
        </div>
        <div>
          <h4>Newsletter</h4>
          <p class="mt-2">Get latest internships, jobs, and events.</p>
          <form id="footerNewsletter" class="mt-2" onsubmit="return false;">
            <div style="display:flex; gap:8px;">
              <input class="input" type="email" id="footerNewsletterEmail" placeholder="Enter your email" required aria-label="Email"/>
              <button class="btn btn-primary" id="footerNewsletterBtn">Subscribe</button>
            </div>
            <small id="footerNewsletterMsg" class="mt-1" style="display:block; opacity:.9;"></small>
          </form>
        </div>
      </div>
      <div class="container footer-bottom">
        <div>© <span id="year"></span> Career Tech Pvt Ltd. All rights reserved.</div>
        <div>Built for youth • Tech-first • CEH-driven security mindset</div>
      </div>
    </footer>`;

  container.innerHTML = headerHtml;
  document.body.prepend(container.firstElementChild);

  const footerWrap = document.createElement('div');
  footerWrap.innerHTML = footerHtml;
  document.body.appendChild(footerWrap.firstElementChild);

  // Mobile nav toggle
  const toggle = document.getElementById('mobileToggle');
  const nav = document.getElementById('navLinks');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Newsletter footer handler (simple localStorage flag)
  const footerBtn = document.getElementById('footerNewsletterBtn');
  const footerEmail = document.getElementById('footerNewsletterEmail');
  const footerMsg = document.getElementById('footerNewsletterMsg');
  if (footerBtn && footerEmail && footerMsg) {
    footerBtn.addEventListener('click', () => {
      const email = footerEmail.value.trim();
      if (!email) return;
      try {
        localStorage.setItem('careertech_newsletter', email);
        footerMsg.textContent = 'Thanks for subscribing!';
      } catch (e) {
        footerMsg.textContent = 'Saved locally. Thank you!';
      }
    });
  }

  // Inject Organization JSON-LD
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Career Tech Pvt Ltd',
    url: window.location.origin || 'https://example.com',
    logo: (new URL('favicon.svg', window.location.href)).toString(),
    sameAs: [
      '#', '#', '#'
    ],
    slogan: 'Your Career, Our Mission',
    foundingDate: '2025',
    memberOf: {
      '@type': 'Organization',
      name: 'Startup Community'
    },
    founders: [
      {
        '@type': 'Person',
        name: 'Ashish Ajay',
        jobTitle: 'CEO & Founder',
        knowsAbout: ['Cybersecurity', 'CEH', 'Career Guidance']
      },
      {
        '@type': 'Person',
        name: 'Shubham Ray',
        jobTitle: 'Co-Founder',
        knowsAbout: ['Community Building', 'Startups', 'Mentorship']
      }
    ]
  };
  const ldScript = document.createElement('script');
  ldScript.type = 'application/ld+json';
  ldScript.textContent = JSON.stringify(orgLd);
  document.head.appendChild(ldScript);
})();
