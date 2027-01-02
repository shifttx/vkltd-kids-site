const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = $('#motion');
const root = document.documentElement;
// Presentation copies start with motion enabled. The public page follows
// the system preference until a visitor chooses a mode on this page.
let manualMotion = root.hasAttribute('data-demo') ? true : null;
function motionOff() {
  return root.dataset.motion === 'off';
}
function applyMotion() {
  const enabled = manualMotion ?? !systemMotion.matches;
  root.dataset.motion = enabled ? 'on' : 'off';
  const label = enabled ? 'Остановить анимацию' : 'Включить анимацию';
  motionButton.title = label;
  motionButton.setAttribute('aria-label', label);
  if (!enabled) {
    document.querySelectorAll('.confetti,.ripple').forEach(piece => piece.remove());
    document.querySelectorAll('.rail-window, .btn, .category, .seal, .pick, .round, .link').forEach(el => {
      for (const animation of el.getAnimations()) animation.finish();
    });
  }
}
motionButton.onclick = () => {
  manualMotion = motionOff();
  applyMotion();
};
systemMotion.addEventListener('change', applyMotion);
applyMotion();

const categories = [
  ['marmalade', 'Мармелад', '#ffe1eb', 'Жевательные мишки, фруктовые фигурки и миниатюрные бургеры.'],
  ['lollipops', 'Леденцы', '#fff1bb', 'Карамель на палочке и леденцы, которые окрашивают язык.'],
  ['zephyr', 'Зефир', '#eae2ff', 'Воздушный зефир и маршмеллоу в форме косичек.'],
  ['dragee', 'Драже', '#d6f7e3', 'Хрустящие драже с фруктовыми и кислыми вкусами.'],
  ['jelly', 'Желе', '#ffdfc7', 'Фруктовое желе в порционных стаканчиках и стиках.'],
  ['toys', 'Игрушки', '#daf2ff', 'Сладости с коллекционными игрушками, наклейками и сквишами.'],
  ['chewy', 'Жевательные конфеты', '#ffe1eb', 'Фруктовые ленты, тянучки и кислые пластинки.'],
  ['gum', 'Жевательная резинка', '#daf2ff', 'Жвачки с начинкой, кислым вкусом или переводными татуировками.'],
  ['chocolate', 'Шоколад', '#ffe5cc', 'Батончики, шоколадные монетки и сладости с сюрпризом.'],
  ['powder', 'Пудра', '#fff1bb', 'Шипучая пудра в трубочках и баночках.'],
  ['sprays', 'Спреи', '#d6f7e3', 'Фруктовые конфеты с распылителем.'],
  ['liquid', 'Жидкая конфета', '#eae2ff', 'Жидкие конфеты в тюбиках, роллерах и флаконах.']
];

