/* 도면 디자인: 미리보기가 그려질 때마다 인적사항을 머리글 표제란으로 옮긴다. */
(function () {
  let busy = false;

  function decorate() {
    const paper = document.getElementById('paper');
    if (!paper || !paper.querySelector('.doc-name') || paper.querySelector('.cv-top')) return;
    busy = true;
    try {
      const secs = [...paper.querySelectorAll('.sec')];
      secs.forEach(s => { s.dataset.sec = s.querySelector('.sec-h-l').textContent.trim(); });

      const info = secs.find(s => s.dataset.sec === '인적사항');
      const contact = document.createElement('div');
      contact.className = 'cv-contact';
      if (info) {
        info.querySelectorAll('.prow').forEach(r => {
          const l = r.querySelector('.p-label');
          const t = r.querySelector('.p-text');
          if (!l || !t || l.textContent.trim() === '성명') return;
          const cell = document.createElement('div');
          cell.className = 'cv-c';
          const k = document.createElement('b');
          k.textContent = l.textContent.trim();
          const v = document.createElement('span');
          v.textContent = t.textContent.trim();
          cell.append(k, v);
          contact.appendChild(cell);
        });
        info.classList.add('cv-folded');
      }

      const top = document.createElement('div');
      top.className = 'cv-top';
      const name = paper.querySelector('.doc-name');
      paper.insertBefore(top, paper.querySelector('.doc-title'));
      top.append(name, contact);

      paper.querySelectorAll('.sec-ent').forEach(e => {
        const r = e.querySelector('.ent-r .prow');
        if (r) r.classList.add('first');
      });
    } finally {
      busy = false;
    }
  }

  const mo = new MutationObserver(() => { if (!busy) decorate(); });
  function start() {
    const p = document.getElementById('paper');
    if (!p) return setTimeout(start, 50);
    mo.observe(p, { childList: true });
    decorate();
  }
  start();
})();
