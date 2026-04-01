// ─── Tab Navigation ───────────────────────────────────────────────────────────

function activateTab(tabName) {
  // Hide all tab content
  document.querySelectorAll('.tab-content').forEach(section => {
    section.classList.remove('active');
  });

  // Deactivate all nav tabs
  document.querySelectorAll('.nav-tab, .mobile-tab').forEach(btn => {
    btn.classList.remove('active');
  });

  // Activate the target tab
  const targetSection = document.getElementById('tab-' + tabName);
  if (targetSection) targetSection.classList.add('active');

  // Activate matching nav buttons
  document.querySelectorAll(`[data-tab="${tabName}"]`).forEach(btn => {
    btn.classList.add('active');
  });

  // Close mobile menu
  document.getElementById('mobileMenu').classList.remove('open');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Nav tab clicks
document.querySelectorAll('.nav-tab, .nav-logo, .mobile-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.getAttribute('data-tab');
    if (tab) activateTab(tab);
  });
});

// Clickable metric/highlight cards that navigate to a tab
document.querySelectorAll('[data-navigate]').forEach(el => {
  el.addEventListener('click', () => {
    const tab = el.getAttribute('data-navigate');
    if (tab) activateTab(tab);
  });
});

// ─── Mobile Menu Toggle ────────────────────────────────────────────────────────

document.getElementById('mobileToggle').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

// ─── Expandable Sections ──────────────────────────────────────────────────────

document.querySelectorAll('.expandable-trigger').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const content = document.getElementById(targetId);
    if (!content) return;

    const isOpen = content.classList.contains('expanded');
    content.classList.toggle('expanded', !isOpen);
    btn.textContent = isOpen
      ? 'View Events & Reports ↓'
      : 'Hide Events & Reports ↑';
  });
});

// ─── Pinterest counter (live-ish animation) ───────────────────────────────────

const pinterestEl = document.getElementById('pinterest-current');
if (pinterestEl) {
  let count = 380;
  const target = 400;
  const interval = setInterval(() => {
    if (count >= target) {
      clearInterval(interval);
      pinterestEl.innerHTML = `${target}K<span class="metric-denom">+</span>`;
      return;
    }
    count += 2;
    pinterestEl.innerHTML = `${count}K<span class="metric-denom">+</span>`;
  }, 40);
}