const brands = [
  {
    id:'jelly', name:'Джелли Велли', tint:'#fff3c6', categories:['jelly','liquid'],
    summary:'Фруктовое желе и серия «Фури Мури»',
    description:'Порционные десерты в стаканчиках и стиках. Серию «Фури Мури» легко узнать по котику на упаковке.',
    flavors:'Клубника, апельсин, манго, виноград'
  },
  {
    id:'easy', name:'Easy Gummy', tint:'#e0f3ff', categories:['marmalade'],
    summary:'Фигурный жевательный мармелад',
    description:'Мягкий мармелад с фруктовыми и ягодными вкусами. Для выкладки на прилавок есть готовые шоу-боксы.',
    flavors:'Вишня, яблоко, ананас, голубика'
  },
  {
    id:'tatuaga', name:'Tatuaga', tint:'#e5f9dc', categories:['gum','chewy'],
    summary:'Жвачки и конфеты с татуировками',
    description:'Вместе с жевательной конфетой или жвачкой внутри упаковки можно найти переводную татуировку.',
    flavors:'Арбуз, клубника, кола, тутти-фрутти'
  },
  {
    id:'zef', name:'Зефилонки-Мармелонки', tint:'#ffe3f0', categories:['zephyr','marmalade'],
    summary:'Зефир, маршмеллоу и мармелад',
    description:'Пастельные косички из маршмеллоу и мармеладные сердечки для праздничных наборов и сладкого стола.',
    flavors:'Ваниль, клубника со сливками, персик, ежевика'
  },
  {
    id:'kislo', name:'Кислошок', tint:'#ecfad0', categories:['chewy','gum','dragee'],
    summary:'Кислые ленты, драже и жвачки',
    description:'От резкой кислинки до сладкого фруктового вкуса. В линейке есть жевательные конфеты, драже и жвачки с начинкой.',
    flavors:'Лимон, арбуз, яблоко, клубника'
  },
  {
    id:'lunch', name:'Мармеланч', tint:'#ffe9d5', categories:['marmalade'],
    summary:'Мармелад в виде любимых блюд',
    description:'Игровой мармелад в форме бургеров, ломтиков пиццы и картошки фри. Из мармеладных деталей можно собрать свой мини-ланч.',
    flavors:'Бургер, пицца, хот-дог'
  },
  {
    id:'brain', name:'МозгоШок', tint:'#ffe1e8', categories:['powder','sprays','liquid','dragee'],
    summary:'Шипучая пудра и фруктовые спреи',
    description:'Необычные форматы кислых сладостей для прикассовой зоны. Спреи и роллеры с жидкой конфетой, шипучая пудра и кислые шарики.',
    flavors:'Синяя малина, яблоко, клубника, кола'
  },
  {
    id:'toys', name:'Игрухи-Приколюхи', tint:'#ebe4ff', categories:['toys','lollipops','chocolate','dragee'],
    summary:'Сладости с игрушкой внутри',
    description:'К леденцу, драже или шоколаду прилагается игрушка. В разных сериях встречаются сквиши, вертушки и наклейки.',
    flavors:'Леденцы, шоколад, драже'
  }
];
const hits = [
  ['solomka','Соломка 50','Разноцветные трубочки с кисло-сладкой фруктовой пудрой.'],
  ['igruhi','Игрухи-Приколюхи','Конфеты с маленькими игрушками и коллекционными сюрпризами.'],
  ['zombie','Язык Зомби','Кислые конфеты, которые окрашивают язык в яркие цвета.'],
  ['jelly','Фури Мури','Фруктовое желе «Джелли Велли» в упаковке с озорным котиком.']
];

const rail = $('#rail');
const dialog = $('dialog');
const form = $('#price-form');
const options = $('#options');
const slider = $('#volume');
const chosen = new Set();
const cart = $('.cart');
const nameList = [...new Set([...brands.map(b => b.name), ...hits.map(h => h[1])])];
let categoryId;

rail.innerHTML = categories.map(([id,name,tint]) => `
  <button class="category" data-id="${id}" style="--tint:${tint}" aria-pressed="false" aria-controls="brand-list">
    <img alt="" width="288" height="288" src="assets/candy/${id}.webp"><span>${name}</span>
  </button>`).join('');

// Smooth anchor navigation. A new click or a manual scroll takes priority.
let scrollFrame = 0;
function stopScroll() {
  cancelAnimationFrame(scrollFrame);
  scrollFrame = 0;
}
for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate']) {
  window.addEventListener(type, stopScroll, {passive:true});
}

function glideTo(target) {
  stopScroll();
  const start = scrollY;
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  // Measure layout rather than the transformed entrance position.
  function destination() {
    let top = 0;
    for (let node = target; node; node = node.offsetParent) top += node.offsetTop;
    return Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, top - offset));
  }
  const distance = destination() - start;
  const duration = Math.min(900, 380 + Math.sqrt(Math.abs(distance)) * 9);
  const started = performance.now();

  function frame(now) {
    const t = motionOff() || Math.abs(distance) < 3 ? 1 :
      Math.max(0, Math.min(1, (now - started) / duration));
    const eased = t * t * (3 - 2 * t);
    window.scrollTo({top:start + (destination() - start) * eased, behavior:'instant'});
    scrollFrame = t < 1 ? requestAnimationFrame(frame) : 0;
  }
  frame(started);
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  target.tabIndex = -1;
  target.focus({preventScroll:true});
  glideTo(target);
});

