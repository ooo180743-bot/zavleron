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
    } catch {
        return null;
    }
}

const dict = {
    ru: {
        placeBtn: '+ Продать', heroTitle: 'Цифровой маркет.', heroSub: 'Игры, валюта и Telegram Stars с прямым чатом.',
        newLotTitle: 'Новое объявление', selCat: '1. Выберите категорию...', selItemFirst: '2. Сначала выберите категорию...',
        descPh: 'Условия передачи', qtyPh: 'Количество (шт.)', pricePh: 'Цена за 1 шт. (₽)',
        confirmPubBtn: 'Разместить', cancelBtn: 'Отмена', catAll: 'Все', searchGamesPh: 'Поиск по товарам...',
        newPostBtn: '+ Пост', newsBannerTitle: 'Новости проекта.', newsBannerSub: 'Анонсы и обновления ZAVLERON.',
        pubNewsTitle: 'Новая запись в News', postTitlePh: 'Заголовок', postTextPh: 'Текст новости...',
        pubBtn: 'Опубликовать', chatsTitle: 'Чаты', backBtn: 'Назад', profBtn: 'Профиль',
        msgPh: 'Сообщение...', cart: 'Корзина', totalPay: 'Итого', payBtn: 'Оплатить',
        sbpTitle: 'Пополнение через СБП', sbpDesc: 'Введите сумму от 10 до 100 000 ₽', sbpPh: 'Сумма (₽)',
        sbpBtn: 'Сформировать счет СБП', safeDesc: 'Вход по @username и личному паролю.',
        passPh: 'Пароль (минимум 6 символов)', loginBtn: 'Войти', setPhoto: 'Set Photo',
        editInfo: 'Edit Info', settingsBtn: 'Security', namePh: 'Имя', userPh: 'Новый @username',
        bioPh: 'О себе (Bio)...', savePassBtn: 'Сохранить', changePassTitle: 'Смена пароля',
        oldPassPh: 'Текущий пароль', newPassPh: 'Новый пароль (от 6 символов)',
        lookSub: 'Оформление, ночной режим и лента', actExit: 'Выйти', safeOutSub: 'Завершить сеанс Safe ID',
        commPh: 'Комментарий...', sendBtn: 'Отправить', navShop: 'Store', navNews: 'News',
        navChats: 'Чаты', navCard: 'Pay', navProf: 'Profile', buyBtn: 'Купить', chatBtn: 'Чат',
        delLot: 'Снять', delItem: 'Удалить', emptyCart: 'Корзина пуста.', emptyMkt: 'В этой категории пока нет лотов.'
    },
    en: {
        placeBtn: '+ Sell', heroTitle: 'Digital Market.', heroSub: 'Games, currency and Telegram Stars with direct chat.',
        newLotTitle: 'New Listing', selCat: '1. Select category...', selItemFirst: '2. Select category first...',
        descPh: 'Delivery terms', qtyPh: 'Quantity (pcs)', pricePh: 'Price per 1 pc (₽)',
        confirmPubBtn: 'Publish', cancelBtn: 'Cancel', catAll: 'All', searchGamesPh: 'Search items...',
        newPostBtn: '+ Post', newsBannerTitle: 'Project News.', newsBannerSub: 'ZAVLERON updates and announcements.',
        pubNewsTitle: 'New Post in News', postTitlePh: 'Headline', postTextPh: 'News text...',
        pubBtn: 'Publish', chatsTitle: 'Chats', backBtn: 'Back', profBtn: 'Profile',
        msgPh: 'Message...', cart: 'Cart', totalPay: 'Total', payBtn: 'Pay Now',
        sbpTitle: 'Top Up via SBP', sbpDesc: 'Enter amount from 10 to 100,000 ₽', sbpPh: 'Amount (₽)',
        sbpBtn: 'Create SBP Invoice', safeDesc: 'Sign in with @username and password.',
        passPh: 'Password (min 6 chars)', loginBtn: 'Sign In', setPhoto: 'Set Photo',
        editInfo: 'Edit Info', settingsBtn: 'Security', namePh: 'Display Name', userPh: 'New @username',
        bioPh: 'About you (Bio)...', savePassBtn: 'Save', changePassTitle: 'Change Password',
        oldPassPh: 'Current password', newPassPh: 'New password (min 6 chars)',
        lookSub: 'Themes, night mode and feed style', actExit: 'Log Out', safeOutSub: 'End Safe ID session',
        commPh: 'Comment...', sendBtn: 'Send', navShop: 'Store', navNews: 'News',
        navChats: 'Chats', navCard: 'Pay', navProf: 'Profile', buyBtn: 'Buy', chatBtn: 'Chat',
        delLot: 'Remove', delItem: 'Delete', emptyCart: 'Cart is empty.', emptyMkt: 'No listings in this category yet.'
    }
};
const gTags = {
    'Telegram': '<span class="g-ico" style="width:18px;height:18px;background:#26a5e4;"><svg width="10" height="10" viewBox="0 0 24 24" fill="white"><path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/></svg></span>',
    'Roblox': '<span class="g-ico" style="width:18px;height:18px;background:#1c1c1e;"><svg width="10" height="10" viewBox="0 0 24 24" fill="white"><path d="M5.164 0L.16 18.928 18.836 24 23.84 5.072 5.164 0zm8.747 15.354l-5.219-1.417 1.399-5.29 5.22 1.418-1.4 5.289z"/></svg></span>',
    'Minecraft': '<span class="g-ico" style="width:18px;height:18px;background:#52a535;"><svg width="10" height="10" viewBox="0 0 24 24" fill="white"><path d="M4 4h16v16H4V4zm3 3v3h3V7H7zm7 0v3h3V7h-3zm-4 4v3H8v3h8v-3h-2v-3h-4z"/></svg></span>',
    'Brawl Stars': '<span class="g-ico" style="width:18px;height:18px;background:#f59e0b;"><svg width="10" height="10" viewBox="0 0 24 24" fill="white"><path d="M12 2C7.58 2 4 5.36 4 9.5c0 2.38 1.19 4.5 3 5.87V19c0 .55.45 1 1 1h8c.55 0 1-.45 1-1v-3.63c1.81-1.37 3-3.49 3-5.87C20 5.36 16.42 2 12 2z"/></svg></span>',
    'PUBG Mobile': '<span class="g-ico" style="width:18px;height:18px;background:#eab308;"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.5"><rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="8.5" cy="12" r="2"/><circle cx="15.5" cy="12" r="2"/></svg></span>'
};

