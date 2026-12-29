const SUPABASE_URL = 'https://' + 'egnirsatlslljejuljcr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_fmW8gZKNFdPAJjULg7JIMQ_konzZ_aI';

async function sbFetch(path, options = {}) {
    const headers = {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation',
        ...(options.headers || {})
    };
    const res = await fetch(SUPABASE_URL + '/rest/v1/' + path, { ...options, headers });
    if (!res.ok) throw new Error(await res.text());
    const text = await res.text();
    return text ? JSON.parse(text) : null;
}

const i18nDict = {
    ru: {
        cart: 'Корзина', heroTitle: 'Чистый обмен. Без лишнего.',
        heroSub: 'Официальный магазин Telegram Stars и цифровых активов с мгновенной доставкой по юзернейму.',
        choosePack: 'Выбрать пакет', goMarket: 'Открыть Market',
        featLive: 'Живая лента новостей, реакций и ответов', featLook: 'Персонализация тем и оттенков в один клик',
        featSafe: 'Защищенный вход без лишних разрешений', featLang: 'Мгновенный перевод RU / EN для всех',
        starsSub: 'Выберите номинал для моментального пополнения', newsTitle: 'Живая лента',
        newsSub: 'Новости платформы, анонсы и открытые обсуждения с реакциями и ответами.',
        newPostBtn: 'Создать публикацию', pubNewsTitle: 'Новая запись в See Live',
        postTitlePh: 'Заголовок новости', postTextPh: 'Поделитесь новостью с сообществом...',
        pubBtn: 'Опубликовать', cancelBtn: 'Отмена', marketTitle: 'Свободный обмен',
        marketSub: 'Проверенные лоты, реальные отзывы покупателей и защита каждой сделки.',
        placeBtn: 'Разместить лот', searchPh: 'Поиск по названию или игре...', maxPricePh: 'Макс. цена (₽)',
        newLotTitle: 'Новое объявление', antiSpamNote: 'Выберите категорию и официальную позицию (до 3 активных лотов на аккаунт).',
        selCat: '1. Выберите категорию...', selItemFirst: '2. Сначала выберите категорию выше...',
        descPh: 'Условия передачи (например: Быстро по ID)', qtyPh: 'Количество (шт.)', pricePh: 'Цена за 1 шт. (₽)',
        confirmPubBtn: 'Проверить и разместить', gamesTitle: 'Игровые миры',
        gamesSub: 'Robux, Minecraft, Brawl Stars и PUBG Mobile с мгновенным зачислением.',
        catAll: 'Все', totalPay: 'Итого к оплате', payBtn: 'Оплатить картой', card: 'Карта',
        sbpTitle: 'Пополнение через СБП', sbpDesc: 'Введите сумму от 10 до 100 000 ₽ для формирования счета.',
        sbpPh: 'Сумма пополнения (₽)', sbpBtn: 'Перейти к оплате СБП',
        safeDesc: 'Чистый и безопасный вход без лишних разрешений и посредников.',
        passPh: 'Пароль (минимум 6 символов)', loginBtn: 'Войти через Safe ID',
        actPhoto: 'Фото', actPass: 'Пароль', actExit: 'Выйти',
        changePassTitle: 'Смена пароля Safe ID', oldPassPh: 'Текущий пароль', newPassPh: 'Новый пароль (от 6 символов)',
        savePassBtn: 'Сохранить пароль', lookDesc: 'Настройка тем и акцентных цветов под себя в один клик:',
        modeBtn: 'Светлая / Темная', myLotsTitle: 'Мои объявления', myLotsSub: 'Управление лотами в Market',
        revTitle: 'Отзывы и рейтинг', revSub: 'Комментарии покупателей',
        commPh: 'Напишите комментарий...', sendBtn: 'Отправить',
        navShop: 'Магазин', navNews: 'Новости', navGames: 'Игры', navCard: 'Карта', navProf: 'Профиль',
        addCart: 'В корзину', removeLot: 'Снять', removeItem: 'Удалить', replyBtn: 'Ответить',
        officialTag: 'Официально', instantDesc: 'Мгновенная отправка по юзернейму.', emptyCart: 'Ваша корзина пуста.',
        emptyMarket: 'В Market пока нет активных объявлений.'
    },
    en: {
        cart: 'Cart', heroTitle: 'Pure Exchange. Nothing Extra.',
        heroSub: 'Official Telegram Stars and digital assets store with instant delivery by username.',
        choosePack: 'Choose Package', goMarket: 'Open Market',
        featLive: 'Live feed of news, reactions and replies', featLook: 'One-click theme and color customization',
        featSafe: 'Secure sign-in without extra permissions', featLang: 'Instant RU / EN translation for everyone',
        starsSub: 'Select an amount for instant top-up', newsTitle: 'Live Feed',
        newsSub: 'Platform news, announcements and open discussions with reactions and replies.',
        newPostBtn: 'Create Post', pubNewsTitle: 'New Post in See Live',
        postTitlePh: 'News headline', postTextPh: 'Share an update with the community...',
        pubBtn: 'Publish', cancelBtn: 'Cancel', marketTitle: 'Free P2P Exchange',
        marketSub: 'Verified listings, real buyer reviews and protection for every deal.',
        placeBtn: 'List Item', searchPh: 'Search by title or game...', maxPricePh: 'Max price (₽)',
        newLotTitle: 'New Listing', antiSpamNote: 'Select a category and an official item (up to 3 active listings per account).',
        selCat: '1. Select category...', selItemFirst: '2. Select a category above first...',
        descPh: 'Delivery terms (e.g. Fast via Player ID)', qtyPh: 'Quantity (pcs)', pricePh: 'Price per 1 pc (₽)',
        confirmPubBtn: 'Review & Publish', gamesTitle: 'Gaming Worlds',
        gamesSub: 'Robux, Minecraft, Brawl Stars and PUBG Mobile with instant top-up.',
        catAll: 'All', totalPay: 'Total to pay', payBtn: 'Pay with Card', card: 'Card',
        sbpTitle: 'Top Up via SBP', sbpDesc: 'Enter an amount from 10 to 100,000 ₽ to generate a payment invoice.',
        sbpPh: 'Top-up amount (₽)', sbpBtn: 'Proceed to SBP Payment',
        safeDesc: 'Clean and secure sign-in without extra permissions or middlemen.',
        passPh: 'Password (at least 6 characters)', loginBtn: 'Sign in with Safe ID',
        actPhoto: 'Photo', actPass: 'Password', actExit: 'Sign Out',
        changePassTitle: 'Change Safe ID Password', oldPassPh: 'Current password', newPassPh: 'New password (min 6 chars)',
        savePassBtn: 'Save Password', lookDesc: 'Customize themes and accent colors in one click:',
        modeBtn: 'Light / Dark', myLotsTitle: 'My Listings', myLotsSub: 'Manage your Market items',
        revTitle: 'Reviews & Rating', revSub: 'Buyer comments',
        commPh: 'Write a comment...', sendBtn: 'Send',
        navShop: 'Store', navNews: 'News', navGames: 'Games', navCard: 'Card', navProf: 'Profile',
        addCart: 'Add to Cart', removeLot: 'Remove', removeItem: 'Delete', replyBtn: 'Reply',
        officialTag: 'Official', instantDesc: 'Instant delivery by username.', emptyCart: 'Your cart is empty.',
        emptyMarket: 'No active listings in Market yet.'
    }
};

