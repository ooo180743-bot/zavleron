const dict = {
    ru: {
        cart: 'Корзина', storeTitle: 'Store', heroTitle: 'Чистый обмен.\nБез лишнего.',
        heroSub: 'Telegram Stars и цифровые активы с мгновенным зачислением.', choosePack: 'Выбрать пакет',
        goMarket: 'Market', featLive: 'Лента и реакции', featLook: 'Темы и оттенки', featSafe: 'Защита входа',
        starsSub: 'Мгновенная отправка по @username', newsTitle: 'News', newPostBtn: '+ Пост',
        forYou: 'For you', added: 'Added', searchPh: 'Поиск', pubNewsTitle: 'Новая запись',
        postTitlePh: 'Заголовок', postTextPh: 'Текст новости...', pubBtn: 'Опубликовать', cancelBtn: 'Отмена',
        placeBtn: '+ Лот', marketTitle: 'Свободный обмен', marketSub: 'Проверенные продавцы и защита каждой сделки.',
        maxPricePh: 'Макс. цена (₽)', newLotTitle: 'Новое объявление', selCat: '1. Выберите категорию...',
        selItemFirst: '2. Сначала выберите категорию...', descPh: 'Условия передачи', qtyPh: 'Количество (шт.)',
        pricePh: 'Цена за 1 шт. (₽)', confirmPubBtn: 'Разместить', gamesTitle: 'Games',
        gamesHero: 'Игровые миры', gamesSub: 'Robux, Minecraft, Brawl Stars и PUBG Mobile по официальному курсу.',
        catAll: 'Все', totalPay: 'Итого', payBtn: 'Оплатить', card: 'ZAVLERON Pay',
        sbpTitle: 'Пополнение через СБП', sbpDesc: 'Введите сумму от 10 до 100 000 ₽', sbpPh: 'Сумма (₽)',
        sbpBtn: 'Пополнить', safeDesc: 'Чистый и безопасный вход без лишних разрешений.',
        passPh: 'Пароль (от 6 символов)', loginBtn: 'Войти', setPhoto: 'Set Photo', editInfo: 'Edit Info',
        settingsBtn: 'Password', namePh: 'Имя', userPh: 'Новый @username', bioPh: 'О себе (Bio)...',
        changePassTitle: 'Смена пароля', oldPassPh: 'Текущий пароль', newPassPh: 'Новый пароль',
        savePassBtn: 'Сохранить', revTitle: 'Reviews & Rating', lookDesc: 'Цвет акцента и тема:',
        modeBtn: 'Тема', myLotsTitle: 'My Listings', myLotsSub: 'Управление в Market', actExit: 'Log Out',
        safeOutSub: 'Выйти из Safe ID', commPh: 'Комментарий...', sendBtn: 'Отправить',
        navShop: 'Store', navNews: 'News', navGames: 'Games', navCard: 'Pay', navProf: 'Profile',
        addCart: 'Купить', delLot: 'Снять', delItem: 'Удалить', offTag: 'Официально',
        instDesc: 'Мгновенная отправка по юзернейму.', emptyCart: 'Корзина пуста.', emptyMkt: 'В Market пока нет лотов.'
    },
    en: {
        cart: 'Cart', storeTitle: 'Store', heroTitle: 'Pure Exchange.\nNothing Extra.',
        heroSub: 'Telegram Stars and digital assets with instant delivery.', choosePack: 'Choose Pack',
        goMarket: 'Market', featLive: 'Feed & reactions', featLook: 'Themes & colors', featSafe: 'Secure login',
        starsSub: 'Instant delivery by @username', newsTitle: 'News', newPostBtn: '+ Post',
        forYou: 'For you', added: 'Added', searchPh: 'Search', pubNewsTitle: 'New Post',
        postTitlePh: 'Headline', postTextPh: 'News text...', pubBtn: 'Publish', cancelBtn: 'Cancel',
        placeBtn: '+ Item', marketTitle: 'Free Exchange', marketSub: 'Verified sellers and deal protection.',
        maxPricePh: 'Max price (₽)', newLotTitle: 'New Listing', selCat: '1. Select category...',
        selItemFirst: '2. Select category first...', descPh: 'Delivery terms', qtyPh: 'Quantity (pcs)',
        pricePh: 'Price per 1 pc (₽)', confirmPubBtn: 'Publish', gamesTitle: 'Games',
        gamesHero: 'Gaming Worlds', gamesSub: 'Robux, Minecraft, Brawl Stars and PUBG Mobile at official rates.',
        catAll: 'All', totalPay: 'Total', payBtn: 'Pay Now', card: 'ZAVLERON Pay',
        sbpTitle: 'Top Up via SBP', sbpDesc: 'Enter amount from 10 to 100,000 ₽', sbpPh: 'Amount (₽)',
        sbpBtn: 'Top Up', safeDesc: 'Clean and secure sign-in without extra permissions.',
        passPh: 'Password (min 6 chars)', loginBtn: 'Sign In', setPhoto: 'Set Photo', editInfo: 'Edit Info',
        settingsBtn: 'Password', namePh: 'Display Name', userPh: 'New @username', bioPh: 'About you (Bio)...',
        changePassTitle: 'Change Password', oldPassPh: 'Current password', newPassPh: 'New password',
        savePassBtn: 'Save', revTitle: 'Reviews & Rating', lookDesc: 'Accent color & theme:',
        modeBtn: 'Theme', myLotsTitle: 'My Listings', myLotsSub: 'Manage in Market', actExit: 'Log Out',
        safeOutSub: 'Sign out of Safe ID', commPh: 'Comment...', sendBtn: 'Send',
        navShop: 'Store', navNews: 'News', navGames: 'Games', navCard: 'Pay', navProf: 'Profile',
        addCart: 'Buy', delLot: 'Remove', delItem: 'Delete', offTag: 'Official',
        instDesc: 'Instant delivery by username.', emptyCart: 'Cart is empty.', emptyMkt: 'No listings in Market yet.'
    }
};
const presets = {
    'Telegram Stars': ['50 Telegram Stars', '100 Telegram Stars', '250 Telegram Stars', '500 Telegram Stars', '1 000 Telegram Stars'],
    'Roblox': ['400 Robux', '800 Robux', '1 700 Robux', 'Roblox Premium 450'],
    'Minecraft': ['Minecraft Java & Bedrock', '1 720 Minecoins', '3 500 Minecoins'],
    'Brawl Stars': ['80 Гемов / Gems', '170 Гемов / Gems', '360 Гемов / Gems', 'Brawl Pass Plus'],
    'PUBG Mobile': ['325 UC', '660 UC', '1 800 UC', 'Royale Pass Pack']
};