const presets = {
    'Telegram': ['50 Telegram Stars', '100 Telegram Stars', '250 Telegram Stars', '500 Telegram Stars', '1 000 Telegram Stars', 'Telegram Premium 3 мес.'],
    'Roblox': ['400 Robux', '800 Robux', '1 700 Robux', '4 500 Robux', 'Roblox Premium 450'],
    'Minecraft': ['Minecraft Java & Bedrock', '1 720 Minecoins', '3 500 Minecoins'],
    'Brawl Stars': ['80 Гемов / Gems', '170 Гемов / Gems', '360 Гемов / Gems', 'Brawl Pass Plus'],
    'PUBG Mobile': ['325 UC', '660 UC', '1 800 UC', 'Royale Pass Pack']
};

const defaultLots = [
    { id: 'd1', seller: 'ZAVLERON', cat: 'Telegram', title: '100 Telegram Stars', desc: 'Мгновенная отправка по @username.', qty: 99, price: 155, fake: false },
    { id: 'd2', seller: 'ZAVLERON', cat: 'Telegram', title: '500 Telegram Stars', desc: 'Быстрое зачисление без входа.', qty: 99, price: 779, fake: false },
    { id: 'd3', seller: 'ZAVLERON', cat: 'Roblox', title: '400 Robux', desc: 'Пополнение по нику или геймпассу.', qty: 50, price: 499, fake: false },
    { id: 'd4', seller: 'ZAVLERON', cat: 'Roblox', title: '800 Robux', desc: 'Быстрая доставка на аккаунт.', qty: 35, price: 980, fake: false },
    { id: 'd5', seller: 'ZAVLERON', cat: 'Minecraft', title: 'Minecraft Java & Bedrock', desc: 'Лицензионный ключ активации.', qty: 20, price: 1890, fake: false },
    { id: 'd6', seller: 'ZAVLERON', cat: 'Minecraft', title: '1 720 Minecoins', desc: 'Код для Minecraft Marketplace.', qty: 45, price: 790, fake: false },
    { id: 'd7', seller: 'ZAVLERON', cat: 'Brawl Stars', title: '80 Гемов / Gems', desc: 'Пополнение по Supercell ID.', qty: 30, price: 479, fake: false },
    { id: 'd8', seller: 'ZAVLERON', cat: 'Brawl Stars', title: 'Brawl Pass Plus', desc: 'Активация через Supercell Store.', qty: 15, price: 1190, fake: false },
    { id: 'd9', seller: 'ZAVLERON', cat: 'PUBG Mobile', title: '325 UC', desc: 'Мгновенная доставка по Player ID.', qty: 40, price: 459, fake: false },
    { id: 'd10', seller: 'ZAVLERON', cat: 'PUBG Mobile', title: '660 UC', desc: 'Моментальное зачисление по ID.', qty: 30, price: 899, fake: false }
];

