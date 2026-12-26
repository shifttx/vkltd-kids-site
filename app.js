/* ==========================================================================
   ООО «ВК» (vkltd.ru) — Interactive Children's Confectionery Experience
   ========================================================================== */

const CATEGORIES = [
  {
    id: 'all',
    name: 'Все 12 категорий',
    icon: '🌈',
    bg: '#FFE8F0',
    desc: 'Полная палитра детских импульсных сладостей и игрушек от ООО «ВК»: от суперкислых хитов до нежного зефира и игрушек-сюрпризов!'
  },
  {
    id: 'dragee',
    name: 'Драже',
    icon: '🟣',
    bg: '#E8DBFF',
    desc: 'Хрустящие разноцветные драже с ягодными, фруктовыми и взрывными кислыми вкусами в удобных мини-упаковках.'
  },
  {
    id: 'chewy',
    name: 'Жевательные конфеты',
    icon: '🍬',
    bg: '#FFD6E0',
    desc: 'Мягкие фруктовые ленты, тянучки и суперкислые пластинки, которые так любят дети и подростки.'
  },
  {
    id: 'gum',
    name: 'Жевательная резинка',
    icon: '🫧',
    bg: '#C2F3FF',
    desc: 'Надувай огромные пузыри! Жвачки с сочной начинкой, кислым эффектом и переводными татуировками внутри.'
  },
  {
    id: 'liquid',
    name: 'Жидкая конфета',
    icon: '🧪',
    bg: '#D5F9C9',
    desc: 'Необычные жидкие конфеты в забавных тюбиках, роллерах и флаконах — абсолютный хит школьных перемен!'
  },
  {
    id: 'marmalade',
    name: 'Мармелад',
    icon: '🐻',
    bg: '#FFF1B8',
    desc: 'Сочный жевательный мармелад в форме мишек, фруктов, бургеров, пиццы и весёлых фигурок.'
  },
  {
    id: 'lollipops',
    name: 'Леденцы',
    icon: '🍭',
    bg: '#FFD9C2',
    desc: 'Яркие леденцы на палочке, карамель со свистками, шипучкой и весёлым эффектом окрашивания языка.'
  },
  {
    id: 'jelly',
    name: 'Желе',
    icon: '🍓',
    bg: '#FFE0EB',
    desc: 'Нежное фруктовое желе в стаканчиках, стиках и фигурных упаковках с любимыми детскими персонажами.'
  },
  {
    id: 'powder',
    name: 'Пудра',
    icon: '✨',
    bg: '#D9EEFF',
    desc: 'Шипучая и кисло-сладкая фруктовая пудра в радужных трубочках «Соломка 50» и прикольных баночках.'
  },
  {
    id: 'sprays',
    name: 'Спреи',
    icon: '💦',
    bg: '#C8F7E8',
    desc: 'Освежающие и кислые конфеты-спреи — брызгаешь на язык и получаешь мгновенный взрыв фруктового вкуса!'
  },
  {
    id: 'chocolate',
    name: 'Шоколад',
    icon: '🍫',
    bg: '#F3DFC8',
    desc: 'Нежные шоколадные батончики, пасты, монетки и сладкие шоколадные сюрпризы для маленьких сладкоежек.'
  },
  {
    id: 'zephyr',
    name: 'Зефир',
    icon: '☁️',
    bg: '#FBE4FF',
    desc: 'Воздушный разноцветный зефир и мягчайшие маршмеллоу — тают во рту, словно сладкие облачка!'
  },
  {
    id: 'toys',
    name: 'Игрушки',
    icon: '🧸',
    bg: '#FFF0C2',
    desc: 'Сладости с игрушками, сквишами, вертушками, наклейками и коллекционными сюрпризами 2-в-1.'
  }
];

