import { readFileSync } from 'node:fs';
import { icon } from './icons.mjs';

const images = JSON.parse(readFileSync(new URL('../data/images.json', import.meta.url)));

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Responsive <img> from the manifest. `b` is the relative base path ('' or '../'). */
export const hasImg = (name) => name in images;
export const imgSrcset = (name, b = '') => images[name].variants.map((v) => `${b}assets/img/${v.file} ${v.w}w`).join(', ');

export function img(name, { b = '', sizes = '100vw', cls = '', eager = false, alt, attrs = '' } = {}) {
  const m = images[name];
  if (!m) throw new Error(`Unknown image: ${name}`);
  const srcset = m.variants.map((v) => `${b}assets/img/${v.file} ${v.w}w`).join(', ');
  const largest = m.variants[m.variants.length - 1];
  return `<img src="${b}assets/img/${largest.file}" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt ?? m.alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" ${attrs}>`;
}

export const imgUrl = (name, b = '', small = false) => {
  const m = images[name];
  const v = small ? m.variants[0] : m.variants[m.variants.length - 1];
  return `${b}assets/img/${v.file}`;
};

export const stars = (n = 5, cls = '') =>
  `<span class="stars ${cls}" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5]
    .map((i) => `<svg class="ico${i <= n ? '' : ' off'}" aria-hidden="true"><use href="#i-star"/></svg>`)
    .join('')}</span>`;

export const btn = (label, href, { cls = 'btn-red', ico = 'arrow', attrs = '' } = {}) =>
  `<a class="btn ${cls}" href="${href}" ${attrs}><span>${label}</span>${ico ? icon(ico) : ''}</a>`;

export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};

export const initials = (name) => name.replace(/&.*$/, '').split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();

export const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