const ADMINS = ['baldwin', 'more_gyd', 'zavleron'];
let user = JSON.parse(localStorage.getItem('zv_user')) || null;
let accounts = JSON.parse(localStorage.getItem('zv_accs')) || {};
let theme = localStorage.getItem('zv_theme') || 'light';
let accent = localStorage.getItem('zv_accent') || '#0071e3';
let newsStyle = localStorage.getItem('zv_nstyle') || 'large';
let lang = localStorage.getItem('zv_lang') || 'ru';
let market = JSON.parse(localStorage.getItem('zv_mkt')) || defaultLots;
let reviews = JSON.parse(localStorage.getItem('zv_revs')) || {};
let reacts = JSON.parse(localStorage.getItem('zv_reacts')) || {};
let cart = JSON.parse(localStorage.getItem('zv_cart')) || [];
let posts = JSON.parse(localStorage.getItem('zv_posts')) || [
    { id: 'p1', author: 'ZAVLERON', date: 'Сегодня', title: 'Добро пожаловать в ZAVLERON', text: 'Покупайте игры и Telegram Stars, общайтесь с продавцами в чатах до оплаты и подключайте ZAVLERON Premium в один клик.', r: { fire: 15, heart: 9, like: 6 }, c: [] }
];

let homeCat = 'all', activePeer = '', modalCtx = { type: '', id: '' }, pendingSbp = 0, chatPoll = null;
const tr = k => (dict[lang] && dict[lang][k]) || dict.ru[k] || k;
const isAdmin = u => u && ADMINS.includes(u.name.toLowerCase());
const canPostNews = u => u && (u.premium || isAdmin(u));