const BRANDS = [
  {
    name: 'Джелли Велли',
    emoji: '🐱🍓',
    bg: 'linear-gradient(135deg, #FFD43B 0%, #FF922B 100%)',
    tagline: 'Сочные фруктовые желе и линейка «Фури Мури» в яркой упаковке.',
    categories: ['jelly', 'liquid'],
    categoryLabels: ['Желе', 'Жидкая конфета'],
    desc: 'Фруктовые желе-десерты с натуральными ягодными и тропическими вкусами. Очаровательная серия «Фури Мури» с озорным котиком мгновенно притягивает взгляды детей у полки.',
    highlights: [
      'Яркая упаковка с запоминающимися героями',
      'Удобные порционные стики и стаканчики',
      'Высокая оборачиваемость в прикассовой зоне'
    ],
    flavors: ['🍓 Клубника', '🍊 Апельсин', '🥭 Манго', '🍇 Виноград']
  },
  {
    name: 'Easy Gummy',
    emoji: '🐻🌈',
    bg: 'linear-gradient(135deg, #74C0FC 0%, #4DABF7 100%)',
    tagline: 'Мягкий, упругий и невероятно сочный жевательный мармелад.',
    categories: ['marmalade'],
    categoryLabels: ['Мармелад'],
    desc: 'Easy Gummy — классика и трендовые фигурки жевательного мармелада с насыщенным фруктовым ароматом. Идеальный формат для прогулок, кино и школьных перекусов.',
    highlights: [
      'Супермягкая текстура и яркие сочные вкусы',
      'Разнообразные весёлые формы фигурок',
      'Удобные шоу-боксы для быстрой выкладки'
    ],
    flavors: ['🍒 Вишня', '🍏 Зелёное яблоко', '🍍 Ананас', '🫐 Голубика']
  },
  {
    name: 'Tatuaga',
    emoji: '🐉🫧',
    bg: 'linear-gradient(135deg, #8CE99A 0%, #51CF66 100%)',
    tagline: 'Жевательные конфеты и жвачки с крутыми переводными татуировками!',
    categories: ['gum', 'chewy'],
    categoryLabels: ['Жевательная резинка', 'Жевательные конфеты'],
    desc: 'Любимый бренд детей! Внутри каждой упаковки прячется красочная переводная татушка — дети с азартом обмениваются ими с друзьями и собирают целые коллекции.',
    highlights: [
      'Переводная татуировка в каждой конфете',
      'Долгий фруктовый вкус и отличные пузыри',
      'Сильный повторный спрос за счёт коллекционирования'
    ],
    flavors: ['🍉 Арбуз', '🍓 Клубника', '🥤 Кола', '🍭 Тутти-фрутти']
  },
  {
    name: 'Зефилонки-Мармелонки',
    emoji: '☁️🍡',
    bg: 'linear-gradient(135deg, #FFA8C5 0%, #DA77F2 100%)',
    tagline: 'Воздушный зефир-маршмеллоу и нежнейший фруктовый мармелад.',
    categories: ['zephyr', 'marmalade'],
    categoryLabels: ['Зефир', 'Мармелад'],
    desc: 'Нежные пастельные косички, зефирные облачка и мармеладные сердечки. Этот бренд обожают не только дети, но и родители — идеальное сладкое угощение на любой праздник.',
    highlights: [
      'Воздушная, тающая во рту текстура',
      'Милый сказочный дизайн упаковки',
      'Отлично подходит для подарков и кэнди-баров'
    ],
    flavors: ['🍦 Ваниль', '🍓 Клубника со сливками', '🍑 Персик', '🫐 Ежевика']
  },
  {
    name: 'Кислошок',
    emoji: '🍋⚡',
    bg: 'linear-gradient(135deg, #D8F5A2 0%, #74E354 100%)',
    tagline: 'Суперкислые ленты, драже и жвачки — проверь, кто не сморщится!',
    categories: ['chewy', 'gum', 'dragee'],
    categoryLabels: ['Жевательные конфеты', 'Жвачка', 'Драже'],
    desc: 'Легендарный хит среди школьников! Взрывная кислинка на старте плавно переходит в сочную фруктовую сладость. Настоящий челлендж для всей компании друзей.',
    highlights: [
      'Узнаваемый бренд-лидер в сегменте кислых сладостей',
      'Популярные форматы: ленты, драже, жвачки с начинкой',
      'Обожают снимать челленджи с друзьями'
    ],
    flavors: ['🍋 Кислый лимон', '🍉 Арбуз-шок', '🍏 Яблоко', '🍓 Клубника']
  },
  {
    name: 'Мармеланч',
    emoji: '🍔🍕',
    bg: 'linear-gradient(135deg, #FFE066 0%, #FFA94D 100%)',
    tagline: 'Забавный игровой мармелад в виде бургеров, пиццы и хот-догов!',
    categories: ['marmalade'],
    categoryLabels: ['Мармелад'],
    desc: 'Собери свой сладкий ланч! Мини-бургеры, дольки пиццы, картошка фри и другие любимые блюда — только из вкуснейшего фруктового мармелада. И еда, и весёлая игра!',
    highlights: [
      'Разборные мармеладные «бургеры» и «пицца»',
      'Высокий вау-эффект на полке у кассы',
      'Дети обожают играть и угощать друзей'
    ],
    flavors: ['🍔 Фруктовый бургер', '🍕 Ягодная пицца', '🌭 Сладкий хот-дог']
  },
  {
    name: 'МозгоШок',
    emoji: '🤯💦',
    bg: 'linear-gradient(135deg, #FF8787 0%, #FFD43B 100%)',
    tagline: 'Экстремально шипучие конфеты, кислая пудра и фруктовые спреи!',
    categories: ['powder', 'sprays', 'liquid', 'dragee'],
    categoryLabels: ['Пудра', 'Спреи', 'Жидкая конфета'],
    desc: 'Максимум эмоций в каждом пшике и глотке! Жидкие конфеты-спреи, взрывная пудра и кислые шарики для самых смелых исследователей необычных вкусов.',
    highlights: [
      'Трендовые форматы: спреи, роллеры и шипучая пудра',
      'Дерзкий комиксный дизайн, который сразу замечают дети',
      'Мгновенный импульсный выбор у кассы'
    ],
    flavors: ['🫐 Синяя малина', '🍏 Яблоко-взрыв', '🍓 Клубника', '🥤 Кола']
  },
  {
    name: 'Игрухи-Приколюхи',
    emoji: '🧸🎁',
    bg: 'linear-gradient(135deg, #FF6B9D 0%, #B197FC 100%)',
    tagline: 'Сладости с игрушками, сквишами, вертушками и весёлыми приколами!',
    categories: ['toys', 'lollipops', 'chocolate', 'dragee'],
    categoryLabels: ['Игрушки', 'Леденцы', 'Шоколад'],
    desc: 'Идеальная формула детской радости: вкусная сладость + классная игрушка, которая остаётся надолго! Регулярные обновления коллекций держат интерес детей круглый год.',
    highlights: [
      'Готовый мини-подарок по доступной импульсной цене',
      'Безопасные сертифицированные игрушки для детей',
      'Отличный средний чек для торговых точек'
    ],
    flavors: ['🍭 Леденцы + игрушка', '🍫 Шоколад + сюрприз', '🍬 Драже + сквиш']
  }
];