const presetCatalogByCategory = {
    'Telegram Stars': ['50 Telegram Stars', '100 Telegram Stars', '250 Telegram Stars', '500 Telegram Stars', '1 000 Telegram Stars'],
    'Roblox': ['400 Robux', '800 Robux', '1 700 Robux', 'Roblox Premium 450'],
    'Minecraft': ['Minecraft Java & Bedrock Edition', '1 720 Minecoins', '3 500 Minecoins'],
    'Brawl Stars': ['80 Гемов / Gems', '170 Гемов / Gems', '360 Гемов / Gems', 'Brawl Pass Plus'],
    'PUBG Mobile': ['325 UC', '660 UC', '1 800 UC', 'Royale Pass Pack']
};
const officialShopItems = [
    { id: 's1', title: '50 Telegram Stars', price: 78 },
    { id: 's2', title: '75 Telegram Stars', price: 117 },
    { id: 's3', title: '100 Telegram Stars', price: 155 },
    { id: 's4', title: '150 Telegram Stars', price: 232 },
    { id: 's5', title: '250 Telegram Stars', price: 387 },
    { id: 's6', title: '350 Telegram Stars', price: 549 },
    { id: 's7', title: '500 Telegram Stars', price: 779 },
    { id: 's8', title: '750 Telegram Stars', price: 1159 },
    { id: 's9', title: '1 000 Telegram Stars', price: 1549 }
];