function saveUser() {
    if (!user) return;
    accounts[user.name.toLowerCase()].u = user;
    try {
        localStorage.setItem('zv_accs', JSON.stringify(accounts));
        localStorage.setItem('zv_user', JSON.stringify(user));
    } catch {}
    sb('zav_users?username=eq.' + encodeURIComponent(user.name.toLowerCase()), {
        method: 'PATCH',
        body: JSON.stringify({ display_name: user.displayName, bio: user.bio, avatar: user.ava, balance: user.bal, premium: user.premium })
    });
}
function updateThemeIcon() {
    const isDark = document.body.classList.contains('dark');
    document.getElementById('themeBtn').innerHTML = isDark
        ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

function setLang(l) {
    lang = l; localStorage.setItem('zv_lang', l);
    document.getElementById('langBtn').textContent = l.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = tr(el.dataset.i18n));
    document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = tr(el.dataset.i18nPh));
    drawShop(); drawNews(); drawChats(); drawCart(); drawCard();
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
    updateThemeIcon(); setLang(lang); if (user) showProf();

    const flipTheme = () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('zv_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
        updateThemeIcon();
    };
    document.getElementById('themeBtn').onclick = flipTheme;
    document.getElementById('lookModeBtn').onclick = flipTheme;

    document.querySelectorAll('.sw').forEach(b => b.onclick = () => {
        accent = b.dataset.accent; localStorage.setItem('zv_accent', accent);
        document.documentElement.style.setProperty('--accent', accent);
    });
    document.getElementById('langBtn').onclick = () => setLang(lang === 'ru' ? 'en' : 'ru');
    document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => goTab(b.dataset.tab));

    document.querySelectorAll('.game-pill').forEach(btn => btn.onclick = () => {
        document.querySelectorAll('.game-pill').forEach(x => x.classList.remove('active'));
        btn.classList.add('active'); homeCat = btn.dataset.pickcat; drawShop();
    });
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
    document.getElementById('publishBtn').onclick = () => {
        if (!user) return;
        const cat = catSel.value, title = itemSel.value, desc = document.getElementById('pDesc').value.trim();
        const qty = Number(document.getElementById('pQty').value) || 1, price = Number(document.getElementById('pPrice').value);
        if (!cat || !title || desc.length < 4 || !price) return alert('Заполните все поля');
        market.unshift({ id: 'm' + Date.now(), seller: user.name, cat, title, desc, qty, price, fake: false });
        localStorage.setItem('zv_mkt', JSON.stringify(market));
        document.getElementById('sellFormBox').style.display = 'none';
        drawShop(); renderAdmin();
    };

    document.getElementById('togglePostFormBtn').onclick = () => {
        if (!user) return alert('Войдите в профиль');
        if (!canPostNews(user)) return alert('Подключите ZAVLERON Premium в профиле (в 1 клик)!');
        const b = document.getElementById('newPostBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none';
    };
    document.getElementById('cancelNewsBtn').onclick = () => document.getElementById('newPostBox').style.display = 'none';
    document.getElementById('publishNewsBtn').onclick = () => {
        if (!canPostNews(user)) return;
        const title = document.getElementById('postTitleInput').value.trim(), text = document.getElementById('postTextInput').value.trim();
        if (title.length < 3 || text.length < 5) return;
        posts.unshift({ id: 'p' + Date.now(), author: '@' + user.name, date: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }), title, text, r: { fire: 0, heart: 0, like: 0 }, c: [] });
        localStorage.setItem('zv_posts', JSON.stringify(posts));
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
        user.bal -= tot; saveUser(); cart = []; localStorage.setItem('zv_cart', '[]');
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
    document.getElementById('changePassBtn').onclick = () => {
        const oldP = document.getElementById('oldPassInput').value.trim(), newP = document.getElementById('newPassInput').value.trim(), k = user.name.toLowerCase();
        if (!accounts[k] || accounts[k].p !== oldP) return alert('Неверный текущий пароль!');
        if (newP.length < 6) return alert('Минимум 6 символов');
        accounts[k].p = newP; localStorage.setItem('zv_accs', JSON.stringify(accounts));
        document.getElementById('oldPassInput').value = ''; document.getElementById('newPassInput').value = '';
        document.getElementById('passChangeBox').style.display = 'none'; alert('Пароль изменен!');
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
    document.getElementById('newsStyleCompactBtn').onclick = () => { newsStyle = 'compact'; localStorage.setItem('zv_nstyle', 'compact'); drawNews(); };
    document.getElementById('newsStyleLargeBtn').onclick = () => { newsStyle = 'large'; localStorage.setItem('zv_nstyle', 'large'); drawNews(); };

    document.getElementById('buyPremiumBtn').onclick = () => {
        if (!user) return;
        if (user.premium) return alert('ZAVLERON Premium уже активен ⭐');
        user.premium = true; saveUser(); showProf(); alert('ZAVLERON Premium подключен ⭐ Теперь вы можете публиковать посты в News!');
    };
    document.getElementById('toggleAdminPanelBtn').onclick = () => { const b = document.getElementById('adminPanelBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; renderAdmin(); };
    document.getElementById('openMyReviewsBtn').onclick = () => openModal('seller', user.name);
    document.getElementById('closeReviewsBtn').onclick = () => document.getElementById('reviewsModal').style.display = 'none';
    document.getElementById('submitReviewBtn').onclick = () => {
        if (!user) return alert('Войдите в профиль');
        const txt = document.getElementById('reviewTextInput').value.trim(); if (!txt) return;
        if (modalCtx.type === 'news') {
            const p = posts.find(x => x.id === modalCtx.id);
            p.c.push({ a: '@' + user.name, t: txt }); localStorage.setItem('zv_posts', JSON.stringify(posts)); drawNews(); openModal('news', p.id);
        } else {
            if (modalCtx.id.toLowerCase() === user.name.toLowerCase()) return alert('Нельзя оставить отзыв самому себе');
            const k = modalCtx.id.toLowerCase(); if (!reviews[k]) reviews[k] = [];
            reviews[k].unshift({ a: user.name, s: Number(document.getElementById('reviewStars').value), t: txt });
            localStorage.setItem('zv_revs', JSON.stringify(reviews)); drawShop(); openModal('seller', modalCtx.id);
        }
        document.getElementById('reviewTextInput').value = '';
    };

    document.getElementById('closePeerModalBtn').onclick = () => document.getElementById('peerProfileModal').style.display = 'none';
    document.getElementById('peerWriteMsgBtn').onclick = () => { document.getElementById('peerProfileModal').style.display = 'none'; if (activePeer) { goTab('chats'); openDialog(activePeer); } };
    document.getElementById('peerReviewsBtn').onclick = () => { document.getElementById('peerProfileModal').style.display = 'none'; if (activePeer) openModal('seller', activePeer); };

    document.getElementById('loginBtn').onclick = async () => {
        const n = document.getElementById('userNameInput').value.trim().replace(/^@/, ''), p = document.getElementById('userPassInput').value.trim();
        if (n.length < 3 || p.length < 6) return alert('Логин от 3 символов, пароль от 6 символов');
        const k = n.toLowerCase();
        const remote = await sb('zav_users?username=eq.' + encodeURIComponent(k));
        if (remote && remote.length) {
            if (remote[0].password !== p) return alert('Неверный пароль от этого аккаунта!');
            user = { name: remote[0].username, displayName: remote[0].display_name || n, bio: remote[0].bio || 'ZAVLERON Member', bal: Number(remote[0].balance) || 0, ava: remote[0].avatar || '', premium: !!remote[0].premium, verified: false, verifyPending: false, card: remote[0].card_num || ('5536 •••• •••• ' + Math.floor(1000 + Math.random() * 9000)) };
            accounts[k] = { p, u: user };
        } else if (accounts[k]) {
            if (accounts[k].p !== p) return alert('Неверный пароль от этого аккаунта!');
            user = accounts[k].u;
        } else {
            user = { name: n, displayName: n, bio: 'ZAVLERON Member', bal: 0, ava: '', premium: false, verified: false, verifyPending: false, card: '5536 •••• •••• ' + Math.floor(1000 + Math.random() * 9000) };
            accounts[k] = { p, u: user };
            await sb('zav_users', { method: 'POST', body: JSON.stringify({ username: k, password: p, display_name: n, bio: user.bio, avatar: '', balance: 0, premium: false, card_num: user.card }) });
        }
        saveUser(); document.getElementById('userPassInput').value = '';
        showProf(); drawCard(); drawShop(); drawNews(); drawChats();
    };

    document.getElementById('logoutBtn').onclick = () => {
        if (chatPoll) clearInterval(chatPoll);
        localStorage.removeItem('zv_user'); user = null;
        document.getElementById('loginView').style.display = 'block'; document.getElementById('userView').style.display = 'none';
        drawCard(); drawNews(); drawShop();
    };
});
function drawShop() {
    const c = document.getElementById('shopCatalog'); c.innerHTML = '';
    const q = document.getElementById('homeSearchInput').value.toLowerCase().trim();
    const list = market.filter(i => (homeCat === 'all' || i.cat === homeCat) && (!q || i.title.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q)));
    if (!list.length) { c.innerHTML = `<div class="ios-card" style="grid-column:1/-1;"><p class="ios-sub" style="margin:0">${tr('emptyMkt')}</p></div>`; return; }
    list.forEach(i => {
        const d = document.createElement('div'); d.className = 'product';
        const own = user && user.name.toLowerCase() === i.seller.toLowerCase();
        const sAcc = accounts[i.seller.toLowerCase()]?.u;
        const tick = (i.seller === 'ZAVLERON' || sAcc?.verified) ? ' <span class="verif-tick">✓</span>' : '';
        const fakeTag = i.fake ? `<span class="fake-badge">FAKE</span>` : '';
        const btns = own ? `<button type="button" class="btn-del">${tr('delLot')}</button>` : `<button type="button" class="ios-btn-blue sm buy-b">${tr('buyBtn')}</button><button type="button" class="ios-btn-gray sm chat-b">${tr('chatBtn')}</button>`;
        d.innerHTML = `${fakeTag}<div><div class="cat-r">${gTags[i.cat] || ''}<span>${i.cat} • ${i.qty} шт.</span></div><div class="title">${i.title}</div><div class="desc">${i.desc}</div></div><div><span class="seller-link" data-p="${i.seller}">@${i.seller}${tick}</span><div class="bot-row"><span class="price">${i.price} ₽</span><div class="card-btns">${btns}</div></div></div>`;
        d.querySelector('[data-p]').onclick = () => openPeerModal(i.seller);
        if (own) d.querySelector('.btn-del').onclick = () => { market = market.filter(x => x.id !== i.id); localStorage.setItem('zv_mkt', JSON.stringify(market)); drawShop(); };
        else {
            d.querySelector('.buy-b').onclick = () => { cart.push(i); localStorage.setItem('zv_cart', JSON.stringify(cart)); drawCart(); };
            d.querySelector('.chat-b').onclick = () => { if (!user) return alert('Войдите в профиль'); if (i.seller.toLowerCase() === user.name.toLowerCase()) return alert('Нельзя писать самому себе'); goTab('chats'); openDialog(i.seller, `Здравствуйте! По поводу лота «${i.title}» (${i.price} ₽)`); };
        }
        c.appendChild(d);
    });
}