const EXTRA_HITS = ['Соломка 50', 'Язык Зомби'];

// State
let activeCategoryId = 'all';
const selectedBrandsForForm = new Set();

// DOM Elements
const categoriesGrid = document.getElementById('categories-grid');
const categorySpotlight = document.getElementById('category-spotlight');
const brandsGrid = document.getElementById('brands-grid');
const filterStatus = document.getElementById('filter-status');
const resetFilterBtn = document.getElementById('reset-filter-btn');
const brandCheckboxesContainer = document.getElementById('brand-checkboxes');
const toastEl = document.getElementById('toast');

// Modal Elements
const modal = document.getElementById('brand-modal');
const modalHeader = document.getElementById('modal-header');
const modalEmoji = document.getElementById('modal-emoji');
const modalTag = document.getElementById('modal-tag');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalList = document.getElementById('modal-list');
const modalFlavors = document.getElementById('modal-flavors');
const modalAddBtn = document.getElementById('modal-add-btn');
const modalClose = document.getElementById('modal-close');
const modalCancelBtn = document.getElementById('modal-cancel-btn');

// ==========================================================================
// Render Categories & Interactive Spotlight
// ==========================================================================
function renderCategories() {
  const realCategories = CATEGORIES.filter((c) => c.id !== 'all');
  categoriesGrid.innerHTML = realCategories.map((cat) => `
    <button
      type="button"
      class="cat-pill ${cat.id === activeCategoryId ? 'is-active' : ''}"
      data-cat="${cat.id}"
      role="tab"
      aria-selected="${cat.id === activeCategoryId}"
    >
      <span class="cat-pill__icon" style="background: ${cat.bg}">${cat.icon}</span>
      <span class="cat-pill__name">${cat.name}</span>
    </button>
  `).join('');

  categoriesGrid.querySelectorAll('.cat-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategoryId = activeCategoryId === btn.dataset.cat ? 'all' : btn.dataset.cat;
      renderCategories();
      renderSpotlight();
      renderBrands();
    });
  });
}