const gamesItems = [
    { id: 'g1', title: '400 Robux', cat: 'Roblox', descRu: 'Зачисление по нику или геймпассу.', descEn: 'Top-up by username or gamepass.', price: 499 },
    { id: 'g2', title: '800 Robux', cat: 'Roblox', descRu: 'Зачисление по нику или геймпассу.', descEn: 'Top-up by username or gamepass.', price: 980 },
    { id: 'g3', title: 'Minecraft Java & Bedrock', cat: 'Minecraft', descRu: 'Лицензионный ключ активации.', descEn: 'Official license activation key.', price: 1890 },
    { id: 'g4', title: '1720 Minecoins', cat: 'Minecraft', descRu: 'Код пополнения для Minecraft Marketplace.', descEn: 'Redeem code for Minecraft Marketplace.', price: 790 },
    { id: 'g5', title: '80 Гемов / Gems', cat: 'Brawl Stars', descRu: 'Официальное пополнение по Supercell ID.', descEn: 'Official top-up via Supercell ID.', price: 479 },
    { id: 'g6', title: '170 Гемов / Gems', cat: 'Brawl Stars', descRu: 'Официальное пополнение по Supercell ID.', descEn: 'Official top-up via Supercell ID.', price: 949 },
    { id: 'g7', title: '325 UC', cat: 'PUBG Mobile', descRu: 'Мгновенная доставка по Player ID.', descEn: 'Instant delivery via Player ID.', price: 459 },
    { id: 'g8', title: '660 UC', cat: 'PUBG Mobile', descRu: 'Мгновенная доставка по Player ID.', descEn: 'Instant delivery via Player ID.', price: 899 }
];

let currentUser = JSON.parse(localStorage.getItem('zav_tg_user')) || null;
let savedAccounts = JSON.parse(localStorage.getItem('zav_accounts_v7')) || {};
let savedTheme = localStorage.getItem('zav_theme_v13') || 'light';
let savedAccent = localStorage.getItem('zav_accent_v2') || '#0071e3';
let savedLang = localStorage.getItem('zav_lang_v2') || 'ru';
let marketItems = JSON.parse(localStorage.getItem('zav_market_v13')) || [];
let sellerReviews = JSON.parse(localStorage.getItem('zav_reviews_v4')) || {};
let userPostReactions = JSON.parse(localStorage.getItem('zav_user_reacts_v1')) || {};
let cart = JSON.parse(localStorage.getItem('zav_cart_v13')) || [];
let lastPostTimestamp = Number(localStorage.getItem('zav_last_lot_ts')) || 0;

let newsPosts = JSON.parse(localStorage.getItem('zav_news_v2')) || [
    {
        id: 'n1',
        author: 'ZAVLERON',
        date: '30.12.2026',
        titleRu: 'Обновление ZAVLERON: See Live, Look!, Safe ID и Hello, world!',
        titleEn: 'ZAVLERON Update: See Live, Look!, Safe ID and Hello, world!',
        textRu: 'Платформа стала просторнее: добавлена живая лента новостей с реакциями и ответами, строгий выбор игровых позиций в Market и полный перевод интерфейса.',
        textEn: 'The platform is now more spacious: added a live news feed with reactions and replies, strict game item selection in Market, and full interface translation.',
        reactions: { fire: 14, heart: 9, like: 6 },
        comments: [
            { author: '@Alex', text: 'Новый дизайн в стиле Apple выглядит очень чисто!', date: '30.12.2026' }
        ]
    }
];

let activeGameFilter = 'all';
let modalContext = { type: '', id: '' };