function drawNews() {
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
        if (canDel) d.querySelector('.del-p').onclick = () => { posts = posts.filter(x => x.id !== p.id); localStorage.setItem('zv_posts', JSON.stringify(posts)); drawNews(); };
        d.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
            const k = b.dataset.k;
            if (cur === k) { p.r[k]--; delete reacts[p.id]; } else { if (cur) p.r[cur]--; p.r[k] = (p.r[k] || 0) + 1; reacts[p.id] = k; }
            localStorage.setItem('zv_reacts', JSON.stringify(reacts)); localStorage.setItem('zv_posts', JSON.stringify(posts)); drawNews();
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
        r.querySelector('.ok').onclick = () => { u.verified = true; u.verifyPending = false; localStorage.setItem('zv_accs', JSON.stringify(accounts)); if (user && user.name.toLowerCase() === u.name.toLowerCase()) { user = u; saveUser(); showProf(); } renderAdmin(); drawShop(); };
        vBox.appendChild(r);
    });
    market.forEach(item => {
        const r = document.createElement('div'); r.className = 'admin-lot-row';
        r.innerHTML = `<div><b>${item.title}</b> (@${item.seller})</div><div class="ios-row"><button type="button" class="ios-btn-gray sm fk">${item.fake ? 'Снять FAKE' : 'FAKE'}</button><button type="button" class="btn-del dl">✕</button></div>`;
        r.querySelector('.fk').onclick = () => { item.fake = !item.fake; localStorage.setItem('zv_mkt', JSON.stringify(market)); renderAdmin(); drawShop(); };
        r.querySelector('.dl').onclick = () => { market = market.filter(x => x.id !== item.id); localStorage.setItem('zv_mkt', JSON.stringify(market)); renderAdmin(); drawShop(); };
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
        if (canDel) r.querySelector('button').onclick = () => { arr.splice(idx, 1); localStorage.setItem(type === 'news' ? 'zv_posts' : 'zv_revs', JSON.stringify(type === 'news' ? posts : reviews)); openModal(type, id); if (type === 'news') drawNews(); };
        list.appendChild(r);
    });
    document.getElementById('reviewsModal').style.display = 'flex';
}