function renderSpotlight() {
  const cat = CATEGORIES.find((c) => c.id === activeCategoryId) || CATEGORIES[0];
  const matchingBrands = activeCategoryId === 'all'
    ? BRANDS
    : BRANDS.filter((b) => b.categories.includes(activeCategoryId));

  const brandListText = matchingBrands.length
    ? `В этой категории представлены бренды: ${matchingBrands.map((b) => `«${b.name}»`).join(', ')}.`
    : 'Доступно в оптовом каталоге ООО «ВК» под заказ и в сезонных поставках.';

  categorySpotlight.innerHTML = `
    <div class="spotlight-left">
      <div class="spotlight-emoji" style="background: ${cat.bg}">${cat.icon}</div>
      <div>
        <h3>${cat.name}</h3>
        <p>${cat.desc} <strong>${brandListText}</strong></p>
      </div>
    </div>
    <div class="spotlight-actions">
      <a href="#brands" class="btn btn--lemon btn--sm">К брендам ↓</a>
      <a href="#request" class="btn btn--pink btn--sm">Запросить прайс</a>
    </div>
  `;
}

// ==========================================================================
// Render 8 Signature Brands
// ==========================================================================
function renderBrands() {
  const filtered = activeCategoryId === 'all'
    ? BRANDS
    : BRANDS.filter((b) => b.categories.includes(activeCategoryId));

  const activeCat = CATEGORIES.find((c) => c.id === activeCategoryId);
  if (activeCategoryId === 'all') {
    filterStatus.textContent = 'Показаны все 8 фирменных брендов ООО «ВК»';
    resetFilterBtn.hidden = true;
  } else {
    filterStatus.textContent = `Категория «${activeCat.name}» — найдено брендов: ${filtered.length}`;
    resetFilterBtn.hidden = false;
  }

  brandsGrid.innerHTML = filtered.map((brand) => `
    <article class="brand-card">
      <div class="brand-card__banner" style="background: ${brand.bg}">
        <span class="brand-card__emoji" aria-hidden="true">${brand.emoji}</span>
        <h3 class="brand-card__title">${brand.name}</h3>
      </div>
      <p class="brand-card__tagline">${brand.tagline}</p>
      <div class="brand-card__tags">
        ${brand.categoryLabels.map((lbl) => `<span class="chip">${lbl}</span>`).join('')}
      </div>
      <div class="brand-card__footer">
        <button type="button" class="btn btn--white btn--sm js-open-brand" data-brand="${brand.name}">Подробнее</button>
        <button type="button" class="btn btn--pink btn--sm js-pick-brand" data-brand="${brand.name}">+ В прайс</button>
      </div>
    </article>
  `).join('');

  brandsGrid.querySelectorAll('.js-open-brand').forEach((btn) => {
    btn.addEventListener('click', () => openBrandModal(btn.dataset.brand));
  });

  brandsGrid.querySelectorAll('.js-pick-brand').forEach((btn) => {
    btn.addEventListener('click', () => selectBrandInForm(btn.dataset.brand, true));
  });
}

resetFilterBtn.addEventListener('click', () => {
  activeCategoryId = 'all';
  renderCategories();
  renderSpotlight();
  renderBrands();
});

// ==========================================================================
// Brand Modal
// ==========================================================================
let currentModalBrand = null;

