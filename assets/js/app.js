document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const menuBtn = document.getElementById('menuBtn');

  function openMenu(){ sidebar.classList.add('open'); overlay.classList.add('show'); }
  function closeMenu(){ sidebar.classList.remove('open'); overlay.classList.remove('show'); }
  menuBtn && menuBtn.addEventListener('click', () => {
    sidebar.classList.contains('open') ? closeMenu() : openMenu();
  });
  overlay && overlay.addEventListener('click', closeMenu);
  document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', closeMenu));

  // Active link highlighting via IntersectionObserver
  const links = Array.from(document.querySelectorAll('.nav-link[data-target]'));
  const sections = links
    .map(l => document.getElementById(l.dataset.target))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach(l => l.classList.toggle('active', l.dataset.target === id));
  };

  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
    sections.forEach(s => io.observe(s));
  }

  // Sidebar search filter
  const search = document.getElementById('navSearch');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      document.querySelectorAll('.nav-group').forEach(group => {
        let anyVisible = false;
        group.querySelectorAll('.nav-link').forEach(link => {
          const match = link.textContent.toLowerCase().includes(q);
          link.style.display = match ? '' : 'none';
          if (match) anyVisible = true;
        });
        group.style.display = anyVisible ? '' : 'none';
      });
    });
  }

  // Copy to clipboard
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      navigator.clipboard && navigator.clipboard.writeText(text).then(() => {
        const original = btn.textContent;
        btn.textContent = 'Đã chép!';
        setTimeout(() => { btn.textContent = original; }, 1400);
      });
    });
  });

  // Progress bar
  const bar = document.getElementById('progressBar');
  function updateProgress(){
    if (!bar) return;
    const h = document.documentElement;
    const scrolled = h.scrollTop || document.body.scrollTop;
    const height = h.scrollHeight - h.clientHeight;
    const pct = height > 0 ? (scrolled / height) * 100 : 0;
    bar.style.width = pct + '%';
  }
  document.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Back to top
  const topBtn = document.getElementById('topBtn');
  function toggleTopBtn(){
    if (!topBtn) return;
    topBtn.classList.toggle('show', (window.scrollY || document.documentElement.scrollTop) > 480);
  }
  document.addEventListener('scroll', toggleTopBtn, { passive: true });
  topBtn && topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  toggleTopBtn();
});
