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
        heroSub: 'Официальный магазин Telegram Stars и цифровых активов с мгновенной доставкой.',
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
        newLotTitle: 'Новое объявление', antiSpamNote: 'Выберите категорию и официальную позицию (до 3 лотов).',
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
        heroSub: 'Official Telegram Stars and digital assets store with instant delivery.',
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
        newLotTitle: 'New Listing', antiSpamNote: 'Select a category and an official item (up to 3 active listings).',
        selCat: '1. Select category...', selItemFirst: '2. Select a category above first...',
        descPh: 'Delivery terms (e.g. Fast via Player ID)', qtyPh: 'Quantity (pcs)', pricePh: 'Price per 1 pc (₽)',
        confirmPubBtn: 'Review & Publish', gamesTitle: 'Gaming Worlds',
        gamesSub: 'Robux, Minecraft, Brawl Stars and PUBG Mobile with instant top-up.',
        catAll: 'All', totalPay: 'Total to pay', payBtn: 'Pay with Card', card: 'Card',
        sbpTitle: 'Top Up via SBP', sbpDesc: 'Enter an amount from 10 to 100,000 ₽ to generate an invoice.',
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
        id: 'n1', author: 'ZAVLERON', date: '30.12.2026',
        titleRu: 'Обновление ZAVLERON: See Live, Look!, Safe ID и Hello, world!',
        titleEn: 'ZAVLERON Update: See Live, Look!, Safe ID and Hello, world!',
        textRu: 'Платформа стала просторнее: добавлена живая лента новостей с реакциями и ответами, строгий выбор игровых позиций в Market и полный перевод интерфейса.',
        textEn: 'The platform is now more spacious: added a live news feed with reactions and replies, strict game item selection in Market, and full interface translation.',
        reactions: { fire: 14, heart: 9, like: 6 },
        comments: [{ author: '@Alex', text: 'Новый дизайн в стиле Apple выглядит очень чисто!', date: '30.12.2026' }]
    }
];

let activeGameFilter = 'all';
let modalContext = { type: '', id: '' };