function t(key) {
    return (i18nDict[savedLang] && i18nDict[savedLang][key]) || i18nDict.ru[key] || key;
}

function isValidText(str) {
    const hasVowels = /[аеёиоуыэюяaeiouy]/i.test(str);
    const hasRepeats = /(.)\1{3,}/i.test(str);
    return hasVowels && !hasRepeats;
}

function generateCardDigits(username) {
    const hash = Math.abs(username.toLowerCase().split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 1024));
    const last4 = String(hash % 9000 + 1000);
    return `5536 •••• •••• ${last4}`;
}

function getSellerRating(sellerName) {
    const key = (sellerName || '').toLowerCase();
    const list = sellerReviews[key] || [];
    if (list.length === 0) return { avg: '5.0', count: 0 };
    const sum = list.reduce((acc, r) => acc + Number(r.stars), 0);
    return { avg: (sum / list.length).toFixed(1), count: list.length };
}
function applyLanguage(lang) {
    savedLang = lang;
    localStorage.setItem('zav_lang_v2', lang);
    document.getElementById('langBtn').textContent = lang.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        el.placeholder = t(key);
    });
    renderShop();
    renderNewsFeed();
    renderGames();
    renderMarket();
    updateCartUI();
}

function applyAccent(color) {
    savedAccent = color;
    localStorage.setItem('zav_accent_v2', color);
    document.documentElement.style.setProperty('--accent', color);
}

