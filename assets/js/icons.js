// Selected Lucide icon paths, ISC license. Copyright Lucide Contributors.
const paths={
  layers:'<path d="m12 3 10 5-10 5L2 8Z"/><path d="m2 12 10 5 10-5M2 16l10 5 10-5"/>',
  network:'<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
  'briefcase-business':'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 12a20 20 0 0 0 20 0M12 12v2"/>',
  'code-xml':'<path d="m18 6 6 6-6 6M6 6l-6 6 6 6m8-16-4 20"/>',
  server:'<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
  sparkles:'<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6ZM5 3v4M3 5h4M19 17v4m-2-2h4"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="9" cy="7" r="4"/>',
  'chart-no-axes-combined':'<path d="M3 3v18h18M7 14l4-4 4 2 6-7M7 21v-3m4 3v-5m4 5v-4m4 4v-7"/>'
};
export function createIcons(){document.querySelectorAll('[data-lucide]').forEach(el=>{const name=el.dataset.lucide;if(!paths[name])return;el.outerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;});}
