// Переключение разделов сайта через адресную строку.
const pages = document.querySelectorAll('.page');
const nav = document.getElementById('navigation');
const links = nav.querySelectorAll('a');
const menu = document.querySelector('.menu-toggle');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', function () {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
function showPage() {
  const hash = location.hash.slice(1) || 'home';
  let pageId = hash.split('-')[0];
  if (!document.getElementById(pageId) || !document.getElementById(pageId).classList.contains('page')) pageId = 'home';
  pages.forEach(function (page) { page.hidden = page.id !== pageId; });
  links.forEach(function (link) {
    const active = link.hash === '#' + pageId;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  closeMenu();
  const target = document.getElementById(hash);
  if (target && hash !== pageId && target.closest('.page').id === pageId) target.scrollIntoView();
  else window.scrollTo({top: 0, behavior: 'instant'});
  document.title = (pageId === 'home' ? 'Операционные системы' : document.querySelector('#' + pageId + ' h1').textContent) + ' — OS Guide';
}
window.addEventListener('hashchange', showPage);
nav.addEventListener('click', closeMenu);
showPage();
// Плеер загружается только после нажатия: так страница не ждёт YouTube.
document.querySelectorAll('.play').forEach(function (button) {
  button.addEventListener('click', function () {
    const frame = document.createElement('iframe');
    frame.src = button.dataset.src + '?autoplay=1';
    frame.title = button.getAttribute('aria-label');
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    button.replaceWith(frame);
  });
});
// Рекомендация по типу устройства, памяти, диску и задаче.
document.getElementById('choice-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const device = document.getElementById('device').value;
  const cpu = document.getElementById('cpu').value;
  const ram = Number(document.getElementById('ram').value);
  const disk = document.getElementById('disk').value;
  const task = document.getElementById('task').value;
  let title, text, link;
  if ((device === 'pc' && cpu === 'mac') || (device === 'mac' && ['supported','old'].includes(cpu))) {
    title = 'Уточните тип процессора'; text = 'Выбранные устройство и вариант совместимости противоречат друг другу.'; link = '#compare';
  } else if (disk === 'low') {
    title = 'Сначала освободите место'; text = 'Менее 25 ГБ — недостаточный ориентир для рассматриваемых настольных систем. Проверьте требования конкретной версии и возможность увеличения накопителя.'; link = '#compare';
  } else if (device === 'mac') {
    title = 'macOS'; text = 'Штатная система для Mac. Проверьте модель в списке совместимости Apple и свободное место для обновления.'; link = '#macos';
    if (ram < 8) text += ' Для современных приложений памяти может не хватать.';
    if (task === 'games') text += ' Проверьте наличие версий нужных игр для Mac.';
  } else if (task === 'apple') {
    title = 'Для Xcode нужен Mac'; text = 'На обычном ПК можно изучать программирование, но для работы с Xcode потребуется совместимый Mac.'; link = '#macos';
  } else if (ram < 4) {
    title = 'Облегчённый Linux'; text = 'Рассмотрите Lubuntu или Linux Mint Xfce, предварительно проверив требования. Ubuntu Desktop и Windows 11 не подходят по указанному объёму памяти.'; link = '#linux';
    if (task === 'games' || task === 'design') text += ' Для игр и монтажа желательно обновить оборудование.';
  } else if (cpu === 'old' || disk === 'mid') {
    title = 'Linux (Ubuntu)'; text = 'Windows 11 не подходит по указанной совместимости или объёму диска. Ubuntu может подойти, но проверьте требования, драйверы и программы.'; link = '#linux';
    if (task === 'games' || task === 'design') text += ' Проверьте поддержку нужных игр и приложений; возможно, потребуется обновление ПК.';
  } else if (task === 'dev') {
    title = 'Linux (Ubuntu)'; text = 'Удобная среда для разработки, терминала и серверных технологий. Альтернатива — Windows с WSL при совместимом оборудовании.'; link = '#linux';
  } else {
    title = cpu === 'unknown' ? 'Windows 11 — после проверки' : 'Windows 11'; text = 'Подходит для игр, офиса и многих творческих программ. Проверьте TPM 2.0, Secure Boot, графику и официальную совместимость процессора.'; link = '#windows';
    if (ram === 4) text += ' 4 ГБ — минимальное значение; для комфорта желательно 8–16 ГБ.';
    if (task === 'games' || task === 'design') text += ' Производительность зависит от видеокарты и конкретной программы.';
  }
  document.getElementById('placeholder').hidden = true;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-text').textContent = text;
  document.getElementById('result-link').href = link;
  document.getElementById('result').hidden = false;
});

// GitHub Pages и локальный предпросмотр не обрабатывают Netlify Forms.
const contactForm = document.getElementById('contact-form');
if (location.hostname.endsWith('.github.io') || ['localhost', '127.0.0.1', ''].includes(location.hostname)) {
  document.getElementById('contact-host-note').hidden = false;
  document.getElementById('contact-submit').disabled = true;
  contactForm.addEventListener('submit', function (event) { event.preventDefault(); });
}