// Give taps, keyboard activation and pointer clicks the same spring response.
function pulse(element, low = .944, high = 1.025) {
  if (motionOff()) return;
  element.animate([{scale:'1'}, {scale:String(low),offset:.2},
    {scale:String(high),offset:.62}, {scale:'1'}],
    {duration:380,easing:'ease-out'});
}
document.addEventListener('click', event => {
  const control = event.target.closest('.btn,.round,.pick,.category,.seal,.link');
  if (!control || control === motionButton || motionOff()) return;
  pulse(control);
  if (!control.matches('.btn,.round,.pick,.category')) return;
  const rect = control.getBoundingClientRect();
  const x = event.detail ? event.clientX - rect.left : rect.width / 2;
  const y = event.detail ? event.clientY - rect.top : rect.height / 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.setAttribute('aria-hidden', 'true');
  Object.assign(ripple.style,{left:x+'px', top:y+'px',width:2*Math.hypot(rect.width,rect.height)+'px'});
  control.append(ripple);
  ripple.animate([{transform:'scale(0)',opacity:.22},{transform:'scale(1)',opacity:0}],
    {duration:570,easing:'ease-out'}).onfinish = () => ripple.remove();
}, true);

function moveRail(direction) {
  const max = rail.scrollWidth - rail.clientWidth;
  const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  let left = rail.scrollLeft + direction * step * Math.max(1, Math.floor(rail.clientWidth / step) - 1);
  if (direction === 1 && rail.scrollLeft >= max - 2) left = 0;
  if (direction === -1 && rail.scrollLeft <= 2) left = max;
  rail.scrollTo({left, behavior:motionOff() ? 'instant' : 'smooth'});
}
$('.next').onclick = () => moveRail(1);
$('.prev').onclick = () => moveRail(-1);
const expand = $('.expand');
const railWindow = $('.rail-window');
let resizeRail;
expand.onclick = () => {
  const opening = expand.getAttribute('aria-expanded') !== 'true';
  expand.setAttribute('aria-expanded', opening);
  expand.textContent = opening ? 'Свернуть' : 'Все категории';
  $('.prev').hidden = $('.next').hidden = opening;
  const from = railWindow.getBoundingClientRect().height;
  resizeRail?.cancel();
  rail.classList.toggle('expanded', opening);
  const to = railWindow.offsetHeight;

  if (!motionOff()) {
    // Keep the extra rows in place until the container has folded closed.
    rail.classList.add('expanded');
    resizeRail = railWindow.animate([{height:from+'px'}, {height:to+'px'}],
      {duration:opening ? 530 : 450, easing:'cubic-bezier(.33,0,.18,1)'});
    resizeRail.onfinish = () => rail.classList.toggle('expanded', opening);
  }
  if (!opening || matchMedia('(max-width:580px)').matches) glideTo($('#categories'));
};

const logo = b => `<img alt="" src="assets/brands/${b.id}.webp">`;
const pick = name => `<button class="pick" data-pick="${name}"></button>`;

function filterBrands(id) {
  const list = $('#brand-list');
  list.classList.toggle('filtered', !!list.childElementCount);
  categoryId = id;
  const category = categories.find(c => c[0] === id);
  const filtered = brands.filter(b => !id || b.categories.includes(id));
  $('.filter').hidden = $('#reset').hidden = !category;
  $('.filter').textContent = category ? category[1] + ' — ' + category[3] : '';
  for (const button of rail.children) button.setAttribute('aria-pressed', button.dataset.id === id);
  $('#brand-list').innerHTML = filtered.map((b, index) => `
    <article class="card" style="--tint:${b.tint};--delay:${(index % 4)*60}ms">
      <button class="cover" data-details="${b.id}" aria-label="Подробнее о ${b.name}">${logo(b)}</button>
      <div class="card-info">
        <h3>${b.name}</h3><p>${b.summary}</p>
        <div class="card-action">
          <button class="link" data-details="${b.id}">Подробнее</button>${pick(b.name)}
        </div>
      </div>
    </article>`).join('');
  syncSelection();
}

