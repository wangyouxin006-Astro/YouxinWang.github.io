
(function(){
  const root = document.documentElement;
  const key = 'yw-theme';
  const btn = document.getElementById('theme');
  const saved = localStorage.getItem(key);
  if(saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  function syncButton(){
    if(!btn) return;
    const isLight = root.dataset.theme === 'light';
    btn.textContent = isLight ? 'Dark mode' : 'Light mode';
    btn.setAttribute('aria-pressed', String(isLight));
  }
  syncButton();
  if(btn){
    btn.addEventListener('click', function(){
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem(key, root.dataset.theme);
      syncButton();
    });
  }

  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const searchInput = document.getElementById('search');
  const papers = Array.from(document.querySelectorAll('.paper'));
  const count = document.getElementById('count');
  let filter = 'all';

  function updatePapers(){
    if(!papers.length) return;
    const q = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;
    papers.forEach(p => {
      const text = p.textContent.toLowerCase();
      const kind = p.dataset.kind || 'all';
      const matchesFilter = filter === 'all' || filter === kind;
      const matchesSearch = !q || text.includes(q);
      const show = matchesFilter && matchesSearch;
      p.style.display = show ? '' : 'none';
      if(show) visible += 1;
    });
    if(count) count.textContent = `${visible} publication${visible === 1 ? '' : 's'}`;
  }

  filterButtons.forEach(btn => btn.addEventListener('click', () => {
    filter = btn.dataset.filter || 'all';
    filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    updatePapers();
  }));
  searchInput?.addEventListener('input', updatePapers);
  updatePapers();
})();