const shopItems = [
    { title: '50 Telegram Stars', price: 78 }, { title: '75 Telegram Stars', price: 117 },
    { title: '100 Telegram Stars', price: 155 }, { title: '150 Telegram Stars', price: 232 },
    { title: '250 Telegram Stars', price: 387 }, { title: '350 Telegram Stars', price: 549 },
    { title: '500 Telegram Stars', price: 779 }, { title: '750 Telegram Stars', price: 1159 },
    { title: '1 000 Telegram Stars', price: 1549 }
];

const gameItems = [
    { title: '400 Robux', cat: 'Roblox', dRu: 'Пополнение по нику или геймпассу.', dEn: 'Top-up by username or gamepass.', price: 499 },
    { title: '800 Robux', cat: 'Roblox', dRu: 'Пополнение по нику или геймпассу.', dEn: 'Top-up by username or gamepass.', price: 980 },
    { title: 'Minecraft Java & Bedrock', cat: 'Minecraft', dRu: 'Лицензионный ключ активации.', dEn: 'Official license key.', price: 1890 },
    { title: '1720 Minecoins', cat: 'Minecraft', dRu: 'Код для Minecraft Marketplace.', dEn: 'Code for Marketplace.', price: 790 },
    { title: '80 Гемов / Gems', cat: 'Brawl Stars', dRu: 'Пополнение по Supercell ID.', dEn: 'Top-up via Supercell ID.', price: 479 },
    { title: '170 Гемов / Gems', cat: 'Brawl Stars', dRu: 'Пополнение по Supercell ID.', dEn: 'Top-up via Supercell ID.', price: 949 },
    { title: '325 UC', cat: 'PUBG Mobile', dRu: 'Доставка по Player ID.', dEn: 'Delivery via Player ID.', price: 459 },
    { title: '660 UC', cat: 'PUBG Mobile', dRu: 'Доставка по Player ID.', dEn: 'Delivery via Player ID.', price: 899 }
];