function drawCart() {
    document.getElementById('cartBadge').textContent = cart.length;
    const l = document.getElementById('cartList'), s = document.getElementById('cartSummary'); l.innerHTML = '';
    if (!cart.length) { l.innerHTML = `<div class="ios-card"><p class="ios-sub" style="margin:0">${tr('emptyCart')}</p></div>`; s.style.display = 'none'; return; }
    let tot = 0;
    cart.forEach((x, idx) => { tot += x.price; const r = document.createElement('div'); r.className = 'cart-item'; r.innerHTML = `<div><b>${x.title}</b><div class="ios-sub" style="margin:0">${x.price} ₽</div></div><button type="button" class="ios-btn-gray sm">${tr('delItem')}</button>`; r.querySelector('button').onclick = () => { cart.splice(idx, 1); localStorage.setItem('zv_cart', JSON.stringify(cart)); drawCart(); }; l.appendChild(r); });
    document.getElementById('cartTotal').textContent = tot + ' ₽'; s.style.display = 'block';
}

function drawCard() {
    const b = user ? (user.bal || 0) : 0;
    document.getElementById('balanceText').textContent = b.toLocaleString('ru-RU') + ' ₽';
    document.getElementById('cardHolderText').textContent = user ? '@' + user.name : 'ГОСТЬ';
    document.getElementById('cardNumberText').textContent = user ? user.card : '5536 •••• •••• 0000';
    const sub = document.getElementById('profCardSub'); if (sub) sub.textContent = `Баланс: ${b.toLocaleString('ru-RU')} ₽`;
}