function t(key) { return (i18nDict[savedLang] && i18nDict[savedLang][key]) || i18nDict.ru[key] || key; }
function isValidText(str) { return /[аеёиоуыэюяaeiouy]/i.test(str) && !/(.)\1{3,}/i.test(str); }
function generateCardDigits(username) {
    const hash = Math.abs(username.toLowerCase().split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 1024));
    return `5536 •••• •••• ${hash % 9000 + 1000}`;
}
function getSellerRating(sellerName) {
    const list = sellerReviews[(sellerName || '').toLowerCase()] || [];
    if (list.length === 0) return { avg: '5.0', count: 0 };
    return { avg: (list.reduce((acc, r) => acc + Number(r.stars), 0) / list.length).toFixed(1), count: list.length };
}
function applyLanguage(lang) {
    savedLang = lang;
    localStorage.setItem('zav_lang_v2', lang);
    document.getElementById('langBtn').textContent = lang.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        el.placeholder = t(el.getAttribute('data-i18n-ph'));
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
        localStorage.setItem('zav_theme_v13', document.body.classList.contains('dark') ? 'dark' : 'light');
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
            id: 'post_' + Date.now(), author: '@' + currentUser.username,
            date: new Date().toLocaleDateString('ru-RU'),
            titleRu: title, titleEn: title, textRu: text, textEn: text,
            reactions: { fire: 0, heart: 0, like: 0 }, comments: []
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

    document.getElementById('publishBtn').addEventListener('click', async () => {
        if (!currentUser) return alert('Safe ID required');
        const myLots = marketItems.filter(i => i.seller_name && i.seller_name.toLowerCase() === currentUser.username.toLowerCase());
        if (myLots.length >= 3) return alert(savedLang === 'ru' ? 'Лимит: максимум 3 активных объявления.' : 'Limit: maximum 3 active listings.');

        const now = Date.now();
        if (now - lastPostTimestamp < 60000) {
            const sec = Math.ceil((60000 - (now - lastPostTimestamp)) / 1000);
            return alert(savedLang === 'ru' ? `Защита от спама: подождите ${sec} сек.` : `Anti-spam: please wait ${sec}s.`);
        }

        const cat = document.getElementById('pCat').value;
        const title = document.getElementById('pPresetItem').value;
        const desc = document.getElementById('pDesc').value.trim();
        const qty = Number(document.getElementById('pQty').value) || 1;
        const price = Number(document.getElementById('pPrice').value);

        if (!cat || !title) return alert(savedLang === 'ru' ? 'Выберите категорию и товар из списка' : 'Select category and item');
        if (desc.length < 8 || desc.length > 80 || !isValidText(desc)) return alert(savedLang === 'ru' ? 'Укажите условия передачи (8–80 символов)' : 'Enter delivery terms (8–80 chars)');
        if (qty < 1 || qty > 100) return alert(savedLang === 'ru' ? 'Количество от 1 до 100 шт.' : 'Quantity 1 to 100 pcs');
        if (!price || price < 50 || price > 50000) return alert(savedLang === 'ru' ? 'Цена от 50 до 50 000 ₽' : 'Price 50 to 50,000 ₽');

        const confirmMsg = savedLang === 'ru'
            ? `Подтвердите размещение:\n\nКатегория: ${cat}\nТовар: ${title}\nКоличество: ${qty} шт.\nЦена: ${price.toLocaleString('ru-RU')} ₽`
            : `Confirm listing:\n\nCategory: ${cat}\nItem: ${title}\nQty: ${qty} pcs\nPrice: ${price.toLocaleString('en-US')} ₽`;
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
        alert(savedLang === 'ru' ? `Заявка на ${amount.toLocaleString('ru-RU')} ₽ создана для @${currentUser.username}.` : `Invoice for ${amount.toLocaleString('en-US')} ₽ created for @${currentUser.username}.`);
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
function renderNewsFeed() {
    const container = document.getElementById('newsFeedList');
    if (!container) return;
    container.innerHTML = '';

    const reactIcons = {
        fire: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C12 2 7 7.5 7 13a5 5 0 0 0 10 0c0-2-1-4-2-5.5 0 2-1.5 3-2.5 3 1-2.5 0-6.5-.5-8.5z"/></svg>`,
        heart: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
        like: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>`
    };

    newsPosts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'glass-panel-large';
        const userChoice = userPostReactions[post.id] || '';
        const pTitle = savedLang === 'en' ? (post.titleEn || post.titleRu) : post.titleRu;
        const pText = savedLang === 'en' ? (post.textEn || post.textRu) : post.textRu;

        const reactsHtml = ['fire', 'heart', 'like'].map(key => {
            const activeCls = userChoice === key ? 'reacted' : '';
            return `<button type="button" class="react-chip ${activeCls}" data-rkey="${key}">${reactIcons[key]} ${post.reactions[key] || 0}</button>`;
        }).join('');

        card.innerHTML = `
            <div class="news-post-head">
                <span class="news-post-author">${post.author}</span>
                <span class="news-post-date">${post.date}</span>
            </div>
            <div class="news-post-title">${pTitle}</div>
            <div class="news-post-text">${pText}</div>
            <div class="news-reactions-row">
                ${reactsHtml}
                <button type="button" class="react-chip open-news-comm" style="margin-left:auto;">💬 ${post.comments.length}</button>
            </div>
        `;

        card.querySelectorAll('.react-chip[data-rkey]').forEach(btn => {
            btn.addEventListener('click', () => {
                const chosen = btn.getAttribute('data-rkey');
                const prev = userPostReactions[post.id];
                if (prev === chosen) {
                    post.reactions[chosen] = Math.max(0, (post.reactions[chosen] || 1) - 1);
                    delete userPostReactions[post.id];
                } else {
                    if (prev) post.reactions[prev] = Math.max(0, (post.reactions[prev] || 1) - 1);
                    post.reactions[chosen] = (post.reactions[chosen] || 0) + 1;
                    userPostReactions[post.id] = chosen;
                }
                localStorage.setItem('zav_user_reacts_v1', JSON.stringify(userPostReactions));
                localStorage.setItem('zav_news_v2', JSON.stringify(newsPosts));
                renderNewsFeed();
            });
        });

        card.querySelector('.open-news-comm').addEventListener('click', () => openReviewsModal('news', post.id));
        container.appendChild(card);
    });
}

async function loadMarketFromCloud() {
    try {
        const data = await sbFetch('market_items?select=*&order=created_at.desc');
        if (data && data.length > 0) {
            marketItems = data;
            localStorage.setItem('zav_market_v13', JSON.stringify(marketItems));
        }
    } catch (e) {}
    renderMarket();
}

function deleteMarketItem(itemId) {
    if (!confirm(savedLang === 'ru' ? 'Снять это объявление с продажи?' : 'Remove this listing?')) return;
    marketItems = marketItems.filter(i => String(i.id) !== String(itemId));
    localStorage.setItem('zav_market_v13', JSON.stringify(marketItems));
    renderMarket();
    sbFetch(`market_items?id=eq.${itemId}`, { method: 'DELETE' }).catch(() => {});
}

function openReviewsModal(type, id) {
    modalContext = { type, id };
    const modal = document.getElementById('reviewsModal');
    const title = document.getElementById('modalSellerTitle');
    const list = document.getElementById('reviewsList');
    const starsSelect = document.getElementById('reviewStars');
    const formBlock = document.getElementById('reviewFormBlock');
    const input = document.getElementById('reviewTextInput');

    list.innerHTML = '';
    if (type === 'news') {
        const post = newsPosts.find(p => p.id === id);
        if (!post) return;
        title.textContent = savedLang === 'ru' ? `Комментарии (${post.comments.length})` : `Comments (${post.comments.length})`;
        starsSelect.style.display = 'none';
        formBlock.style.display = 'block';
        if (post.comments.length === 0) list.innerHTML = `<p class="panel-desc">${savedLang === 'ru' ? 'Пока нет комментариев.' : 'No comments yet.'}</p>`;
        post.comments.forEach(c => {
            const div = document.createElement('div');
            div.className = 'review-item';
            div.innerHTML = `<div class="review-item-head"><span>${c.author}</span><span>${c.date}</span></div><div>${c.text}</div><button type="button" class="reply-link">${t('replyBtn')}</button>`;
            div.querySelector('.reply-link').addEventListener('click', () => { input.value = `${c.author}, `; input.focus(); });
            list.appendChild(div);
        });
    } else {
        const r = getSellerRating(id);
        title.textContent = savedLang === 'ru' ? `Отзывы о @${id} (★ ${r.avg})` : `Reviews for @${id} (★ ${r.avg})`;
        starsSelect.style.display = 'block';
        const isSelf = currentUser && currentUser.username.toLowerCase() === id.toLowerCase();
        formBlock.style.display = isSelf ? 'none' : 'block';
        const items = sellerReviews[id.toLowerCase()] || [];
        if (items.length === 0) list.innerHTML = `<p class="panel-desc">${savedLang === 'ru' ? 'Пока нет отзывов.' : 'No reviews yet.'}</p>`;
        items.forEach(rev => {
            const div = document.createElement('div');
            div.className = 'review-item';
            div.innerHTML = `<div class="review-item-head"><span>@${rev.author} • ${'★'.repeat(rev.stars)}</span><span>${rev.date}</span></div><div>${rev.text}</div><button type="button" class="reply-link">${t('replyBtn')}</button>`;
            div.querySelector('.reply-link').addEventListener('click', () => { input.value = `@${rev.author}, `; input.focus(); });
            list.appendChild(div);
        });
    }
    modal.style.display = 'flex';
}

function renderShop() {
    const container = document.getElementById('shopCatalog');
    if (!container) return;
    container.innerHTML = '';
    officialShopItems.forEach(item => {
        container.appendChild(createProductCard({ title: item.title, cat: t('officialTag'), desc: t('instantDesc'), price: item.price }));
    });
}

function renderGames() {
    const container = document.getElementById('gamesCatalog');
    if (!container) return;
    container.innerHTML = '';
    const filtered = activeGameFilter === 'all' ? gamesItems : gamesItems.filter(item => item.cat === activeGameFilter);
    filtered.forEach(item => {
        container.appendChild(createProductCard({ title: item.title, cat: item.cat, desc: savedLang === 'en' ? item.descEn : item.descRu, price: item.price }));
    });
}

function renderMarket() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const maxPrice = Number(document.getElementById('maxPriceInput').value);
    const container = document.getElementById('marketCatalog');
    if (!container) return;
    container.innerHTML = '';

    const filtered = marketItems.filter(item => {
        const title = (item.title || '').toLowerCase();
        const cat = (item.category || '').toLowerCase();
        return (title.includes(query) || cat.includes(query)) && (!maxPrice || item.price <= maxPrice);
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="glass-panel-large"><p class="panel-desc" style="margin:0;">${t('emptyMarket')}</p></div>`;
        return;
    }

    filtered.forEach(item => {
        const isOwner = currentUser && item.seller_name && item.seller_name.toLowerCase() === currentUser.username.toLowerCase();
        const qtyUnit = savedLang === 'en' ? 'pcs' : 'шт.';
        const qtyBadge = item.qty ? ` • ${item.qty} ${qtyUnit}` : '';
        container.appendChild(createProductCard({ id: item.id, title: item.title, cat: item.category + qtyBadge, desc: item.description, price: item.price, seller: item.seller_name, isOwner }));
    });
}

function createProductCard(item) {
    const card = document.createElement('div');
    card.className = 'product';
    const actionHtml = item.isOwner
        ? `<button type="button" class="danger-btn remove-lot-btn">${t('removeLot')}</button>`
        : `<button type="button" class="apple-btn add-cart-btn">${t('addCart')}</button>`;
    const sellerRow = item.seller ? `<div class="seller-meta-row"><span>@${item.seller}</span><button type="button" class="rating-pill open-rev-btn">★ ${getSellerRating(item.seller).avg} (${getSellerRating(item.seller).count})</button></div>` : '';

    card.innerHTML = `<div><div class="tag">${item.cat}</div><div class="title">${item.title}</div><div class="desc">${item.desc}</div></div><div>${sellerRow}<div class="bottom-row"><span class="price">${item.price.toLocaleString('ru-RU')} ₽</span>${actionHtml}</div></div>`;

    if (item.seller) card.querySelector('.open-rev-btn').addEventListener('click', () => openReviewsModal('seller', item.seller));
    if (item.isOwner) {
        card.querySelector('.remove-lot-btn').addEventListener('click', () => deleteMarketItem(item.id));
    } else {
        card.querySelector('.add-cart-btn').addEventListener('click', () => {
            cart.push({ title: item.title, price: item.price });
            localStorage.setItem('zav_cart_v13', JSON.stringify(cart));
            updateCartUI();
        });
    }
    return card;
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const list = document.getElementById('cartList');
    const summary = document.getElementById('cartSummary');
    const totalEl = document.getElementById('cartTotal');

    badge.textContent = cart.length;
    list.innerHTML = '';
    if (cart.length === 0) {
        list.innerHTML = `<div class="glass-panel-large"><p class="panel-desc" style="margin:0;">${t('emptyCart')}</p></div>`;
        summary.style.display = 'none';
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `<div><div class="title" style="margin-bottom:2px; font-size:1.05rem;">${item.title}</div><div class="price" style="font-size:0.9rem; color:var(--subtext);">${item.price.toLocaleString('ru-RU')} ₽</div></div><button type="button" class="apple-btn-outline remove-btn">${t('removeItem')}</button>`;
        row.querySelector('.remove-btn').addEventListener('click', () => {
            cart.splice(index, 1);
            localStorage.setItem('zav_cart_v13', JSON.stringify(cart));
            updateCartUI();
        });
        list.appendChild(row);
    });
    totalEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
    summary.style.display = 'block';
}

function updateBalanceUI() {
    const bal = currentUser ? (currentUser.balance || 0) : 0;
    document.getElementById('balanceText').textContent = bal.toLocaleString('ru-RU') + ' ₽';
    const holder = document.getElementById('cardHolderText');
    const num = document.getElementById('cardNumberText');
    const profSub = document.getElementById('profCardSub');
    if (holder) holder.textContent = currentUser ? `@${currentUser.username}` : (savedLang === 'en' ? 'GUEST' : 'ГОСТЬ');
    if (num) num.textContent = currentUser ? (currentUser.cardNumber || generateCardDigits(currentUser.username)) : '5536 •••• •••• 0000';
    if (profSub) profSub.textContent = savedLang === 'en' ? `Balance: ${bal.toLocaleString('en-US')} ₽` : `Баланс: ${bal.toLocaleString('ru-RU')} ₽`;
}

function showProfile(user) {
    document.getElementById('displayUser').textContent = '@' + user.username;
    const r = getSellerRating(user.username);
    document.getElementById('displayRating').textContent = savedLang === 'en' ? `★ ${r.avg} • ${r.count} reviews • Safe ID` : `★ ${r.avg} • ${r.count} отзывов • Safe ID`;
    const img = document.getElementById('userAvatarImg');
    const letter = document.getElementById('userAvatarLetter');
    if (user.avatar) {
        img.src = user.avatar;
        img.style.display = 'block';
        letter.style.display = 'none';
    } else {
        img.style.display = 'none';
        letter.style.display = 'block';
        letter.textContent = user.username.charAt(0).toUpperCase();
    }
    document.getElementById('loginView').style.display = 'none';
    document.getElementById('userView').style.display = 'block';
}
