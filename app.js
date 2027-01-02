const SB_URL = 'https://supabase.co';
const SB_KEY = 'sb_publishable_fmW8gZKNFdPAJjULg7JIMQ_konzZ_aI';

async function sb(path, opts = {}) {
    try {
        const res = await fetch(SB_URL + '/rest/v1/' + path, {
            ...opts,
            headers: {
                'apikey': SB_KEY,
                'Authorization': 'Bearer ' + SB_KEY,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation',
                ...(opts.headers || {})
            }
        });
        if (!res.ok) return null;
        const txt = await res.text();
        return txt ? JSON.parse(txt) : null;
    } catch { return null; }
}

async function hashPass(str) {
    try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('zav_' + str));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    } catch { return 'plain_' + str; }
}

const dict = {
    ru: {
        placeBtn: '+ Продать', newLotTitle: 'Новое объявление', selCat: '1. Выберите категорию...',
        selItemFirst: '2. Сначала выберите категорию...', qtyPh: 'Количество (шт.)', pricePh: 'Цена (₽)',
        confirmPubBtn: 'Разместить', cancelBtn: 'Отмена', catAll: 'Все', searchGamesPh: 'Поиск по товарам...',
        newPostBtn: '+ Пост', pubNewsTitle: 'Новая запись в News', postTitlePh: 'Заголовок',
        postTextPh: 'Текст новости...', pubBtn: 'Опубликовать', chatsTitle: 'Чаты', backBtn: 'Назад',
        profBtn: 'Профиль', msgPh: 'Сообщение...', cart: 'Корзина', totalPay: 'Итого', payBtn: 'Оплатить',
        sbpTitle: 'Пополнение через СБП', sbpDesc: 'Введите сумму от 10 до 100 000 ₽', sbpPh: 'Сумма (₽)',
        sbpBtn: 'Сформировать счет СБП', safeDesc: 'Вход по @username и личному паролю.',
        passPh: 'Пароль (минимум 6 символов)', loginBtn: 'Войти', setPhoto: 'Set Photo',
        editInfo: 'Edit Info', settingsBtn: 'Security', namePh: 'Имя', userPh: 'Новый @username',
        bioPh: 'О себе (Bio)...', savePassBtn: 'Сохранить', changePassTitle: 'Смена пароля',
        oldPassPh: 'Текущий пароль', newPassPh: 'Новый пароль (от 6 символов)',
        lookSub: 'Оформление, ночной режим и лента', actExit: 'Выйти', safeOutSub: 'Завершить сеанс Safe ID',
        commPh: 'Комментарий...', sendBtn: 'Отправить', navShop: 'Store', navNews: 'News',
        navChats: 'Чаты', navCard: 'Pay', navProf: 'Profile', delItem: 'Удалить',
        emptyCart: 'Корзина пуста.', emptyMkt: 'В этой категории пока нет лотов.'
    },
    en: {
        placeBtn: '+ Sell', newLotTitle: 'New Listing', selCat: '1. Select category...',
        selItemFirst: '2. Select category first...', qtyPh: 'Quantity (pcs)', pricePh: 'Price (₽)',
        confirmPubBtn: 'Publish', cancelBtn: 'Cancel', catAll: 'All', searchGamesPh: 'Search items...',
        newPostBtn: '+ Post', pubNewsTitle: 'New Post in News', postTitlePh: 'Headline',
        postTextPh: 'News text...', pubBtn: 'Publish', chatsTitle: 'Chats', backBtn: 'Back',
        profBtn: 'Profile', msgPh: 'Message...', cart: 'Cart', totalPay: 'Total', payBtn: 'Pay Now',
        sbpTitle: 'Top Up via SBP', sbpDesc: 'Enter amount from 10 to 100,000 ₽', sbpPh: 'Amount (₽)',
        sbpBtn: 'Create SBP Invoice', safeDesc: 'Sign in with @username and password.',
        passPh: 'Password (min 6 chars)', loginBtn: 'Sign In', setPhoto: 'Set Photo',
        editInfo: 'Edit Info', settingsBtn: 'Security', namePh: 'Display Name', userPh: 'New @username',
        bioPh: 'About you (Bio)...', savePassBtn: 'Save', changePassTitle: 'Change Password',
        oldPassPh: 'Current password', newPassPh: 'New password (min 6 chars)',
        lookSub: 'Themes, night mode and feed style', actExit: 'Log Out', safeOutSub: 'End Safe ID session',
        commPh: 'Comment...', sendBtn: 'Send', navShop: 'Store', navNews: 'News',
        navChats: 'Chats', navCard: 'Pay', navProf: 'Profile', delItem: 'Delete',
        emptyCart: 'Cart is empty.', emptyMkt: 'No listings in this category yet.'
    }
};