rail.onclick = event => {
  const button = event.target.closest('.category');
  if (!button) return;
  const id = button.dataset.id;
  filterBrands(categoryId === id ? undefined : id);
  if (categoryId) glideTo($('#brands'));
};
$('#reset').onclick = () => filterBrands();
$('#brand-list').onclick = event => {
  const button = event.target.closest('[data-details]');
  if (!button) return;
  const b = brands.find(item => item.id === button.dataset.details);
  $('.details').innerHTML = `
    <div class="cover" style="--tint:${b.tint}">${logo(b)}</div>
    <div class="dialog-body">
      <h2 id="modal-title">${b.name}</h2><p>${b.description}</p>
      <p class="flavors">${b.flavors}</p>${pick(b.name)}
    </div>`;
  syncSelection();
  dialog.showModal();
};
function closeDialog() {
  if (!dialog.open || dialog.classList.contains('closing')) return;
  if (motionOff()) return dialog.close();
  const {opacity, transform} = getComputedStyle(dialog);
  dialog.classList.add('closing');
  const exit = dialog.animate([
    {opacity,transform},
    {opacity:0,transform:'translateY(18px) scale(.96)'}
  ], {duration:200,easing:'ease-in',fill:'forwards'});
  exit.onfinish = () => {
    dialog.close();
    exit.cancel();
    dialog.classList.remove('closing');
  };
}
$('.dismiss').onclick = closeDialog;
dialog.oncancel = event => {
  event.preventDefault();
  closeDialog();
};
dialog.onclick = event => {
  if (event.target === dialog) closeDialog();
};
dialog.onclose = () => {
  if (!dialog.open) $('.details').replaceChildren();
};

$('#hit-list').innerHTML = hits.map(([file,name,desc]) => `
  <article class="card">
    <img class="hit-img" src="assets/hit-${file}.webp" width="760" height="567" alt="" loading="lazy">
    <div class="card-info"><h3>${name}</h3><p>${desc}</p>${pick(name)}</div>
  </article>`).join('');

options.innerHTML = nameList.map(name =>
  `<label><input type="checkbox" name="items" value="${name}"><span>${name}</span></label>`
).join('');

let requestVisible = false;
function updateCart() {
  cart.hidden = !chosen.size || requestVisible;
  const badge = cart.querySelector('b');
  if (badge.textContent !== String(chosen.size)) {
    badge.textContent = chosen.size;
    if (!cart.hidden) pulse(badge, .8, 1.24);
  }
}
new IntersectionObserver(entries => {
  requestVisible = entries[0].isIntersecting;
  updateCart();
}).observe($('#request'));

function syncSelection() {
  for (const input of options.querySelectorAll('input')) input.checked = chosen.has(input.value);
  for (const button of document.querySelectorAll('[data-pick]')) {
    const name = button.dataset.pick;
    const active = chosen.has(name);
    if (button.getAttribute('aria-pressed') === String(active)) continue;
    button.setAttribute('aria-pressed', active);
    button.setAttribute('aria-label', (active ? 'Убрать из запроса ' : 'Добавить в запрос ') + name);
    button.innerHTML = active ? icon('check') + 'В запросе' : icon('plus') + 'В запрос';
  }
  updateCart();
}
function toggle(name) {
  if (chosen.has(name)) chosen.delete(name);
  else chosen.add(name);
  syncSelection();
}
options.onchange = event => toggle(event.target.value);
document.addEventListener('click', event => {
  const button = event.target.closest('[data-pick]');
  if (!button) return;
  toggle(button.dataset.pick);
  if (dialog.contains(button)) closeDialog();
});
filterBrands();

