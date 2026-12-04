const root = document.documentElement;
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');

// Mobile navigation
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Light / dark theme with a saved preference
function applyTheme(theme) {
  root.classList.toggle('light', theme === 'light');
  themeToggle.textContent = theme === 'light' ? '☾' : '☼';
  themeToggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
}
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('raju-portfolio-theme') || 'dark'; } catch (_) {}
applyTheme(savedTheme);
themeToggle.addEventListener('click', () => {
  const nextTheme = root.classList.contains('light') ? 'dark' : 'light';
  applyTheme(nextTheme);
  try { localStorage.setItem('raju-portfolio-theme', nextTheme); } catch (_) {}
});

// Current year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Highlight the section currently in view
const sections = document.querySelectorAll('main section[id]');
const navItems = navLinks.querySelectorAll('a');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navItems.forEach(item => item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
}

// Certificate and internship proof links (only shown when matching files exist)
const proofFiles = {
  inamigosLinks: [{ label: 'View internship certificate ↗', file: 'assets/inamigos-1.jpg' }],
  deloitteLinks: [{ label: 'View simulation certificate ↗', file: 'assets/deloitte-1.jpg' }]
};
Object.entries(proofFiles).forEach(([containerId, files]) => {
  const container = document.getElementById(containerId);
  if (!container) return;
  files.forEach(item => {
    const link = document.createElement('a');
    link.href = item.file;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = item.label;
    link.addEventListener('error', () => link.remove());
    container.appendChild(link);
  });
});