let user = JSON.parse(localStorage.getItem('z3_user')) || null;
let accounts = JSON.parse(localStorage.getItem('z3_accs')) || {};
let theme = localStorage.getItem('z3_theme') || 'light';
let accent = localStorage.getItem('z3_accent') || '#007aff';
let lang = localStorage.getItem('z3_lang') || 'ru';
let market = JSON.parse(localStorage.getItem('z3_mkt')) || [];
let reviews = JSON.parse(localStorage.getItem('z3_revs')) || {};
let reacts = JSON.parse(localStorage.getItem('z3_reacts')) || {};
let cart = JSON.parse(localStorage.getItem('z3_cart')) || [];
let posts = JSON.parse(localStorage.getItem('z3_posts')) || [
    { id: 'n1', author: 'ZAVLERON', date: '2h', tRu: 'Новый интерфейс ZAVLERON OS', tEn: 'New ZAVLERON OS Interface', bRu: 'Постеры в стиле App Store, лента новостей с фильтром For you / Added и полноценное редактирование профиля.', bEn: 'App Store style posters, news feed with For you / Added filter and full profile editing.', r: { fire: 24, heart: 14, like: 9 }, c: [] }
];
let gameFilter = 'all', newsFilter = 'all', modalCtx = { type: '', id: '' };
const tr = k => (dict[lang] && dict[lang][k]) || dict.ru[k] || k;
function setLang(l) {
    lang = l; localStorage.setItem('z3_lang', l);
    document.getElementById('langBtn').textContent = l.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = tr(el.dataset.i18n));
    document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = tr(el.dataset.i18nPh));
    drawShop(); drawNews(); drawGames(); drawMarket(); drawCart(); drawCard();
}