function openBrandModal(brandName) {
  const brand = BRANDS.find((b) => b.name === brandName);
  if (!brand) return;
  currentModalBrand = brand.name;

  modalHeader.style.background = brand.bg;
  modalEmoji.textContent = brand.emoji;
  modalTag.textContent = brand.categoryLabels.join(' • ');
  modalTitle.textContent = brand.name;
  modalDesc.textContent = brand.desc;
  modalList.innerHTML = brand.highlights.map((h) => `<li>${h}</li>`).join('');
  modalFlavors.innerHTML = brand.flavors.map((f) => `<span class="chip">${f}</span>`).join('');

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeBrandModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeBrandModal);
modalCancelBtn.addEventListener('click', closeBrandModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeBrandModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeBrandModal();
});

modalAddBtn.addEventListener('click', () => {
  if (currentModalBrand) {
    selectBrandInForm(currentModalBrand, true);
    closeBrandModal();
  }
});

// ==========================================================================
// Form Brand Checkboxes & Pre-selection
// ==========================================================================
function renderBrandCheckboxes() {
  const allOptions = [...BRANDS.map((b) => b.name), ...EXTRA_HITS];
  brandCheckboxesContainer.innerHTML = allOptions.map((name) => `
    <label class="brand-check">
      <input type="checkbox" name="brands" value="${name}" ${selectedBrandsForForm.has(name) ? 'checked' : ''} />
      <span>${name}</span>
    </label>
  `).join('');

  brandCheckboxesContainer.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked) {
        selectedBrandsForForm.add(input.value);
      } else {
        selectedBrandsForForm.delete(input.value);
      }
    });
  });
}

function selectBrandInForm(brandName, scrollToForm = false) {
  selectedBrandsForForm.add(brandName);
  renderBrandCheckboxes();
  showToast(`🍬 «${brandName}» добавлен в запрос прайс-листа!`);
  if (scrollToForm) {
    document.getElementById('request').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

document.querySelectorAll('.add-to-inquiry').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectBrandInForm(btn.dataset.brand, true);
  });
});

// ==========================================================================
// Interactive Order Volume Calculator
// ==========================================================================
const orderSlider = document.getElementById('order-slider');
const orderAmount = document.getElementById('order-amount');
const tierResult = document.getElementById('tier-result');

function updateTierCalculator() {
  const val = Number(orderSlider.value);
  const formatted = val.toLocaleString('ru-RU') + (val >= 1520000 ? ' ₽+' : ' ₽');
  orderAmount.textContent = formatted;

  let badge = '🍬 Стартовый опт';
  let text = 'Отличный старт! Полный оптовый прайс-лист, подборка хитов для вашей точки и отгрузка по РФ и СНГ.';

  if (val >= 1000000) {
    badge = '👑 VIP-дистрибьютор';
    text = 'Максимальные оптовые скидки, приоритетная отгрузка, отсрочка платежа и эксклюзивные новинки первыми!';
  } else if (val >= 400000) {
    badge = '🚀 Супер-партнёр';
    text = 'Повышенные бонусы и скидки, индивидуальные условия по отсрочке платежа и бесплатный подбор матрицы хитов.';
  } else if (val >= 140000) {
    badge = '🎁 Сладкий партнёр';
    text = 'Гибкая система скидок и бонусов, персональный менеджер и доступ к закрытым акциям в личном кабинете!';
  }

  tierResult.innerHTML = `
    <span class="tier-result__badge">${badge}</span>
    <p>${text}</p>
  `;
}

orderSlider.addEventListener('input', updateTierCalculator);

// ==========================================================================
// Price-List Form Submission
// ==========================================================================
const priceForm = document.getElementById('price-form');
const formError = document.getElementById('form-error');
const requestSuccess = document.getElementById('request-success');
const successSummary = document.getElementById('success-summary');
const mailtoLaunch = document.getElementById('mailto-launch');
const resetFormBtn = document.getElementById('reset-form-btn');

priceForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('partner-name').value.trim();
  const phone = document.getElementById('partner-phone').value.trim();
  const email = document.getElementById('partner-email').value.trim();
  const city = document.getElementById('partner-city').value.trim();
  const orderVal = Number(orderSlider.value).toLocaleString('ru-RU') + ' ₽';
  const pickedBrands = Array.from(selectedBrandsForForm);

  if (!name || !phone || !email) {
    formError.textContent = 'Пожалуйста, заполните имя/компанию, телефон и e-mail, чтобы мы смогли отправить вам прайс-лист.';
    formError.hidden = false;
    return;
  }

  formError.hidden = true;

  const brandsSummary = pickedBrands.length ? pickedBrands.join(', ') : 'весь ассортимент ООО «ВК»';
  successSummary.innerHTML = `
    Спасибо, <strong>${escapeHtml(name)}</strong>! Мы подготовили ваш запрос на оптовый прайс-лист
    (объём ~<strong>${orderVal}</strong>, интересы: <strong>${escapeHtml(brandsSummary)}</strong>).
    Нажмите на кнопку ниже, чтобы отправить его напрямую менеджерам ООО «ВК», или напишите нам в Telegram.
  `;

  const bodyLines = [
    `Здравствуйте! Прошу прислать оптовый прайс-лист и данные для регистрации в личном кабинете.`,
    ``,
    `Имя / Компания: ${name}`,
    `Телефон: ${phone}`,
    `E-mail: ${email}`,
    city ? `Город / регион: ${city}` : '',
    `Ориентировочный объём заказа: ${orderVal}`,
    `Интересующие бренды: ${brandsSummary}`
  ].filter(Boolean).join('\n');

  mailtoLaunch.href = `mailto:info@vkltd.ru?subject=${encodeURIComponent('Запрос оптового прайс-листа — ' + name)}&body=${encodeURIComponent(bodyLines)}`;

  priceForm.hidden = true;
  requestSuccess.hidden = false;
  launchCandyConfetti(90);
});

resetFormBtn.addEventListener('click', () => {
  priceForm.reset();
  priceForm.hidden = false;
  requestSuccess.hidden = true;
});

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ==========================================================================
// Mobile Menu Toggle
// ==========================================================================
const burgerBtn = document.getElementById('burger-btn');
const mobileNav = document.getElementById('mobile-nav');

burgerBtn.addEventListener('click', () => {
  const isOpen = burgerBtn.getAttribute('aria-expanded') === 'true';
  burgerBtn.setAttribute('aria-expanded', String(!isOpen));
  mobileNav.hidden = isOpen;
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    burgerBtn.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  });
});

// ==========================================================================
// Toast Notification
// ==========================================================================
let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

// ==========================================================================
// Lightweight Candy Confetti Engine (Zero Dependencies!)
// ==========================================================================
const confettiCanvas = document.getElementById('confetti-canvas');
const ctx = confettiCanvas.getContext('2d');
let particles = [];
let animFrameId = null;

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const CONFETTI_COLORS = ['#FF4D79', '#FFD43B', '#22B8CF', '#74E354', '#845EF7', '#FF922B'];

function launchCandyConfetti(count = 65) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 6,
      vy: 3 + Math.random() * 5.5,
      size: 7 + Math.random() * 9,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * 360,
      vr: (Math.random() - 0.5) * 12,
      shape: Math.random() > 0.45 ? 'rect' : 'circle',
      life: 1
    });
  }

  if (!animFrameId) animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  particles = particles.filter((p) => p.y < confettiCanvas.height + 40 && p.life > 0.05);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.08;
    p.rotation += p.vr;
    if (p.y > confettiCanvas.height * 0.78) p.life -= 0.03;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.strokeStyle = '#1F1A38';
    ctx.lineWidth = 1.5;

    if (p.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
      ctx.strokeRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
    }
    ctx.restore();
  }

  if (particles.length > 0) {
    animFrameId = requestAnimationFrame(animateConfetti);
  } else {
    animFrameId = null;
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

document.getElementById('logo-confetti').addEventListener('click', () => {
  launchCandyConfetti(40);
});

document.getElementById('confetti-btn').addEventListener('click', () => {
  launchCandyConfetti(85);
  showToast('🎉 Ура! Сладкий салют от ООО «ВК»!');
});

// ==========================================================================
// Init
// ==========================================================================
renderCategories();
renderSpotlight();
renderBrands();
renderBrandCheckboxes();
updateTierCalculator();