const gameIcons = {
    'Roblox': { bg: '#1c1c1e', grad: 'linear-gradient(135deg,#2b1055,#7597de)', svg: '<svg width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M5.164 0L.16 18.928 18.836 24 23.84 5.072 5.164 0zm8.747 15.354l-5.219-1.417 1.399-5.29 5.22 1.418-1.4 5.289z"/></svg>' },
    'Telegram': { bg: '#26a5e4', grad: 'linear-gradient(135deg,#0088cc,#38bdf8)', svg: '<svg width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/></svg>' },
    'Minecraft': { bg: '#52a535', grad: 'linear-gradient(135deg,#2d6a4f,#52b788)', svg: '<svg width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M4 4h16v16H4V4zm3 3v3h3V7H7zm7 0v3h3V7h-3zm-4 4v3H8v3h8v-3h-2v-3h-4z"/></svg>' },
    'Brawl Stars': { bg: '#f59e0b', grad: 'linear-gradient(135deg,#b45309,#f59e0b)', svg: '<svg width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M12 2C7.58 2 4 5.36 4 9.5c0 2.38 1.19 4.5 3 5.87V19c0 .55.45 1 1 1h8c.55 0 1-.45 1-1v-3.63c1.81-1.37 3-3.49 3-5.87C20 5.36 16.42 2 12 2z"/></svg>' },
    'PUBG Mobile': { bg: '#eab308', grad: 'linear-gradient(135deg,#3f3f46,#ca8a04)', svg: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.4"><rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="8.5" cy="12" r="2"/><circle cx="15.5" cy="12" r="2"/></svg>' },
    'Genshin': { bg: '#6366f1', grad: 'linear-gradient(135deg,#3b82f6,#93c5fd)', svg: '<svg width="13" height="13" viewBox="0 0 24 24" fill="white"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"/></svg>' },
    'Spotify': { bg: '#1db954', grad: 'linear-gradient(135deg,#064e3b,#1db954)', svg: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round"><path d="M5 9c4.5-1.5 10-1 14 1"/><path d="M6.5 13c3.5-1 8-.7 11 .8"/><path d="M8 16.5c2.5-.7 5.5-.5 8 .6"/></svg>' },
    'Steam': { bg: '#171a21', grad: 'linear-gradient(135deg,#0f172a,#1e3a8a)', svg: '<svg width="13" height="13" viewBox="0 0 24 24" fill="white"><circle cx="15" cy="9" r="4"/><path d="M4 15l5 2a3 3 0 1 0 3-3l-2-5"/></svg>' }
};
const presets = {
    'Roblox': ['Roblox Gift Card на 10$', '400 Robux', '800 Robux', '1 700 Robux'],
    'Telegram': ['100 Telegram Stars', '500 Telegram Stars', 'Telegram Premium 3 мес.'],
    'Minecraft': ['Minecraft Java Edition (Лицензия)', '1 720 Minecoins'],
    'Brawl Stars': ['80 Гемов / Gems', '170 Гемов / Gems', 'Brawl Pass Plus'],
    'PUBG Mobile': ['325 UC', '660 UC', '1 800 UC'],
    'Genshin': ['6480 кристаллов Genshin Impact', 'Благословение полой луны'],
    'Spotify': ['Spotify Premium на 3 месяца', 'Spotify Individual 1 мес.'],
    'Steam': ['Пополнение Steam 500 ₽', 'Пополнение Steam 1 000 ₽']
};

const defaultLots = [
    { id: 'd1', seller: 'ZAVLERON', time: '2 мин. назад', cat: 'Telegram', title: '100 Telegram Stars', img: 'https://unsplash.com', qty: 99, price: 155, fake: false },
    { id: 'd2', seller: 'ZAVLERON', time: '5 мин. назад', cat: 'Telegram', title: '500 Telegram Stars', img: 'https://unsplash.com', qty: 99, price: 779, fake: false },
    { id: 'd3', seller: 'ZAVLERON', time: '10 мин. назад', cat: 'Roblox', title: '400 Robux', img: 'https://unsplash.com', qty: 50, price: 499, fake: false },
    { id: 'd4', seller: 'ZAVLERON', time: '15 мин. назад', cat: 'Roblox', title: 'Roblox Gift Card на 10$', img: 'https://unsplash.com', qty: 25, price: 599, fake: false },
    { id: 'd5', seller: 'ZAVLERON', time: '20 мин. назад', cat: 'Minecraft', title: 'Minecraft Java Edition (Лицензия)', img: 'https://unsplash.com', qty: 18, price: 1199, fake: false },
    { id: 'd6', seller: 'ZAVLERON', time: '30 мин. назад', cat: 'Minecraft', title: '1 720 Minecoins', img: 'https://unsplash.com', qty: 45, price: 790, fake: false },
    { id: 'd7', seller: 'ZAVLERON', time: '40 мин. назад', cat: 'Brawl Stars', title: '170 Гемов / Gems', img: 'https://unsplash.com', qty: 30, price: 949, fake: false },
    { id: 'd8', seller: 'ZAVLERON', time: '45 мин. назад', cat: 'Brawl Stars', title: 'Brawl Pass Plus', img: 'https://unsplash.com', qty: 20, price: 1190, fake: false },
    { id: 'd9', seller: 'ZAVLERON', time: '1 ч. назад', cat:: 'PUBG Mobile', title: '660 UC', img: 'https://unsplash.com', qty: 35, price: 899, fake: false },
    { id: 'd10', seller: 'ZAVLERON', time: '1 ч. назад', cat: 'PUBG Mobile', title: '1 800 UC', img: 'https://unsplash.com', qty: 20, price: 2290, fake: false },
    { id: 'd11', seller: 'ZAVLERON', time: '2 ч. назад', cat: 'Genshin', title: '6480 кристаллов Genshin Impact', img: 'https://unsplash.com', qty: 14, price: 4999, fake: false },
    { id: 'd12', seller: 'ZAVLERON', time: '2 ч. назад', cat: 'Spotify', title: 'Spotify Premium на 3 месяца', img: 'https://unsplash.com', qty: 40, price: 499, fake: false },
    { id: 'd13', seller: 'ZAVLERON', time: '3 ч. назад', cat: 'Steam', title: 'Пополнение Steam 500 ₽', img: 'https://unsplash.com', qty: 50, price: 549, fake: false },
    { id: 'd14', seller: 'ZAVLERON', time: '3 ч. назад', cat: 'Steam', title: 'Пополнение Steam 1 000 ₽', img: 'https://unsplash.com', qty: 40, price: 1089, fake: false }
];

const ADMINS = ['Baldwin_9', 'More_gyd', 'zavleron'];
const STORE_KEYS = { user: 'ZAVLERON_CORE_USER', accs: 'ZAVLERON_CORE_ACCS', posts: 'ZAVLERON_CORE_POSTS', mkt: 'ZAVLERON_CORE_MKT', pop: 'ZAVLERON_CORE_POP' };

let user = JSON.parse(localStorage.getItem(STORE_KEYS.user)) || null;
let accounts = JSON.parse(localStorage.getItem(STORE_KEYS.accs)) || {};
let theme = localStorage.getItem('ZAVLERON_THEME') || 'light';
let accent = localStorage.getItem('ZAVLERON_ACCENT') || '#0071e3';
let newsStyle = localStorage.getItem('ZAVLERON_NSTYLE') || 'large';
let lang = localStorage.getItem('ZAVLERON_LANG') || 'ru';
let market = JSON.parse(localStorage.getItem(STORE_KEYS.mkt)) || defaultLots;
let catPopularity = JSON.parse(localStorage.getItem(STORE_KEYS.pop)) || { 'Roblox': 15, 'Genshin': 12, 'Spotify': 10, 'Minecraft': 9, 'Telegram': 8, 'Brawl Stars': 6, 'PUBG Mobile': 5, 'Steam': 4 };
let reviews = JSON.parse(localStorage.getItem('ZAVLERON_REVS')) || {};
let reacts = JSON.parse(localStorage.getItem('ZAVLERON_REACTS')) || {};
let cart = JSON.parse(localStorage.getItem('ZAVLERON_CART')) || [];
let posts = JSON.parse(localStorage.getItem(STORE_KEYS.posts)) || [
    { id: 'p1', author: '@ZAVLERON', date: 'Сегодня', title: 'Добро пожаловать в ZAVLERON', text: 'Официальная лента обновлений проекта. Покупайте игры и Telegram Stars, общайтесь с продавцами в чатах до оплаты.', r: { fire: 15, heart: 9, like: 6 }, c: [] }
];

let homeCat = 'all', activePeer = '', modalCtx = { type: '', id: '' }, pendingSbp = 0, chatPoll = null, scrollTimer = null;
const tr = k => (dict[lang] && dict[lang][k]) || dict.ru[k] || k;
const isAdmin = u => u && ADMINS.includes(u.name.toLowerCase());
const canPostNews = u => isAdmin(u);

function saveUser() {
    if (!user) return;
    accounts[user.name.toLowerCase()].u = user;
    try {
        localStorage.setItem(STORE_KEYS.accs, JSON.stringify(accounts));
        localStorage.setItem(STORE_KEYS.user, JSON.stringify(user));
    } catch {}
    sb('zav_users?username=eq.' + encodeURIComponent(user.name.toLowerCase()), {
        method: 'PATCH',
        body: JSON.stringify({ display_name: user.displayName, bio: user.bio, avatar: user.ava, balance: user.bal, premium: user.premium })
    });
}

async function syncCloudData() {
    const remoteLots = await sb('zav_lots?order=created_at.desc&limit=80');
    if (remoteLots && remoteLots.length) {
        const mapped = remoteLots.map(r => ({
            id: r.id, seller: r.seller, time: 'Недавно', cat: r.category,
            title: r.title, img: r.description || '', qty: r.qty || 1, price: Number(r.price) || 0, fake: !!r.is_fake
        }));
        market = [...mapped, ...defaultLots];
        localStorage.setItem(STORE_KEYS.mkt, JSON.stringify(market));
        drawShop();
    }
    const remotePosts = await sb('zav_posts?order=created_at.desc&limit=50');
    if (remotePosts && remotePosts.length) {
        posts = remotePosts.map(p => ({
            id: p.id, author: p.author,
            date: p.created_at ? new Date(p.created_at).toLocaleDateString('ru-RU') : 'Сегодня',
            title: p.title, text: p.body,
            r: { fire: p.fire || 0, heart: p.heart || 0, like: p.likes || 0 },
            c: Array.isArray(p.comments) ? p.comments : []
        }));
        localStorage.setItem(STORE_KEYS.posts, JSON.stringify(posts));
        drawNews();
    }
}
function renderCategories() {
    const bar = document.getElementById('homeCategories');
    const floatAll = document.getElementById('floatAllBtn');
    if (!bar) return;
    bar.innerHTML = '';
    if (floatAll) {
        floatAll.classList.toggle('active', homeCat === 'all');
        floatAll.onclick = () => { homeCat = 'all'; renderCategories(); drawShop(); };
    }
    const sorted = Object.keys(gameIcons).sort((a, b) => (catPopularity[b] || 0) - (catPopularity[a] || 0));
    sorted.forEach((cat, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'game-pill' + (homeCat === cat ? ' active' : '');
        const ic = gameIcons[cat];
        const rank = idx < 3 ? `<span class="pop-tag">#${idx + 1}</span>` : '';
        btn.innerHTML = `<span class="g-ico" style="background:${ic.bg};">${ic.svg}</span><span>${cat}</span>${rank}`;
        btn.onclick = () => {
            homeCat = cat;
            catPopularity[cat] = (catPopularity[cat] || 0) + 1;
            localStorage.setItem(STORE_KEYS.pop, JSON.stringify(catPopularity));
            renderCategories();
            drawShop();
        };
        bar.appendChild(btn);
    });
    bar.onscroll = () => {
        if (!floatAll) return;
        floatAll.classList.add('hidden');
        if (scrollTimer) clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => floatAll.classList.remove('hidden'), 650);
    };
}

function updateThemeIcon() {
    const isDark = document.body.classList.contains('dark');
    document.getElementById('themeBtn').innerHTML = isDark
        ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

function setLang(l) {
    lang = l; localStorage.setItem('ZAVLERON_LANG', l);
    document.getElementById('langBtn').textContent = l.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = tr(el.dataset.i18n));
    document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = tr(el.dataset.i18nPh));
    renderCategories(); drawShop(); drawNews(); drawChats(); drawCart(); drawCard();
}