function goTab(name) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const tEl = document.getElementById('tab-' + name);
    const bEl = document.querySelector(`.tab-btn[data-tab="${name}"]`);
    if (tEl) tEl.classList.add('active');
    if (bEl) bEl.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.style.setProperty('--accent', accent);
    if (theme === 'dark') document.body.classList.add('dark');
    setLang(lang);
    if (user) showProf();

    const flipTheme = () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('z3_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    };
    document.getElementById('themeBtn').onclick = flipTheme;
    document.getElementById('lookModeBtn').onclick = flipTheme;

    document.querySelectorAll('.sw').forEach(b => b.onclick = () => {
        accent = b.dataset.accent; localStorage.setItem('z3_accent', accent);
        document.documentElement.style.setProperty('--accent', accent);
    });

    const flipLang = () => setLang(lang === 'ru' ? 'en' : 'ru');
    document.getElementById('langBtn').onclick = flipLang;
    document.getElementById('helloLangCard').onclick = flipLang;

    document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => goTab(b.dataset.tab));

    const catSel = document.getElementById('pCat'), itemSel = document.getElementById('pPresetItem');
    catSel.onchange = () => {
        itemSel.innerHTML = '';
        if (!presets[catSel.value]) { itemSel.disabled = true; itemSel.innerHTML = `<option value="">${tr('selItemFirst')}</option>`; return; }
        itemSel.disabled = false;
        presets[catSel.value].forEach(n => { const o = document.createElement('option'); o.value = o.textContent = n; itemSel.appendChild(o); });
    };

    document.querySelectorAll('.seg-item').forEach(b => b.onclick = () => {
        document.querySelectorAll('.seg-item').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); newsFilter = b.dataset.nfilter; drawNews();
    });
    document.getElementById('newsSearchInput').oninput = drawNews;

    document.getElementById('togglePostFormBtn').onclick = () => {
        if (!user) return alert(lang === 'ru' ? 'Войдите в профиль' : 'Sign in first');
        const b = document.getElementById('newPostBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none';
    };
    document.getElementById('cancelNewsBtn').onclick = () => document.getElementById('newPostBox').style.display = 'none';
    document.getElementById('publishNewsBtn').onclick = () => {
        const title = document.getElementById('postTitleInput').value.trim(), text = document.getElementById('postTextInput').value.trim();
        if (title.length < 3 || text.length < 5) return;
        posts.unshift({ id: 'p' + Date.now(), author: '@' + user.name, date: '1m', tRu: title, tEn: title, bRu: text, bEn: text, r: { fire: 0, heart: 0, like: 0 }, c: [] });
        localStorage.setItem('z3_posts', JSON.stringify(posts));
        document.getElementById('postTitleInput').value = ''; document.getElementById('postTextInput').value = '';
        document.getElementById('newPostBox').style.display = 'none'; drawNews();
    };
    document.querySelectorAll('.ios-chip').forEach(c => c.onclick = () => {
        document.querySelectorAll('.ios-chip').forEach(x => x.classList.remove('active'));
        c.classList.add('active'); gameFilter = c.dataset.game; drawGames();
    });

    document.getElementById('searchInput').oninput = drawMarket;
    document.getElementById('maxPriceInput').oninput = drawMarket;
    document.getElementById('toggleSellFormBtn').onclick = () => {
        if (!user) return alert(lang === 'ru' ? 'Войдите в профиль' : 'Sign in first');
        const b = document.getElementById('sellFormBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none';
    };
    document.getElementById('cancelSellBtn').onclick = () => document.getElementById('sellFormBox').style.display = 'none';

    document.getElementById('publishBtn').onclick = () => {
        if (!user) return;
        const cat = catSel.value, title = itemSel.value, desc = document.getElementById('pDesc').value.trim();
        const qty = Number(document.getElementById('pQty').value) || 1, price = Number(document.getElementById('pPrice').value);
        if (!cat || !title || desc.length < 5 || !price) return alert(lang === 'ru' ? 'Заполните все поля' : 'Fill all fields');
        if (!confirm(lang === 'ru' ? `Разместить ${title} (${qty} шт.) за ${price} ₽?` : `List ${title} (${qty} pcs) for ${price} ₽?`)) return;
        market.unshift({ id: Date.now(), seller: user.name, cat, title, desc, qty, price });
        localStorage.setItem('z3_mkt', JSON.stringify(market));
        document.getElementById('sellFormBox').style.display = 'none'; drawMarket();
    };

    const fIn = document.getElementById('avatarFileInput');
    document.getElementById('avatarClickBox').onclick = () => fIn.click();
    document.getElementById('changeAvatarBtn').onclick = () => fIn.click();
    fIn.onchange = e => {
        const file = e.target.files[0]; if (!file || !user) return;
        const rd = new FileReader();
        rd.onload = ev => {
            user.ava = ev.target.result; accounts[user.name.toLowerCase()].u = user;
            localStorage.setItem('z3_accs', JSON.stringify(accounts)); localStorage.setItem('z3_user', JSON.stringify(user)); showProf();
        };
        rd.readAsDataURL(file);
    };

    document.getElementById('toggleEditBtn').onclick = () => {
        const b = document.getElementById('editInfoBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none';
        if (user && b.style.display === 'block') {
            document.getElementById('editNameInput').value = user.displayName || user.name;
            document.getElementById('editUserInput').value = user.name;
            document.getElementById('bioInput').value = user.bio || '';
        }
    };
    document.getElementById('saveBioBtn').onclick = () => {
        if (!user) return;
        const oldKey = user.name.toLowerCase();
        const newNick = document.getElementById('editUserInput').value.trim().replace(/^@/, '') || user.name;
        const newName = document.getElementById('editNameInput').value.trim() || newNick;
        const newBio = document.getElementById('bioInput').value.trim() || 'ZAVLERON Verified Member';
        const accData = accounts[oldKey] || { p: '123456', u: user };
        delete accounts[oldKey];
        user.name = newNick; user.displayName = newName; user.bio = newBio;
        accData.u = user; accounts[newNick.toLowerCase()] = accData;
        localStorage.setItem('z3_accs', JSON.stringify(accounts)); localStorage.setItem('z3_user', JSON.stringify(user));
        document.getElementById('editInfoBox').style.display = 'none'; showProf(); drawCard();
    };
    document.getElementById('togglePassBoxBtn').onclick = () => {
        const b = document.getElementById('passChangeBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none';
    };
    document.getElementById('changePassBtn').onclick = () => {
        const oldP = document.getElementById('oldPassInput').value, newP = document.getElementById('newPassInput').value;
        const k = user.name.toLowerCase();
        if (accounts[k].p !== oldP || newP.length < 6) return alert('Error');
        accounts[k].p = newP; localStorage.setItem('z3_accs', JSON.stringify(accounts));
        document.getElementById('passChangeBox').style.display = 'none'; alert('OK');
    };

    document.getElementById('openMyReviewsBtn').onclick = () => openModal('seller', user.name);
    document.getElementById('closeReviewsBtn').onclick = () => document.getElementById('reviewsModal').style.display = 'none';
    document.getElementById('submitReviewBtn').onclick = () => {
        if (!user) return alert('Sign in');
        const txt = document.getElementById('reviewTextInput').value.trim(); if (!txt) return;
        if (modalCtx.type === 'news') {
            const p = posts.find(x => x.id === modalCtx.id);
            p.c.push({ a: '@' + user.name, t: txt }); localStorage.setItem('z3_posts', JSON.stringify(posts)); drawNews(); openModal('news', p.id);
        } else {
            const k = modalCtx.id.toLowerCase(); if (!reviews[k]) reviews[k] = [];
            reviews[k].unshift({ a: user.name, s: Number(document.getElementById('reviewStars').value), t: txt });
            localStorage.setItem('z3_revs', JSON.stringify(reviews)); drawMarket(); openModal('seller', modalCtx.id);
        }
        document.getElementById('reviewTextInput').value = '';
    };

    document.getElementById('addFundsBtn').onclick = () => {
        if (!user) return alert('Sign in');
        const v = Number(document.getElementById('customAmountInput').value);
        if (v >= 10) { user.bal = (user.bal || 0) + v; localStorage.setItem('z3_user', JSON.stringify(user)); drawCard(); document.getElementById('customAmountInput').value = ''; }
    };

    document.getElementById('checkoutBtn').onclick = () => {
        if (!user) return alert('Sign in');
        const tot = cart.reduce((s, x) => s + x.price, 0);
        if ((user.bal || 0) < tot) return alert(lang === 'ru' ? 'Недостаточно средств' : 'Low balance');
        user.bal -= tot; cart = []; localStorage.setItem('z3_user', JSON.stringify(user)); localStorage.setItem('z3_cart', '[]');
        drawCard(); drawCart(); alert('OK!');
    };

    document.getElementById('loginBtn').onclick = () => {
        const n = document.getElementById('userNameInput').value.trim().replace(/^@/, ''), p = document.getElementById('userPassInput').value.trim();
        if (n.length < 3 || p.length < 6) return alert('Min 3 chars nick, 6 chars pass');
        const k = n.toLowerCase();
        if (accounts[k]) { if (accounts[k].p !== p) return alert('Wrong password'); user = accounts[k].u; }
        else { user = { name: n, displayName: n, bio: 'ZAVLERON Verified Member', bal: 0, ava: '', card: '5536 •••• •••• ' + (Math.floor(1000 + Math.random() * 9000)) }; accounts[k] = { p, u: user }; localStorage.setItem('z3_accs', JSON.stringify(accounts)); }
        localStorage.setItem('z3_user', JSON.stringify(user)); showProf(); drawCard(); drawMarket();
    };

    document.getElementById('logoutBtn').onclick = () => {
        localStorage.removeItem('z3_user'); user = null;
        document.getElementById('loginView').style.display = 'block'; document.getElementById('userView').style.display = 'none'; drawCard();
    };
});

function drawShop() {
    const c = document.getElementById('shopCatalog'); c.innerHTML = '';
    shopItems.forEach(i => c.appendChild(mkCard({ title: i.title, cat: tr('offTag'), desc: tr('instDesc'), price: i.price })));
}
function drawGames() {
    const c = document.getElementById('gamesCatalog'); c.innerHTML = '';
    (gameFilter === 'all' ? gameItems : gameItems.filter(x => x.cat === gameFilter)).forEach(i => c.appendChild(mkCard({ title: i.title, cat: i.cat, desc: lang === 'en' ? i.dEn : i.dRu, price: i.price })));
}
function drawMarket() {
    const q = document.getElementById('searchInput').value.toLowerCase(), max = Number(document.getElementById('maxPriceInput').value), c = document.getElementById('marketCatalog'); c.innerHTML = '';
    const list = market.filter(i => i.title.toLowerCase().includes(q) && (!max || i.price <= max));
    if (!list.length) { c.innerHTML = `<div class="ios-card"><p class="ios-sub" style="margin:0">${tr('emptyMkt')}</p></div>`; return; }
    list.forEach(i => c.appendChild(mkCard({ ...i, cat: `${i.cat} • ${i.qty} шт.`, own: user && user.name.toLowerCase() === i.seller.toLowerCase() })));
}
function mkCard(i) {
    const d = document.createElement('div'); d.className = 'product';
    const act = i.own ? `<button type="button" class="btn-del">${tr('delLot')}</button>` : `<button type="button" class="ios-btn-blue sm">${tr('addCart')}</button>`;
    const sLine = i.seller ? `<div class="ios-sub" style="margin-bottom:8px;cursor:pointer" data-rev="${i.seller}">@${i.seller} • ★ 5.0</div>` : '';
    d.innerHTML = `<div><div class="tag">${i.cat}</div><div class="title">${i.title}</div><div class="desc">${i.desc}</div></div><div>${sLine}<div class="bot-row"><span class="price">${i.price} ₽</span>${act}</div></div>`;
    if (i.seller) d.querySelector('[data-rev]').onclick = () => openModal('seller', i.seller);
    if (i.own) d.querySelector('.btn-del').onclick = () => { market = market.filter(x => x.id !== i.id); localStorage.setItem('z3_mkt', JSON.stringify(market)); drawMarket(); };
    else d.querySelector('.ios-btn-blue').onclick = () => { cart.push(i); localStorage.setItem('z3_cart', JSON.stringify(cart)); drawCart(); };
    return d;
}
function drawNews() {
    const c = document.getElementById('newsFeedList'); c.innerHTML = '';
    const q = document.getElementById('newsSearchInput').value.toLowerCase();
    const ic = { fire: '🔥', heart: '❤️', like: '👍' };
    posts.filter(p => (newsFilter === 'all' || (user && p.author === '@' + user.name)) && (p.tRu.toLowerCase().includes(q) || p.bRu.toLowerCase().includes(q))).forEach(p => {
        const d = document.createElement('div'); d.className = 'ios-card'; const cur = reacts[p.id] || '';
        const btns = ['fire', 'heart', 'like'].map(k => `<button type="button" class="r-btn ${cur === k ? 'on' : ''}" data-k="${k}">${ic[k]} ${p.r[k] || 0}</button>`).join('');
        d.innerHTML = `<div class="tg-post-row"><div><div class="tag">${p.author} • ${p.date}</div><div class="title">${lang === 'en' ? p.tEn : p.tRu}</div><div class="desc" style="margin:0">${lang === 'en' ? p.bEn : p.bRu}</div></div><div class="tg-post-thumb">${p.author.replace('@','')[0]}</div></div><div class="react-row">${btns}<button type="button" class="r-btn" style="margin-left:auto" data-cm="1">💬 ${p.c.length}</button></div>`;
        d.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
            const k = b.dataset.k;
            if (cur === k) { p.r[k]--; delete reacts[p.id]; } else { if (cur) p.r[cur]--; p.r[k] = (p.r[k] || 0) + 1; reacts[p.id] = k; }
            localStorage.setItem('z3_reacts', JSON.stringify(reacts)); localStorage.setItem('z3_posts', JSON.stringify(posts)); drawNews();
        });
        d.querySelector('[data-cm]').onclick = () => openModal('news', p.id); c.appendChild(d);
    });
}
function openModal(type, id) {
    modalCtx = { type, id }; const list = document.getElementById('reviewsList'); list.innerHTML = '';
    document.getElementById('reviewStars').style.display = type === 'news' ? 'none' : 'block';
    const arr = type === 'news' ? (posts.find(x => x.id === id)?.c || []) : (reviews[id.toLowerCase()] || []);
    arr.forEach(x => { const r = document.createElement('div'); r.className = 'rev-item'; r.innerHTML = `<b>${x.a}</b>: ${x.t}`; list.appendChild(r); });
    document.getElementById('reviewsModal').style.display = 'flex';
}
function drawCart() {
    document.getElementById('cartBadge').textContent = cart.length;
    const l = document.getElementById('cartList'), s = document.getElementById('cartSummary'); l.innerHTML = '';
    if (!cart.length) { l.innerHTML = `<div class="ios-card"><p class="ios-sub" style="margin:0">${tr('emptyCart')}</p></div>`; s.style.display = 'none'; return; }
    let tot = 0;
    cart.forEach((x, idx) => { tot += x.price; const r = document.createElement('div'); r.className = 'cart-item'; r.innerHTML = `<div><b>${x.title}</b><div class="ios-sub" style="margin:0">${x.price} ₽</div></div><button type="button" class="ios-btn-gray sm">${tr('delItem')}</button>`; r.querySelector('button').onclick = () => { cart.splice(idx, 1); localStorage.setItem('z3_cart', JSON.stringify(cart)); drawCart(); }; l.appendChild(r); });
    document.getElementById('cartTotal').textContent = tot + ' ₽'; s.style.display = 'block';
}
function drawCard() {
    const b = user ? (user.bal || 0) : 0;
    document.getElementById('balanceText').textContent = b + ' ₽';
    document.getElementById('cardHolderText').textContent = user ? '@' + user.name : 'ГОСТЬ';
    document.getElementById('cardNumberText').textContent = user ? user.card : '5536 •••• •••• 0000';
    const sub = document.getElementById('profCardSub'); if (sub) sub.textContent = `Баланс: ${b} ₽`;
}
function showProf() {
    document.getElementById('displayUser').textContent = user.displayName || user.name;
    document.getElementById('usernameVal').textContent = '@' + user.name;
    document.getElementById('bioTextVal').textContent = user.bio || 'ZAVLERON Verified Member';
    const img = document.getElementById('userAvatarImg'), letEl = document.getElementById('userAvatarLetter');
    if (user.ava) { img.src = user.ava; img.style.display = 'block'; letEl.style.display = 'none'; }
    else {
        img.style.display = 'none';
        letEl.style.display = 'block';
        letEl.textContent = (user.displayName || user.name).charAt(0).toUpperCase();
    }
    document.getElementById('loginView').style.display = 'none';
    document.getElementById('userView').style.display = 'block';
}