const requests = [
  [80000, 'Запросим подборку хитов для первой закупки.', 'подборка хитов для первой закупки'],
  [140000, 'Попросим менеджера подобрать ассортимент и рассчитать скидку.', 'подбор ассортимента и расчёт скидки'],
  [400000, 'Уточним у менеджера оптовые скидки и условия доставки.', 'оптовые скидки и условия доставки'],
  [1000000, 'Включим в запрос условия регулярных поставок и отсрочки платежа.', 'регулярные поставки и отсрочка платежа']
];
function currentRequest() {
  return requests.findLast(([minimum]) => slider.valueAsNumber >= minimum);
}
function calculate() {
  const value = Number(slider.value);
  const amount = value.toLocaleString('ru-RU') + ' ₽' + (value === Number(slider.max) ? ' и более' : '');
  $('output').value = amount;
  slider.setAttribute('aria-valuetext', amount);
  const advice = $('#advice');
  if (advice.textContent !== currentRequest()[1]) {
    advice.textContent = currentRequest()[1];
    if (!motionOff()) advice.animate(
      [{opacity:0,translate:'0 6px'}, {opacity:1,translate:'0 0'}], {duration:300});
  }
}
slider.oninput = calculate;
calculate();
form.oninput = event => event.target.setCustomValidity('');
form.onsubmit = event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('partner').trim();
  const phone = data.get('phone').trim();
  const city = data.get('city').trim();
  if (!name) form.elements.partner.setCustomValidity('Укажите имя или компанию.');
  if (!/^[+()0-9 .-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g,''))) {
    form.elements.phone.setCustomValidity('Введите номер телефона с кодом города или страны.');
  }
  if (!form.reportValidity()) return;
  const body = [
    'Здравствуйте! Прошу прислать оптовый прайс-лист ООО «ВК».',
    'Имя или компания: ' + name,
    'Телефон: ' + phone,
    'Почта: ' + data.get('email').trim(),
    city && 'Город доставки: ' + city,
    'Объём заказа: ' + $('output').value,
    'Ассортимент: ' + ([...chosen].join(', ') || 'весь каталог'),
    'Дополнительно: ' + currentRequest()[2]
  ].filter(Boolean).join('\n');
  $('.details').innerHTML = `<div class="dialog-body">
    <h2 id="modal-title">Проверьте запрос</h2>
    <p>Письмо ещё не отправлено. Откройте его в своей почте или скопируйте текст и отправьте на <b>info@vkltd.ru</b>.</p>
    <textarea readonly aria-label="Текст запроса"></textarea>
    <a class="btn" id="send">Открыть в почте ${icon('arrow')}</a>
    <button class="link" id="copy">Скопировать текст</button>
    <button id="edit">Изменить данные</button>
    </div>`;
  $('textarea').value = body;
  $('#send').href = 'mailto:info@vkltd.ru?subject=' + encodeURIComponent('Запрос оптового прайс-листа') + '&body=' + encodeURIComponent(body);
  $('#edit').onclick = closeDialog;
  $('#copy').onclick = async event => {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(body);
      button.textContent = 'Текст скопирован';
    } catch {
      $('textarea').select();
      button.textContent = 'Скопируйте выделенный текст';
    }
  };
  dialog.showModal();
};

const burger = $('.burger');
const nav = $('#nav');
function menu(open) {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.innerHTML = icon(open ? 'plus' : 'menu');
  burger.firstChild.classList.toggle('close', open);
  if (!motionOff()) burger.firstChild.animate([
    {rotate:open ? '-75deg' : '75deg',opacity:.25}, {rotate:'0deg',opacity:1}
  ], {duration:330,easing:'ease-out'});
}
burger.onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!event.composedPath().includes(burger) && nav.classList.contains('open')) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    menu(false);
    burger.focus();
  }
});

const art = $('.art');
art.onpointermove = event => {
  if (motionOff() || event.pointerType !== 'mouse') return;
  const rect = art.getBoundingClientRect();
  art.style.setProperty('--px', ((event.clientX - rect.x) / rect.width - .5) * 28 + 'px');
  art.style.setProperty('--py', ((event.clientY - rect.y) / rect.height - .5) * 28 + 'px');
};
art.onpointerleave = () => {
  art.style.removeProperty('--px');
  art.style.removeProperty('--py');
};

$('.seal').onclick = () => {
  if (motionOff() || $('.confetti')) return;
  const colors = ['#fa2965','#ffcf2d','#56dcac','#7546ff','#ff8734'];
  for (let i=0; i<65; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.background = colors[i % colors.length];
    piece.style.left = Math.random() * 100 + '%';
    document.body.append(piece);
    const fall = piece.animate([
      {transform:'translate(0,0)'},
      {transform:`translate(${Math.random()*160-80}px,110vh) rotate(${Math.random()*720}deg)`}
    ], {duration:1250+Math.random()*900, delay:Math.random()*500, easing:'ease-in'});
    fall.onfinish = () => piece.remove();
  }
};

function observeSections() {
  const reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrive');
      reveals.unobserve(entry.target);
    }
  });
  document.querySelectorAll('#rail .category, #brand-list article, #hits article, .terms > div, #request, .contacts > div').forEach((item, index) => {
    item.style.setProperty('--delay', (index % 4) * 65 + 'ms');
    reveals.observe(item);
  });
}
observeSections();
