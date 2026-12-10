(function(){
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('platon-theme') || 'light';
  const savedSize = parseInt(localStorage.getItem('platon-size') || '18', 10);
  if (savedTheme !== 'light') root.setAttribute('data-theme', savedTheme);
  root.style.setProperty('--font-size', savedSize + 'px');

  window.cycleTheme = function() {
    const order = ['light', 'sepia', 'dark'];
    const cur = root.getAttribute('data-theme') || 'light';
    const next = order[(order.indexOf(cur) + 1) % order.length];
    if (next === 'light') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', next);
    localStorage.setItem('platon-theme', next);
  };
  window.changeFont = function(delta) {
    let cur = parseInt(getComputedStyle(root).getPropertyValue('--font-size') || '18', 10);
    cur = Math.max(14, Math.min(26, cur + delta));
    root.style.setProperty('--font-size', cur + 'px');
    localStorage.setItem('platon-size', String(cur));
  };
  window.toggleSidebar = function() {
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.toggle('open');
  };
  window.addEventListener('scroll', function() {
    const bar = document.getElementById('progress-bar');
    if (!bar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
  });
})();
