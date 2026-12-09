const stored = (key) => {try{return localStorage.getItem(key)}catch{return null}};
export const save = (key,value) => {try{localStorage.setItem(key,value)}catch{ /* storage is optional */ }};
export function setTheme(theme){document.documentElement.dataset.theme=theme;document.documentElement.classList.toggle('dark',theme==='dark');save('theme',theme);document.querySelectorAll('[data-theme-toggle]').forEach(b=>{b.setAttribute('aria-pressed',String(theme==='dark'));b.textContent=theme==='dark'?'☀':'◐'});}
setTheme(stored('theme') || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
export {stored};