function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.dock-item').forEach(b => b.classList.remove('active'));
    const target = document.getElementById('tab-' + tabName);
    const btn = document.querySelector(`.dock-item[data-tab="${tabName}"]`);
    if (target) target.classList.add('active');
    if (btn) btn.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', async () => {
    applyAccent(savedAccent);
    applyLanguage(savedLang);
    if (savedTheme === 'dark') document.body.classList.add('dark');

    if (currentUser) {
        try {
            const fresh = await sbFetch(`users?tg_id=eq.${currentUser.tg_id}&select=*`);
            if (fresh && fresh.length > 0) {
                currentUser.balance = fresh[0].balance;
                localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
            }
        } catch (e) {}
        showProfile(currentUser);
    }
    updateBalanceUI();
    await loadMarketFromCloud();

    const toggleTheme = () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem('zav_theme_v13', isDark ? 'dark' : 'light');
    };
    document.getElementById('themeBtn').addEventListener('click', toggleTheme);
    document.getElementById('lookModeBtn').addEventListener('click', toggleTheme);

    document.querySelectorAll('.swatch-btn').forEach(btn => {
        btn.addEventListener('click', () => applyAccent(btn.getAttribute('data-accent')));
    });

    const toggleLang = () => applyLanguage(savedLang === 'ru' ? 'en' : 'ru');
    document.getElementById('langBtn').addEventListener('click', toggleLang);
    document.getElementById('helloLangCard').addEventListener('click', toggleLang);

    document.querySelectorAll('.dock-item[data-tab], .glass-pill[data-tab], .tg-set-row[data-tab], .eco-card[data-tab], .apple-btn-glass[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    // Подгрузка списка товаров строго по выбранной игре
    const catSelect = document.getElementById('pCat');
    const presetSelect = document.getElementById('pPresetItem');
    catSelect.addEventListener('change', () => {
        const chosenCat = catSelect.value;
        presetSelect.innerHTML = '';
        if (!chosenCat || !presetCatalogByCategory[chosenCat]) {
            presetSelect.disabled = true;
            presetSelect.innerHTML = `<option value="">${t('selItemFirst')}</option>`;
            return;
        }
        presetSelect.disabled = false;
        presetCatalogByCategory[chosenCat].forEach(itemName => {
            const opt = document.createElement('option');
            opt.value = itemName;
            opt.textContent = itemName;
            presetSelect.appendChild(opt);
        });
    });
    // See Live: публикация поста
    document.getElementById('togglePostFormBtn').addEventListener('click', () => {
        if (!currentUser) return alert(savedLang === 'ru' ? 'Войдите через Safe ID в разделе «Профиль»' : 'Sign in with Safe ID in Profile first');
        const box = document.getElementById('newPostBox');
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });
    document.getElementById('cancelNewsBtn').addEventListener('click', () => {
        document.getElementById('newPostBox').style.display = 'none';
    });
    document.getElementById('publishNewsBtn').addEventListener('click', () => {
        if (!currentUser) return alert('Safe ID required');
        const title = document.getElementById('postTitleInput').value.trim();
        const text = document.getElementById('postTextInput').value.trim();
        if (title.length < 3 || text.length < 5) return alert(savedLang === 'ru' ? 'Заполните заголовок и текст поста' : 'Fill in headline and text');

        newsPosts.unshift({
            id: 'post_' + Date.now(),
            author: '@' + currentUser.username,
            date: new Date().toLocaleDateString('ru-RU'),
            titleRu: title, titleEn: title,
            textRu: text, textEn: text,
            reactions: { fire: 0, heart: 0, like: 0 },
            comments: []
        });
        localStorage.setItem('zav_news_v2', JSON.stringify(newsPosts));
        document.getElementById('postTitleInput').value = '';
        document.getElementById('postTextInput').value = '';
        document.getElementById('newPostBox').style.display = 'none';
        renderNewsFeed();
    });

    document.querySelectorAll('.cat-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            activeGameFilter = chip.getAttribute('data-game');
            renderGames();
        });
    });

    document.getElementById('searchInput').addEventListener('input', renderMarket);
    document.getElementById('maxPriceInput').addEventListener('input', renderMarket);

    document.getElementById('toggleSellFormBtn').addEventListener('click', () => {
        if (!currentUser) return alert(savedLang === 'ru' ? 'Сначала войдите в разделе «Профиль»' : 'Sign in in Profile first');
        const box = document.getElementById('sellFormBox');
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });
    document.getElementById('cancelSellBtn').addEventListener('click', () => {
        document.getElementById('sellFormBox').style.display = 'none';
    });

    // Размещение лота с антиспамом и окном подтверждения
    document.getElementById('publishBtn').addEventListener('click', async () => {
        if (!currentUser) return alert('Safe ID required');

        const myLots = marketItems.filter(i => i.seller_name && i.seller_name.toLowerCase() === currentUser.username.toLowerCase());
        if (myLots.length >= 3) {
            return alert(savedLang === 'ru' ? 'Лимит: максимум 3 активных объявления на один аккаунт.' : 'Limit: maximum 3 active listings per account.');
        }

        const now = Date.now();
        if (now - lastPostTimestamp < 60000) {
            const sec = Math.ceil((60000 - (now - lastPostTimestamp)) / 1000);
            return alert(savedLang === 'ru' ? `Защита от спама: подождите ${sec} сек. перед следующим объявлением.` : `Anti-spam: please wait ${sec}s before posting again.`);
        }

        const cat = document.getElementById('pCat').value;
        const title = document.getElementById('pPresetItem').value;
        const desc = document.getElementById('pDesc').value.trim();
        const qty = Number(document.getElementById('pQty').value) || 1;
        const price = Number(document.getElementById('pPrice').value);

        if (!cat || !title) return alert(savedLang === 'ru' ? 'Выберите категорию и товар из списка' : 'Select category and item from the list');
        if (desc.length < 8 || desc.length > 80 || !isValidText(desc)) {
            return alert(savedLang === 'ru' ? 'Укажите корректные условия передачи (от 8 до 80 символов)' : 'Enter valid delivery terms (8–80 chars)');
        }
        if (qty < 1 || qty > 100) return alert(savedLang === 'ru' ? 'Количество от 1 до 100 шт.' : 'Quantity from 1 to 100 pcs');
        if (!price || price < 50 || price > 50000) return alert(savedLang === 'ru' ? 'Цена от 50 до 50 000 ₽' : 'Price from 50 to 50,000 ₽');

        const confirmMsg = savedLang === 'ru'
            ? `Подтвердите размещение товара:\n\nКатегория: ${cat}\nТовар: ${title}\nКоличество: ${qty} шт.\nЦена: ${price.toLocaleString('ru-RU')} ₽ / шт.\nУсловия: ${desc}`
            : `Confirm listing details:\n\nCategory: ${cat}\nItem: ${title}\nQuantity: ${qty} pcs\nPrice: ${price.toLocaleString('ru-RU')} ₽ / pc\nTerms: ${desc}`;

        if (!confirm(confirmMsg)) return;

        lastPostTimestamp = now;
        localStorage.setItem('zav_last_lot_ts', String(now));

        const newItem = {
            id: 'item_' + now, seller_id: currentUser.tg_id, seller_name: currentUser.username,
            category: cat, title: title, description: desc, qty: qty, price: price
        };
        marketItems.unshift(newItem);
        localStorage.setItem('zav_market_v13', JSON.stringify(marketItems));
        renderMarket();

        sbFetch('market_items', {
            method: 'POST',
            body: JSON.stringify({
                seller_id: currentUser.tg_id, seller_name: currentUser.username,
                category: cat, title: `${title} (${qty} шт.)`, description: desc, price: price
            })
        }).catch(() => {});

        document.getElementById('pCat').value = '';
        document.getElementById('pPresetItem').innerHTML = `<option value="">${t('selItemFirst')}</option>`;
        document.getElementById('pPresetItem').disabled = true;
        document.getElementById('pDesc').value = '';
        document.getElementById('pQty').value = '';
        document.getElementById('pPrice').value = '';
        document.getElementById('sellFormBox').style.display = 'none';
    });
    const fileInput = document.getElementById('avatarFileInput');
    document.getElementById('avatarClickBox').addEventListener('click', () => fileInput.click());
    document.getElementById('changeAvatarBtn').addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file || !currentUser) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = 200; canvas.height = 200;
                canvas.getContext('2d').drawImage(img, 0, 0, 200, 200);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
                const key = currentUser.username.toLowerCase();
                currentUser.avatar = dataUrl;
                if (savedAccounts[key]) {
                    savedAccounts[key].user.avatar = dataUrl;
                    localStorage.setItem('zav_accounts_v7', JSON.stringify(savedAccounts));
                }
                localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
                showProfile(currentUser);
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    });

    document.getElementById('togglePassBoxBtn').addEventListener('click', () => {
        const box = document.getElementById('passChangeBox');
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });

    document.getElementById('changePassBtn').addEventListener('click', () => {
        if (!currentUser) return;
        const oldP = document.getElementById('oldPassInput').value.trim();
        const newP = document.getElementById('newPassInput').value.trim();
        const key = currentUser.username.toLowerCase();
        if (!savedAccounts[key] || savedAccounts[key].password !== oldP) return alert(savedLang === 'ru' ? 'Текущий пароль неверный' : 'Current password is incorrect');
        if (newP.length < 6) return alert(savedLang === 'ru' ? 'Минимум 6 символов' : 'Minimum 6 characters');
        savedAccounts[key].password = newP;
        localStorage.setItem('zav_accounts_v7', JSON.stringify(savedAccounts));
        document.getElementById('oldPassInput').value = '';
        document.getElementById('newPassInput').value = '';
        document.getElementById('passChangeBox').style.display = 'none';
        alert(savedLang === 'ru' ? 'Пароль обновлен!' : 'Password updated!');
    });

    document.getElementById('openMyReviewsBtn').addEventListener('click', () => {
        if (currentUser) openReviewsModal('seller', currentUser.username);
    });

    document.getElementById('closeReviewsBtn').addEventListener('click', () => {
        document.getElementById('reviewsModal').style.display = 'none';
    });

    document.getElementById('submitReviewBtn').addEventListener('click', () => {
        if (!currentUser) return alert(savedLang === 'ru' ? 'Войдите через Safe ID' : 'Sign in with Safe ID');
        const text = document.getElementById('reviewTextInput').value.trim();
        if (text.length < 3) return alert(savedLang === 'ru' ? 'Введите комментарий' : 'Enter a comment');

        if (modalContext.type === 'news') {
            const post = newsPosts.find(p => p.id === modalContext.id);
            if (post) {
                post.comments.push({ author: '@' + currentUser.username, text, date: new Date().toLocaleDateString('ru-RU') });
                localStorage.setItem('zav_news_v2', JSON.stringify(newsPosts));
                renderNewsFeed();
                openReviewsModal('news', post.id);
            }
        } else if (modalContext.type === 'seller') {
            const seller = modalContext.id;
            if (currentUser.username.toLowerCase() === seller.toLowerCase()) return alert(savedLang === 'ru' ? 'Нельзя оценить себя' : 'Cannot review yourself');
            const stars = Number(document.getElementById('reviewStars').value);
            const key = seller.toLowerCase();
            if (!sellerReviews[key]) sellerReviews[key] = [];
            sellerReviews[key].unshift({ author: currentUser.username, stars, text, date: new Date().toLocaleDateString('ru-RU') });
            localStorage.setItem('zav_reviews_v4', JSON.stringify(sellerReviews));
            renderMarket();
            openReviewsModal('seller', seller);
        }
        document.getElementById('reviewTextInput').value = '';
    });

    document.getElementById('addFundsBtn').addEventListener('click', () => {
        if (!currentUser) return alert(savedLang === 'ru' ? 'Сначала войдите в профиль' : 'Sign in first');
        const amount = Number(document.getElementById('customAmountInput').value);
        if (!amount || amount < 10 || amount > 100000) return alert(savedLang === 'ru' ? 'Сумма от 10 до 100 000 ₽' : 'Amount from 10 to 100,000 ₽');
        document.getElementById('customAmountInput').value = '';
        alert(savedLang === 'ru' ? `Заявка на ${amount.toLocaleString('ru-RU')} ₽ создана для @${currentUser.username}.` : `Top-up invoice for ${amount.toLocaleString('en-US')} ₽ created for @${currentUser.username}.`);
    });

    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (!currentUser) return alert(savedLang === 'ru' ? 'Войдите в профиль' : 'Sign in first');
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        const bal = currentUser.balance || 0;
        if (bal < total) return alert(savedLang === 'ru' ? `Недостаточно средств. Пополните на ${(total - bal).toLocaleString('ru-RU')} ₽` : `Insufficient funds. Top up ${(total - bal).toLocaleString('en-US')} ₽`);

        const recipient = prompt(savedLang === 'ru' ? 'Введите Telegram @username или игровой ID получателя:' : 'Enter recipient Telegram @username or Game ID:', '@' + currentUser.username);
        if (!recipient || recipient.trim().length < 3) return;

        currentUser.balance = bal - total;
        localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
        cart = [];
        localStorage.setItem('zav_cart_v13', JSON.stringify(cart));
        updateBalanceUI();
        updateCartUI();
        alert(savedLang === 'ru' ? `Заказ оплачен для ${recipient.trim()}!` : `Order paid for ${recipient.trim()}!`);
    });

    document.getElementById('loginBtn').addEventListener('click', () => {
        const rawNick = document.getElementById('userNameInput').value.trim().replace(/^@/, '');
        const pass = document.getElementById('userPassInput').value.trim();
        if (rawNick.length < 3 || !isValidText(rawNick)) return alert(savedLang === 'ru' ? 'Введите корректный @username' : 'Enter valid @username');
        if (pass.length < 6) return alert(savedLang === 'ru' ? 'Пароль от 6 символов' : 'Password min 6 chars');

        const key = rawNick.toLowerCase();
        if (savedAccounts[key]) {
            if (savedAccounts[key].password !== pass) return alert(savedLang === 'ru' ? 'Неверный пароль' : 'Wrong password');
            currentUser = savedAccounts[key].user;
        } else {
            const fakeId = Math.abs(key.split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0));
            const newUser = { tg_id: fakeId, username: rawNick, balance: 0, avatar: '', cardNumber: generateCardDigits(rawNick) };
            savedAccounts[key] = { password: pass, user: newUser };
            localStorage.setItem('zav_accounts_v7', JSON.stringify(savedAccounts));
            currentUser = newUser;
        }
        localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
        document.getElementById('userPassInput').value = '';
        showProfile(currentUser);
        updateBalanceUI();
        renderMarket();
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('zav_tg_user');
        currentUser = null;
        document.getElementById('loginView').style.display = 'block';
        document.getElementById('userView').style.display = 'none';
        updateBalanceUI();
        renderMarket();
    });
});
