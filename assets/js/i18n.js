import {stored,save} from './theme.js';
export let language=stored('language')==='id'?'id':'en';
export let messages={};
export const local=value=>typeof value==='object'&&value!==null?(value[language]??value.en??''):value;
export const t=key=>messages[key]??key;
export async function setLanguage(lang){language=lang;messages=await fetch(`data/translations/${lang}.json`).then(r=>{if(!r.ok)throw Error('Translation unavailable');return r.json()});document.documentElement.lang=lang;save('language',lang);document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));document.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===lang)));}