function goTab(name) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const tEl = document.getElementById('tab-' + name);
    const bEl = document.querySelector(`.tab-btn[data-tab="${name}"]`);
    if (tEl) tEl.classList.add('active');
    if (bEl) bEl.classList.add('active');
    if (name === 'chats') drawChats();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.style.setProperty('--accent', accent);
    if (theme === 'dark') document.body.classList.add('dark');
    updateThemeIcon(); setLang(lang);
    if (user) showProf();
    syncCloudData();

    const flipTheme = () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('ZAVLERON_THEME', document.body.classList.contains('dark') ? 'dark' : 'light');
        updateThemeIcon();
    };
    document.getElementById('themeBtn').onclick = flipTheme;
    document.getElementById('lookModeBtn').onclick = flipTheme;

    document.querySelectorAll('.sw').forEach(b => b.onclick = () => {
        accent = b.dataset.accent; localStorage.setItem('ZAVLERON_ACCENT', accent);
        document.documentElement.style.setProperty('--accent', accent);
    });
    document.getElementById('langBtn').onclick = () => setLang(lang === 'ru' ? 'en' : 'ru');
    document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => goTab(b.dataset.tab));
    document.getElementById('homeSearchInput').oninput = drawShop;

    const catSel = document.getElementById('pCat'), itemSel = document.getElementById('pPresetItem');
    catSel.onchange = () => {
        itemSel.innerHTML = '';
        if (!presets[catSel.value]) { itemSel.disabled = true; itemSel.innerHTML = `<option value="">${tr('selItemFirst')}</option>`; return; }
        itemSel.disabled = false;
        presets[catSel.value].forEach(n => { const o = document.createElement('option'); o.value = o.textContent = n; itemSel.appendChild(o); });
    };
    document.getElementById('toggleSellFormBtn').onclick = () => {
        if (!user) return alert('Войдите в профиль');
        const b = document.getElementById('sellFormBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none';
    };
    document.getElementById('cancelSellBtn').onclick = () => document.getElementById('sellFormBox').style.display = 'none';
    document.getElementById('publishBtn').onclick = async () => {
        if (!user) return;
        const cat = catSel.value;
        const customT = document.getElementById('pCustomTitle').value.trim();
        const title = customT || itemSel.value;
        const imgUrl = document.getElementById('pImgInput').value.trim();
        const qty = Number(document.getElementById('pQty').value) || 1, price = Number(document.getElementById('pPrice').value);
        if (!cat || !title || !price) return alert('Выберите категорию, название и цену');
        const mid = 'm' + Date.now();
        market.unshift({ id: mid, seller: user.name, time: 'Только что', cat, title, img: imgUrl, qty, price, fake: false });
        catPopularity[cat] = (catPopularity[cat] || 0) + 2;
        localStorage.setItem(STORE_KEYS.mkt, JSON.stringify(market));
        localStorage.setItem(STORE_KEYS.pop, JSON.stringify(catPopularity));
        await sb('zav_lots', { method: 'POST', body: JSON.stringify({ id: mid, seller: user.name, category: cat, title, description: imgUrl, qty, price, is_fake: false }) });
        document.getElementById('pCustomTitle').value = ''; document.getElementById('pImgInput').value = '';
        document.getElementById('sellFormBox').style.display = 'none';
        renderCategories(); drawShop(); renderAdmin();
    };

    document.getElementById('togglePostFormBtn').onclick = () => {
        if (!canPostNews(user)) return;
        const b = document.getElementById('newPostBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none';
    };
    document.getElementById('cancelNewsBtn').onclick = () => document.getElementById('newPostBox').style.display = 'none';
    document.getElementById('publishNewsBtn').onclick = async () => {
        if (!canPostNews(user)) return;
        const title = document.getElementById('postTitleInput').value.trim(), text = document.getElementById('postTextInput').value.trim();
        if (title.length < 3 || text.length < 5) return;
        const pid = 'p' + Date.now();
        posts.unshift({ id: pid, author: '@' + user.name, date: 'Сегодня', title, text, r: { fire: 0, heart: 0, like: 0 }, c: [] });
        localStorage.setItem(STORE_KEYS.posts, JSON.stringify(posts));
        await sb('zav_posts', { method: 'POST', body: JSON.stringify({ id: pid, author: '@' + user.name, title, body: text, fire: 0, heart: 0, likes: 0, comments: [] }) });
        document.getElementById('postTitleInput').value = ''; document.getElementById('postTextInput').value = '';
        document.getElementById('newPostBox').style.display = 'none'; drawNews();
    };
    document.getElementById('backToChatsBtn').onclick = () => {
        if (chatPoll) clearInterval(chatPoll);
        document.getElementById('chatDialogView').style.display = 'none';
        document.getElementById('chatsListView').style.display = 'block';
        drawChats();
    };
    document.getElementById('viewPeerProfileBtn').onclick = () => { if (activePeer && activePeer !== 'Support') openPeerModal(activePeer); };
    const sendMsg = async () => {
        const inp = document.getElementById('chatMsgInput'), txt = inp.value.trim();
        if (!txt || !activePeer) return;
        if (!user) return alert('Войдите в профиль');
        if (activePeer.toLowerCase() === user.name.toLowerCase()) return alert('Нельзя писать самому себе');
        const room = activePeer === 'Support' ? 'support_' + user.name.toLowerCase() : [user.name.toLowerCase(), activePeer.toLowerCase()].sort().join('_');
        inp.value = '';
        await sb('zav_messages', { method: 'POST', body: JSON.stringify({ room, sender: user.name, text: txt }) });
        if (activePeer === 'Support') {
            await sb('zav_messages', { method: 'POST', body: JSON.stringify({ room, sender: 'Support', text: 'Оператор принял обращение и скоро ответит вам.' }) });
        }
        openDialog(activePeer);
    };
    document.getElementById('sendChatMsgBtn').onclick = sendMsg;
    document.getElementById('chatMsgInput').onkeydown = e => { if (e.key === 'Enter') sendMsg(); };

    document.getElementById('createSbpInvoiceBtn').onclick = () => {
        if (!user) return alert('Сначала войдите в профиль');
        const v = Number(document.getElementById('customAmountInput').value);
        if (!v || v < 10 || v > 100000) return alert('Сумма от 10 до 100 000 ₽');
        pendingSbp = v;
        document.getElementById('sbpInvoiceSum').textContent = v.toLocaleString('ru-RU') + ' ₽';
        document.getElementById('sbpInvoiceBank').textContent = 'Банк: ' + document.getElementById('sbpBankSelect').value;
        document.getElementById('sbpStep1').style.display = 'none'; document.getElementById('sbpStep2').style.display = 'block';
    };
    document.getElementById('cancelSbpBtn').onclick = () => { pendingSbp = 0; document.getElementById('sbpStep2').style.display = 'none'; document.getElementById('sbpStep1').style.display = 'block'; };
    document.getElementById('confirmSbpPaidBtn').onclick = () => {
        if (!user || !pendingSbp) return;
        user.bal = (user.bal || 0) + pendingSbp; saveUser();
        pendingSbp = 0; document.getElementById('customAmountInput').value = '';
        document.getElementById('sbpStep2').style.display = 'none'; document.getElementById('sbpStep1').style.display = 'block';
        drawCard(); alert('Оплата подтверждена! Баланс пополнен.');
    };

    document.getElementById('checkoutBtn').onclick = () => {
        if (!user) return alert('Войдите в профиль');
        const tot = cart.reduce((s, x) => s + x.price, 0);
        if ((user.bal || 0) < tot) return alert('Недостаточно средств на Pay');
        user.bal -= tot; saveUser(); cart = []; localStorage.setItem('ZAVLERON_CART', '[]');
        drawCard(); drawCart(); alert('Заказ оплачен!');
    };

    const fIn = document.getElementById('avatarFileInput');
    document.getElementById('avatarClickBox').onclick = () => fIn.click();
    document.getElementById('changeAvatarBtn').onclick = () => fIn.click();
    fIn.onchange = e => {
        const file = e.target.files[0]; if (!file || !user) return;
        const rd = new FileReader();
        rd.onload = ev => {
            const img = new Image();
            img.onload = () => {
                const cv = document.createElement('canvas'); cv.width = 140; cv.height = 140;
                cv.getContext('2d').drawImage(img, 0, 0, 140, 140);
                user.ava = cv.toDataURL('image/jpeg', 0.78); saveUser(); showProf();
            };
            img.src = ev.target.result;
        };
        rd.readAsDataURL(file);
    };

    document.getElementById('toggleEditBtn').onclick = () => {
        const b = document.getElementById('editInfoBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none';
        if (user && b.style.display === 'block') { document.getElementById('editNameInput').value = user.displayName || user.name; document.getElementById('editUserInput').value = user.name; document.getElementById('bioInput').value = user.bio || ''; }
    };
    document.getElementById('saveBioBtn').onclick = () => {
        if (!user) return;
        const oldK = user.name.toLowerCase(), newNick = document.getElementById('editUserInput').value.trim().replace(/^@/, '') || user.name;
        const newName = document.getElementById('editNameInput').value.trim() || newNick, newBio = document.getElementById('bioInput').value.trim() || 'ZAVLERON Member';
        const newK = newNick.toLowerCase();
        if (newK !== oldK && accounts[newK]) return alert('Этот @username уже занят');
        const acc = accounts[oldK]; delete accounts[oldK];
        user.name = newNick; user.displayName = newName; user.bio = newBio; acc.u = user; accounts[newK] = acc;
        saveUser(); document.getElementById('editInfoBox').style.display = 'none'; showProf(); drawCard();
    };
    document.getElementById('togglePassBoxBtn').onclick = () => { const b = document.getElementById('passChangeBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; };
    document.getElementById('changePassBtn').onclick = async () => {
        const oldP = document.getElementById('oldPassInput').value.trim(), newP = document.getElementById('newPassInput').value.trim(), k = user.name.toLowerCase();
        const oldH = await hashPass(oldP);
        if (!accounts[k] || (accounts[k].p !== oldH && accounts[k].p !== oldP)) return alert('Неверный текущий пароль!');
        if (newP.length < 6) return alert('Минимум 6 символов');
        const newH = await hashPass(newP);
        accounts[k].p = newH; localStorage.setItem(STORE_KEYS.accs, JSON.stringify(accounts));
        await sb('zav_users?username=eq.' + encodeURIComponent(k), { method: 'PATCH', body: JSON.stringify({ password: newH }) });
        document.getElementById('oldPassInput').value = ''; document.getElementById('newPassInput').value = '';
        document.getElementById('passChangeBox').style.display = 'none'; alert('Пароль успешно изменен и защищен!');
    };

    document.getElementById('toggleVerifyPanelBtn').onclick = () => {
        const b = document.getElementById('verifyPortalBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none';
        if (user) {
            document.getElementById('verifyPortalDesc').textContent = user.verified ? 'Аккаунт подтвержден ✓' : (user.verifyPending ? 'Заявка на рассмотрении модератора.' : 'Заполните форму для получения синей галочки ✓');
            document.getElementById('verifyFormFields').style.display = (user.verified || user.verifyPending) ? 'none' : 'block';
        }
    };
    document.getElementById('submitVerifyBtn').onclick = () => {
        if (!user) return;
        const link = document.getElementById('verifyLinkInput').value.trim();
        if (link.length < 3) return alert('Укажите ссылку на Telegram или портфолио');
        user.verifyPending = true; user.verifyType = document.getElementById('verifyTypeSelect').value; user.verifyLink = link;
        saveUser(); document.getElementById('verifyFormFields').style.display = 'none';
        document.getElementById('verifyPortalDesc').textContent = 'Заявка отправлена в Verification Portal!'; showProf(); renderAdmin();
    };

    document.getElementById('toggleLookPanelBtn').onclick = () => { const b = document.getElementById('lookSettingsPanel'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; };
    document.getElementById('newsStyleCompactBtn').onclick = () => { newsStyle = 'compact'; localStorage.setItem('ZAVLERON_NSTYLE', 'compact'); drawNews(); };
    document.getElementById('newsStyleLargeBtn').onclick = () => { newsStyle = 'large'; localStorage.setItem('ZAVLERON_NSTYLE', 'large'); drawNews(); };

    document.getElementById('buyPremiumBtn').onclick = () => {
        if (!user) return;
        if (user.premium) return alert('ZAVLERON Premium уже активен ⭐');
        user.premium = true; saveUser(); showProf(); alert('ZAVLERON Premium подключен ⭐');
    };
    document.getElementById('toggleAdminPanelBtn').onclick = () => { const b = document.getElementById('adminPanelBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; renderAdmin(); };

    document.getElementById('openMyReviewsBtn').onclick = () => openModal('seller', user.name);
    document.getElementById('closeReviewsBtn').onclick = () => document.getElementById('reviewsModal').style.display = 'none';
    document.getElementById('submitReviewBtn').onclick = async () => {
        if (!user) return alert('Войдите в профиль');
        const txt = document.getElementById('reviewTextInput').value.trim(); if (!txt) return;
        if (modalCtx.type === 'news') {
            const p = posts.find(x => x.id === modalCtx.id);
            p.c.push({ a: '@' + user.name, t: txt }); localStorage.setItem(STORE_KEYS.posts, JSON.stringify(posts));
            await sb('zav_posts?id=eq.' + encodeURIComponent(p.id), { method: 'PATCH', body: JSON.stringify({ comments: p.c }) });
            drawNews(); openModal('news', p.id);
        } else {
            if (modalCtx.id.toLowerCase() === user.name.toLowerCase()) return alert('Нельзя оставить отзыв самому себе');
            const k = modalCtx.id.toLowerCase(); if (!reviews[k]) reviews[k] = [];
            reviews[k].unshift({ a: user.name, s: Number(document.getElementById('reviewStars').value), t: txt });
            localStorage.setItem('ZAVLERON_REVS', JSON.stringify(reviews)); drawShop(); openModal('seller', modalCtx.id);
        }
        document.getElementById('reviewTextInput').value = '';
    };

    document.getElementById('closePeerModalBtn').onclick = () => document.getElementById('peerProfileModal').style.display = 'none';
    document.getElementById('peerWriteMsgBtn').onclick = () => { document.getElementById('peerProfileModal').style.display = 'none'; if (activePeer) { goTab('chats'); openDialog(activePeer); } };
    document.getElementById('peerReviewsBtn').onclick = () => { document.getElementById('peerProfileModal').style.display = 'none'; if (activePeer) openModal('seller', activePeer); };
    document.getElementById('loginBtn').onclick = async () => {
        const n = document.getElementById('userNameInput').value.trim().replace(/^@/, ''), p = document.getElementById('userPassInput').value.trim();
        if (n.length < 3 || p.length < 6) return alert('Логин от 3 символов, пароль от 6 символов');
        const k = n.toLowerCase(), h = await hashPass(p);
        const remote = await sb('zav_users?username=eq.' + encodeURIComponent(k));
        if (remote && remote.length) {
            if (remote[0].password !== h && remote[0].password !== p) return alert('Неверный пароль от этого аккаунта!');
            user = { name: remote[0].username, displayName: remote[0].display_name || n, bio: remote[0].bio || 'ZAVLERON Member', bal: Number(remote[0].balance) || 0, ava: remote[0].avatar || '', premium: !!remote[0].premium, verified: false, verifyPending: false, card: remote[0].card_num || ('5536 •••• •••• ' + Math.floor(1000 + Math.random() * 9000)) };
            accounts[k] = { p: h, u: user };
        } else if (accounts[k]) {
            if (accounts[k].p !== h && accounts[k].p !== p) return alert('Неверный пароль от этого аккаунта!');
            user = accounts[k].u;
        } else {
            user = { name: n, displayName: n, bio: 'ZAVLERON Member', bal: 0, ava: '', premium: false, verified: false, verifyPending: false, card: '5536 •••• •••• ' + Math.floor(1000 + Math.random() * 9000) };
            accounts[k] = { p: h, u: user };
            await sb('zav_users', { method: 'POST', body: JSON.stringify({ username: k, password: h, display_name: n, bio: user.bio, avatar: '', balance: 0, premium: false, card_num: user.card }) });
        }
        saveUser(); document.getElementById('userPassInput').value = '';
        showProf(); drawCard(); drawShop(); drawNews(); drawChats();
    };

    document.getElementById('logoutBtn').onclick = () => {
        if (chatPoll) clearInterval(chatPoll);
        localStorage.removeItem(STORE_KEYS.user); user = null;
        document.getElementById('loginView').style.display = 'block'; document.getElementById('userView').style.display = 'none';
        drawCard(); drawNews(); drawShop();
    };
});

function drawShop() {
    const c = document.getElementById('shopCatalog'); c.innerHTML = '';
    const q = document.getElementById('homeSearchInput').value.toLowerCase().trim();
    const list = market.filter(i => (homeCat === 'all' || i.cat === homeCat) && (!q || i.title.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q)));
    if (!list.length) { c.innerHTML = `<div class="ios-card" style="grid-column:1/-1;"><p class="ios-sub" style="margin:0">${tr('emptyMkt')}</p></div>`; return; }
    const chatSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;
    const cartSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`;
    list.forEach(i => {
        const d = document.createElement('div'); d.className = 'm-card';
        const own = user && user.name.toLowerCase() === i.seller.toLowerCase();
        const sAcc = accounts[i.seller.toLowerCase()]?.u;
        const tick = (i.seller === 'ZAVLERON' || sAcc?.verified) ? '<span class="verif-tick">✓</span>' : '';
        const fakeTag = i.fake ? `<span class="fake-badge">FAKE</span>` : '';
        const gObj = gameIcons[i.cat] || { bg: '#0071e3', grad: 'linear-gradient(135deg,#2c5364,#203a43)', svg: '' };
        const covStyle = i.img ? `background-image:url('${i.img}')` : `background:${gObj.grad}`;
        const topAction = own ? `<button type="button" class="m-del-btn del-b">✕</button>` : `<button type="button" class="m-chat-ico chat-b" title="Чат">${chatSvg}</button>`;
        const botAction = own ? '' : `<button type="button" class="m-cart-btn buy-b" title="В корзину">${cartSvg}</button>`;
        d.innerHTML = `${fakeTag}<div class="m-top-row"><div class="m-seller-box" data-p="${i.seller}"><div class="m-seller-ava">${i.seller[0].toUpperCase()}</div><div class="m-seller-meta"><span class="m-seller-name">${i.seller}${tick}</span><span class="m-seller-time">${i.time || 'Сегодня'}</span></div></div>${topAction}</div><div class="m-cover" style="${covStyle}"><div class="m-cover-shade"><div class="m-cover-title">${i.title}</div></div></div><div class="m-foot-row"><span class="m-price">${i.price.toLocaleString('ru-RU')} ₽</span><span class="m-game-pill"><span class="g-ico" style="width:15px;height:15px;background:${gObj.bg};">${gObj.svg}</span>${i.cat}</span>${botAction}</div>`;
        d.querySelector('[data-p]').onclick = () => openPeerModal(i.seller);
        if (own) d.querySelector('.del-b').onclick = async () => { market = market.filter(x => x.id !== i.id); localStorage.setItem(STORE_KEYS.mkt, JSON.stringify(market)); await sb('zav_lots?id=eq.' + encodeURIComponent(i.id), { method: 'DELETE' }); drawShop(); };
        else {
            d.querySelector('.buy-b').onclick = () => { cart.push(i); localStorage.setItem('ZAVLERON_CART', JSON.stringify(cart)); drawCart(); };
            d.querySelector('.chat-b').onclick = () => { if (!user) return alert('Войдите в профиль'); if (i.seller.toLowerCase() === user.name.toLowerCase()) return alert('Нельзя писать самому себе'); goTab('chats'); openDialog(i.seller, `Здравствуйте! По поводу «${i.title}» (${i.price} ₽)`); };
        }
        c.appendChild(d);
    });
}
function drawNews() {
    const postBtn = document.getElementById('togglePostFormBtn');
    if (postBtn) postBtn.style.display = canPostNews(user) ? 'inline-flex' : 'none';
    const c = document.getElementById('newsFeedList'); c.innerHTML = '';
    const commSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;
    const ic = { fire: '🔥', heart: '❤️', like: '👍' };
    posts.forEach(p => {
        const d = document.createElement('div'); d.className = 'ios-card'; const cur = reacts[p.id] || '';
        const canDel = user && (p.author.toLowerCase() === '@' + user.name.toLowerCase() || isAdmin(user));
        const delBtn = canDel ? `<button type="button" class="ios-chip-btn icon del-p">✕</button>` : '';
        const cover = newsStyle === 'large' ? `<div class="news-cover">${p.author}</div>` : '';
        const btns = ['fire', 'heart', 'like'].map(k => `<button type="button" class="r-btn ${cur === k ? 'on' : ''}" data-k="${k}">${ic[k]} ${p.r[k] || 0}</button>`).join('');
        d.innerHTML = `<div class="news-top-row"><div class="news-author-row" data-p="${p.author.replace('@','')}"><div class="news-ava">${p.author.replace('@','')[0].toUpperCase()}</div><div><b>${p.author}</b><div class="ios-sub" style="margin:0">${p.date}</div></div></div>${delBtn}</div><div class="title">${p.title}</div><div class="desc" style="margin:0">${p.text}</div>${cover}<div class="react-row">${btns}<button type="button" class="r-btn" style="margin-left:auto" data-cm="1">${commSvg} ${p.c.length}</button></div>`;
        d.querySelector('[data-p]').onclick = () => openPeerModal(p.author.replace('@', ''));
        if (canDel) d.querySelector('.del-p').onclick = async () => { posts = posts.filter(x => x.id !== p.id); localStorage.setItem(STORE_KEYS.posts, JSON.stringify(posts)); await sb('zav_posts?id=eq.' + encodeURIComponent(p.id), { method: 'DELETE' }); drawNews(); };
        d.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
            const k = b.dataset.k;
            if (cur === k) { p.r[k]--; delete reacts[p.id]; } else { if (cur) p.r[cur]--; p.r[k] = (p.r[k] || 0) + 1; reacts[p.id] = k; }
            localStorage.setItem('ZAVLERON_REACTS', JSON.stringify(reacts)); localStorage.setItem(STORE_KEYS.posts, JSON.stringify(posts));
            await sb('zav_posts?id=eq.' + encodeURIComponent(p.id), { method: 'PATCH', body: JSON.stringify({ fire: p.r.fire || 0, heart: p.r.heart || 0, likes: p.r.like || 0 }) });
            drawNews();
        });
        d.querySelector('[data-cm]').onclick = () => openModal('news', p.id); c.appendChild(d);
    });
}

async function drawChats() {
    const list = document.getElementById('chatThreadsList'); if (!list) return; list.innerHTML = '';
    const peers = new Set(['Support']);
    if (user) {
        const me = user.name.toLowerCase();
        const rows = await sb('zav_messages?order=id.desc&limit=100');
        if (rows) rows.forEach(r => {
            if (!r.room || r.room.startsWith('support_')) return;
            const parts = r.room.split('_');
            if (parts.includes(me)) { const other = parts.find(p => p !== me); if (other) peers.add(other); }
        });
    }
    peers.forEach(peer => {
        const row = document.createElement('div'); row.className = 'tg-chat-row';
        row.innerHTML = `<div class="news-ava" style="background:${peer === 'Support' ? '#34c759' : 'var(--accent)'}">${peer[0].toUpperCase()}</div><div class="menu-texts"><b>${peer === 'Support' ? '🛡 Поддержка ZAVLERON' : '@' + peer}</b><span>${peer === 'Support' ? 'Официальный чат поддержки' : 'Личный диалог'}</span></div><span class="chev">›</span>`;
        row.onclick = () => openDialog(peer); list.appendChild(row);
    });
}
async function openDialog(peer, prefill = '') {
    if (user && peer.toLowerCase() === user.name.toLowerCase()) return alert('Нельзя открыть чат с самим собой');
    activePeer = peer; document.getElementById('chatsListView').style.display = 'none'; document.getElementById('chatDialogView').style.display = 'block';
    document.getElementById('dialogPeerTitle').textContent = peer === 'Support' ? 'Поддержка ZAVLERON' : '@' + peer;
    document.getElementById('viewPeerProfileBtn').style.display = peer === 'Support' ? 'none' : 'inline-flex';
    const room = peer === 'Support' ? 'support_' + (user ? user.name.toLowerCase() : 'guest') : [user.name.toLowerCase(), peer.toLowerCase()].sort().join('_');
    const loadMsgs = async () => {
        const box = document.getElementById('dialogMessagesBox');
        const rows = await sb('zav_messages?room=eq.' + encodeURIComponent(room) + '&order=id.asc');
        box.innerHTML = '';
        const list = (rows && rows.length) ? rows : (peer === 'Support' ? [{ sender: 'Support', text: 'Здравствуйте! Служба поддержки ZAVLERON на связи.', created_at: '' }] : []);
        list.forEach(m => {
            const isMe = user && m.sender.toLowerCase() === user.name.toLowerCase();
            const t = m.created_at ? new Date(m.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : '';
            const b = document.createElement('div'); b.className = 'msg-bubble ' + (isMe ? 'msg-out' : 'msg-in');
            b.innerHTML = `${m.text}<span class="msg-meta">${t} ${isMe ? '✓✓' : ''}</span>`; box.appendChild(b);
        });
        box.scrollTop = box.scrollHeight;
    };
    await loadMsgs();
    if (prefill) document.getElementById('chatMsgInput').value = prefill;
    if (chatPoll) clearInterval(chatPoll);
    chatPoll = setInterval(() => { if (document.getElementById('chatDialogView').style.display === 'block') loadMsgs(); }, 3500);
}

function openPeerModal(nick) {
    if (!nick || nick === 'ZAVLERON') return; activePeer = nick;
    const acc = accounts[nick.toLowerCase()]?.u;
    document.getElementById('peerModalName').textContent = acc?.displayName || nick;
    document.getElementById('peerModalUser').textContent = '@' + nick;
    document.getElementById('peerModalBio').textContent = acc?.bio || 'Участник ZAVLERON';
    document.getElementById('peerModalAva').textContent = (acc?.displayName || nick)[0].toUpperCase();
    document.getElementById('peerWriteMsgBtn').style.display = (user && nick.toLowerCase() === user.name.toLowerCase()) ? 'none' : 'inline-block';
    document.getElementById('peerProfileModal').style.display = 'flex';
}
function renderAdmin() {
    const vBox = document.getElementById('adminVerifyList'), lBox = document.getElementById('adminLotsList');
    if (!vBox || !lBox) return; vBox.innerHTML = ''; lBox.innerHTML = '';
    Object.values(accounts).forEach(entry => {
        const u = entry.u; if (!u || !u.verifyPending || u.verified) return;
        const r = document.createElement('div'); r.className = 'admin-lot-row';
        r.innerHTML = `<div><b>✓ @${u.name}</b> (${u.verifyType || ''})</div><button type="button" class="ios-btn-blue sm ok">Одобрить</button>`;
        r.querySelector('.ok').onclick = () => { u.verified = true; u.verifyPending = false; localStorage.setItem(STORE_KEYS.accs, JSON.stringify(accounts)); if (user && user.name.toLowerCase() === u.name.toLowerCase()) { user = u; saveUser(); showProf(); } renderAdmin(); drawShop(); };
        vBox.appendChild(r);
    });
    market.forEach(item => {
        const r = document.createElement('div'); r.className = 'admin-lot-row';
        r.innerHTML = `<div><b>${item.title}</b> (@${item.seller})</div><div class="ios-row"><button type="button" class="ios-btn-gray sm fk">${item.fake ? 'Снять FAKE' : 'FAKE'}</button><button type="button" class="btn-del dl">✕</button></div>`;
        r.querySelector('.fk').onclick = async () => { item.fake = !item.fake; localStorage.setItem(STORE_KEYS.mkt, JSON.stringify(market)); await sb('zav_lots?id=eq.' + encodeURIComponent(item.id), { method: 'PATCH', body: JSON.stringify({ is_fake: item.fake }) }); renderAdmin(); drawShop(); };
        r.querySelector('.dl').onclick = async () => { market = market.filter(x => x.id !== item.id); localStorage.setItem(STORE_KEYS.mkt, JSON.stringify(market)); await sb('zav_lots?id=eq.' + encodeURIComponent(item.id), { method: 'DELETE' }); renderAdmin(); drawShop(); };
        lBox.appendChild(r);
    });
}

function openModal(type, id) {
    modalCtx = { type, id }; const list = document.getElementById('reviewsList'); list.innerHTML = '';
    document.getElementById('reviewStars').style.display = type === 'news' ? 'none' : 'block';
    const arr = type === 'news' ? ((posts.find(x => x.id === id) || {}).c || []) : (reviews[id.toLowerCase()] || []);
    arr.forEach((x, idx) => {
        const r = document.createElement('div'); r.className = 'rev-item';
        const canDel = user && (x.a.replace('@', '').toLowerCase() === user.name.toLowerCase() || isAdmin(user));
        r.innerHTML = `<span><b>${x.a}</b>: ${x.t}</span>${canDel ? '<button type="button" class="ios-chip-btn icon">✕</button>' : ''}`;
        if (canDel) r.querySelector('button').onclick = async () => { arr.splice(idx, 1); localStorage.setItem(type === 'news' ? STORE_KEYS.posts : 'ZAVLERON_REVS', JSON.stringify(type === 'news' ? posts : reviews)); if (type === 'news') await sb('zav_posts?id=eq.' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ comments: arr }) }); openModal(type, id); if (type === 'news') drawNews(); };
        list.appendChild(r);
    });
    document.getElementById('reviewsModal').style.display = 'flex';
}

function drawCart() {
    document.getElementById('cartBadge').textContent = cart.length;
    const l = document.getElementById('cartList'), s = document.getElementById('cartSummary'); l.innerHTML = '';
    if (!cart.length) { l.innerHTML = `<div class="ios-card"><p class="ios-sub" style="margin:0">${tr('emptyCart')}</p></div>`; s.style.display = 'none'; return; }
    let tot = 0;
    cart.forEach((x, idx) => { tot += x.price; const r = document.createElement('div'); r.className = 'cart-item'; r.innerHTML = `<div><b>${x.title}</b><div class="ios-sub" style="margin:0">${x.price} ₽</div></div><button type="button" class="ios-btn-gray sm">${tr('delItem')}</button>`; r.querySelector('button').onclick = () => { cart.splice(idx, 1); localStorage.setItem('ZAVLERON_CART', JSON.stringify(cart)); drawCart(); }; l.appendChild(r); });
    document.getElementById('cartTotal').textContent = tot + ' ₽'; s.style.display = 'block';
}

function drawCard() {
    const b = user ? (user.bal || 0) : 0;
    document.getElementById('balanceText').textContent = b.toLocaleString('ru-RU') + ' ₽';
    document.getElementById('cardHolderText').textContent = user ? '@' + user.name : 'ГОСТЬ';
    document.getElementById('cardNumberText').textContent = user ? user.card : '5536 •••• •••• 0000';
    const sub = document.getElementById('profCardSub'); if (sub) sub.textContent = `Баланс: ${b.toLocaleString('ru-RU')} ₽`;
}

function showProf() {
    if (!user) return;
    const tick = user.verified ? ' <span class="verif-tick">✓</span>' : '';
    const star = user.premium ? ' ⭐' : '';
    document.getElementById('displayUser').innerHTML = (user.displayName || user.name) + tick + star;
    document.getElementById('usernameVal').textContent = '@' + user.name;
    document.getElementById('bioTextVal').textContent = user.bio || 'ZAVLERON Member';
    document.getElementById('verifyStatusSub').textContent = user.verified ? 'Подтвержден ✓' : (user.verifyPending ? 'На проверке...' : 'Получить синюю галочку ✓');
    document.getElementById('premStatusSub').textContent = user.premium ? 'Активна ⭐' : 'Подключить в один клик ⭐';
    document.getElementById('toggleAdminPanelBtn').style.display = isAdmin(user) ? 'flex' : 'none';
    const img = document.getElementById('userAvatarImg'), letEl = document.getElementById('userAvatarLetter');
    if (user.ava) { img.src = user.ava; img.style.display = 'block'; letEl.style.display = 'none'; }
    else { img.style.display = 'none'; letEl.style.display = 'block'; letEl.textContent = (user.displayName || user.name).charAt(0).toUpperCase(); }
    document.getElementById('loginView').style.display = 'none';
    document.getElementById('userView').style.display = 'block';
}
