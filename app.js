(() => {
'use strict';
const config = window.CLINIC;
const $ = s => document.querySelector(s);
document.querySelectorAll('[data-clinic-name]').forEach(el => el.textContent = config.name);
document.querySelectorAll('[data-address]').forEach(el => el.textContent = config.address);
document.querySelectorAll('[data-hours]').forEach(el => el.textContent = config.hours);
$('[data-phone]').textContent = config.phoneDisplay;
$('#call-link').href = `tel:${config.phone}`;
document.title = `${config.name} — забота начинается с улыбки`;
if (!config.demo) { document.querySelectorAll('.demo-note, .contact-meta, .footer-bottom p:first-child').forEach(el => { if (!el.classList.contains('contact-meta') || el.textContent.includes('Демонстрационный')) el.hidden = true; }); }
let selected = 'Все услуги', expanded = false;
const groups = ['Все услуги','Диагностика','Лечение','Профилактика','Восстановление','Эстетика'];
const grid = $('#services-grid');
for (const name of groups) {
 const button = document.createElement('button'); button.className = 'filter'; button.textContent = name; button.setAttribute('aria-pressed',String(name === selected));
 button.addEventListener('click', () => { selected = name; expanded = false; document.querySelectorAll('.filter').forEach(b => b.setAttribute('aria-pressed',String(b === button))); renderServices(); }); $('.filters').append(button);
}
function renderServices() {
 const matching = window.SERVICES.filter(s => selected === 'Все услуги' || s.group === selected);
 const visible = expanded ? matching : matching.slice(0,6); grid.replaceChildren();
 visible.forEach(s => {
  const article = document.createElement('article'); article.className = 'service';
  const index = String(window.SERVICES.indexOf(s) + 1).padStart(2,'0');
  const src = `images/services/${s.image}.png`;
  const image = s.image === 'установка_съемных_и_условно-съемных_протезов' ? `<picture><source media="(max-width: 580px)" srcset="images/services/${s.image}-original.png"><img src="${src}" alt="${s.title}" loading="lazy" width="300" height="180"></picture>` : `<img src="${src}" alt="${s.title}" loading="lazy" width="300" height="180">`;
  article.innerHTML = `<div class="service-image"><span class="service-index">${index} /</span>${image}</div><div class="service-content"><p class="service-group">${s.group}</p><h3>${s.title}</h3><p class="service-description">${s.description}</p><button class="service-book" data-book aria-label="Записаться: ${s.title}">Записаться <span aria-hidden="true">↗</span></button></div>`;
  grid.append(article);
 });
 $('#service-count').textContent = `Показано ${visible.length} из ${matching.length}`;
 $('#show-all').hidden = matching.length <= 6;
 $('#show-all').innerHTML = expanded ? 'Свернуть <span aria-hidden="true">↑</span>' : `Все услуги (${matching.length}) <span aria-hidden="true">↓</span>`;
 $('#show-all').setAttribute('aria-expanded',String(expanded));
}
$('#show-all').addEventListener('click', () => { expanded = !expanded; renderServices(); if (!expanded) $('#services').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}); });
renderServices();
const dialog = $('#booking'); let trigger;
function closeBooking() { dialog.close(); }
document.addEventListener('click', e => { const button = e.target.closest('[data-book]'); if (!button) return; trigger = button; $('.copy-status').textContent = ''; $('#copy-phone').textContent = 'Скопировать'; dialog.showModal(); document.body.classList.add('modal-open'); });
$('.dialog-close').addEventListener('click', closeBooking);
dialog.addEventListener('click', e => { const r = dialog.getBoundingClientRect(); if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) closeBooking(); });
dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); trigger?.focus({preventScroll:true}); });
$('#copy-phone').addEventListener('click', async () => {
 try { if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(config.phoneDisplay); else { const input = document.createElement('textarea'); input.value = config.phoneDisplay; input.style.cssText = 'position:fixed;opacity:0;'; dialog.append(input); input.select(); const success = document.execCommand('copy'); input.remove(); if (!success) throw new Error('copy failed'); $('#copy-phone').focus(); } $('#copy-phone').textContent = 'Скопировано'; $('.copy-status').textContent = 'Номер скопирован'; }
 catch { $('.copy-status').textContent = 'Выделите номер выше и скопируйте его вручную'; }
});
const menu = $('.menu-toggle'); const mobileNav = $('#mobile-nav');
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded',String(!open)); menu.setAttribute('aria-label',open ? 'Открыть меню' : 'Закрыть меню'); mobileNav.hidden = open; });
function closeMenu() { mobileNav.hidden = true; menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Открыть меню'); }
mobileNav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menu.focus(); } });
matchMedia('(min-width: 801px)').addEventListener('change', e => { if (e.matches) closeMenu(); });
})();