function drawCard() {
    const b = user ? (user.bal || 0) : 0;
    document.getElementById('balanceText').textContent = b.toLocaleString('ru-RU') + ' ₽';
    document.getElementById('cardHolderText').textContent = user ? '@' + user.name : 'ГОСТЬ';
    document.getElementById('cardNumberText').textContent = user ? user.card : '5536 •••• •••• 0000';
    const sub = document.getElementById('profCardSub');
    if (sub) sub.textContent = `Баланс: ${b.toLocaleString('ru-RU')} ₽`;
}

function showProf() {
    const tick = user.verified ? ' <span class="verif-tick">✓</span>' : '';
    const star = user.premium ? ' ⭐' : '';
    document.getElementById('displayUser').innerHTML = (user.displayName || user.name) + tick + star;
    document.getElementById('usernameVal').textContent = '@' + user.name;
    document.getElementById('bioTextVal').textContent = user.bio || 'ZAVLERON Member';
    document.getElementById('verifyStatusSub').textContent = user.verified ? 'Подтвержден ✓' : (user.verifyPending ? 'На проверке...' : 'Получить синюю галочку ✓');
    document.getElementById('premStatusSub').textContent = user.premium ? 'Активна ⭐ (посты в News открыты)' : 'Подключить в один клик ⭐';
    document.getElementById('toggleAdminPanelBtn').style.display = isAdmin(user) ? 'flex' : 'none';
    const img = document.getElementById('userAvatarImg'), letEl = document.getElementById('userAvatarLetter');
    if (user.ava) { img.src = user.ava; img.style.display = 'block'; letEl.style.display = 'none'; }
    else { img.style.display = 'none'; letEl.style.display = 'block'; letEl.textContent = (user.displayName || user.name).charAt(0).toUpperCase(); }
    document.getElementById('loginView').style.display = 'none';
    document.getElementById('userView').style.display = 'block';
}
