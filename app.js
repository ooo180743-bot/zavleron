const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'sb_publishable_fmW8gZKNFdPAJjULg7JIMQ_konzZ_aI';
const db = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const officialShopItems = [
    { id: 's1', title: '50 Telegram Stars', cat: 'Официально', desc: 'Мгновенная отправка по юзернейму.', price: 78 },
    { id: 's2', title: '75 Telegram Stars', cat: 'Официально', desc: 'Мгновенная отправка по юзернейму.', price: 117 },
    { id: 's3', title: '100 Telegram Stars', cat: 'Официально', desc: 'Мгновенная отправка по юзернейму.', price: 155 },
    { id: 's4', title: '150 Telegram Stars', cat: 'Официально', desc: 'Мгновенная отправка по юзернейму.', price: 232 },
    { id: 's5', title: '250 Telegram Stars', cat: 'Официально', desc: 'Мгновенная отправка по юзернейму.', price: 387 },
    { id: 's6', title: '350 Telegram Stars', cat: 'Официально', desc: 'Мгновенная отправка по юзернейму.', price: 549 },
    { id: 's7', title: '500 Telegram Stars', cat: 'Официально', desc: 'Мгновенная отправка по юзернейму.', price: 779 },
    { id: 's8', title: '750 Telegram Stars', cat: 'Официально', desc: 'Мгновенная отправка по юзернейму.', price: 1159 },
    { id: 's9', title: '1 000 Telegram Stars', cat: 'Официально', desc: 'Мгновенная отправка по юзернейму.', price: 1549 }
];

let currentUser = JSON.parse(localStorage.getItem('zav_tg_user')) || null;
let savedTheme = localStorage.getItem('zav_theme_v3') || 'dark';
let marketItems = [];
let cart = JSON.parse(localStorage.getItem('zav_cart_v3')) || [];

function isValidText(str) {
    const hasVowels = /[аеёиоуыэюяaeiouy]/i.test(str);
    const hasRepeats = /(.)\1{3,}/i.test(str);
    return hasVowels && !hasRepeats;
}

async function loginOrRegisterUser(tgId, username, firstName) {
    if (!db) return { tg_id: tgId, username: username, first_name: firstName, balance: 0 };

    const { data, error } = await db
        .from('users')
        .upsert({
            tg_id: tgId,
            username: username,
            first_name: firstName
        }, { onConflict: 'tg_id' })
        .select()
        .single();

    if (!error && data) return data;
    return { tg_id: tgId, username: username, first_name: firstName, balance: 0 };
}

document.addEventListener('DOMContentLoaded', async () => {
    renderShop();
    updateCartUI();

    if (savedTheme === 'light') {
        document.body.classList.add('light');
        document.getElementById('themeBtn').textContent = 'Темная';
    }

    // 1. Автоматический вход, если сайт открыт внутри Telegram Mini App
    const tgApp = window.Telegram && window.Telegram.WebApp;
    if (tgApp && tgApp.initDataUnsafe && tgApp.initDataUnsafe.user) {
        tgApp.ready();
        tgApp.expand();
        const tgUser = tgApp.initDataUnsafe.user;
        currentUser = await loginOrRegisterUser(
            tgUser.id,
            tgUser.username || ('id' + tgUser.id),
            tgUser.first_name || 'Пользователь'
        );
        localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
    } else if (currentUser && db) {
        // Обновляем актуальный баланс из облака
        const { data } = await db.from('users').select('*').eq('tg_id', currentUser.tg_id).single();
        if (data) {
            currentUser = data;
            localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
        }
    }

    if (currentUser) {
        showProfile(currentUser);
    }
    updateBalanceUI();

    await loadMarketFromCloud();
    document.getElementById('themeBtn').addEventListener('click', () => {
        document.body.classList.toggle('light');
        const isLight = document.body.classList.contains('light');
        document.getElementById('themeBtn').textContent = isLight ? 'Темная' : 'Светлая';
        localStorage.setItem('zav_theme_v3', isLight ? 'light' : 'dark');
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.getAttribute('data-tab');
            document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            document.getElementById('tab-' + tab).classList.add('active');
            btn.classList.add('active');
        });
    });

    document.getElementById('searchInput').addEventListener('input', renderMarket);
    document.getElementById('maxPriceInput').addEventListener('input', renderMarket);

    document.getElementById('toggleSellFormBtn').addEventListener('click', () => {
        if (!currentUser) return alert('Сначала войдите в разделе «Профиль»');
        const box = document.getElementById('sellFormBox');
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });

    document.getElementById('cancelSellBtn').addEventListener('click', () => {
        document.getElementById('sellFormBox').style.display = 'none';
    });

    document.getElementById('publishBtn').addEventListener('click', async () => {
        if (!currentUser) return alert('Авторизуйтесь в разделе «Профиль»');

        const cat = document.getElementById('pCat').value;
        const title = document.getElementById('pTitle').value.trim();
        const desc = document.getElementById('pDesc').value.trim();
        const price = Number(document.getElementById('pPrice').value);

        if (!cat) return alert('Выберите категорию');
        if (title.length < 4 || title.length > 35 || !isValidText(title)) {
            return alert('Введите осмысленное название товара (от 4 до 35 символов)');
        }
        if (desc.length < 10 || desc.length > 80 || !isValidText(desc)) {
            return alert('Введите нормальное описание (от 10 до 80 символов)');
        }
        if (!price || price < 50 || price > 50000) {
            return alert('Цена должна быть от 50 до 50 000 ₽');
        }

        if (db) {
            const { error } = await db.from('market_items').insert({
                seller_id: currentUser.tg_id,
                seller_name: currentUser.username,
                category: cat,
                title: title,
                description: desc,
                price: price
            });
            if (error) return alert('Ошибка публикации: ' + error.message);
            await loadMarketFromCloud();
        } else {
            marketItems.unshift({
                title: title,
                category: cat,
                description: desc,
                price: price,
                seller_name: currentUser.username
            });
            renderMarket();
        }

        document.getElementById('pCat').value = '';
        document.getElementById('pTitle').value = '';
        document.getElementById('pDesc').value = '';
        document.getElementById('pPrice').value = '';
        document.getElementById('sellFormBox').style.display = 'none';
        alert('Объявление опубликовано в Market!');
    });

    document.getElementById('addFundsBtn').addEventListener('click', () => {
        if (!currentUser) return alert('Сначала войдите в разделе «Профиль»');
        const amount = Number(document.getElementById('customAmountInput').value);
        if (!amount || amount < 10 || amount > 100000) {
            return alert('Введите сумму от 10 до 100 000 ₽');
        }
        document.getElementById('customAmountInput').value = '';
        alert(`Заявка на пополнение карты Zavli на ${amount.toLocaleString('ru-RU')} ₽ создана для @${currentUser.username}.\n\nОжидается оплата по СБП.`);
    });

    document.getElementById('checkoutBtn').addEventListener('click', async () => {
        if (!currentUser) return alert('Войдите в профиль для оплаты');
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        const bal = currentUser.balance || 0;

        if (bal < total) {
            return alert(`Недостаточно средств на карте Zavli. Пополните счет через СБП на ${(total - bal).toLocaleString('ru-RU')} ₽`);
        }

        const newBal = bal - total;
        if (db) {
            const { error } = await db.from('users').update({ balance: newBal }).eq('tg_id', currentUser.tg_id);
            if (error) return alert('Ошибка оплаты: ' + error.message);
        }

        currentUser.balance = newBal;
        localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
        cart = [];
        localStorage.setItem('zav_cart_v3', JSON.stringify(cart));
        updateBalanceUI();
        updateCartUI();
        alert('Заказ успешно оплачен с карты Zavli!');
    });

    document.getElementById('loginBtn').addEventListener('click', async () => {
        const rawNick = document.getElementById('userNameInput').value.trim().replace(/^@/, '');
        if (rawNick.length < 3 || !isValidText(rawNick)) {
            return alert('Введите корректный Telegram @username (от 3 символов, без случайного набора букв)');
        }

        const regCount = Number(localStorage.getItem('zav_reg_count')) || 0;
        if (regCount >= 2) {
            return alert('Достигнут лимит смены аккаунтов в браузере. Откройте сайт через бота в Telegram.');
        }

        const fakeId = Math.abs(rawNick.split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0));
        currentUser = await loginOrRegisterUser(fakeId, rawNick, rawNick);
        localStorage.setItem('zav_reg_count', regCount + 1);
        localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
        showProfile(currentUser);
        updateBalanceUI();
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('zav_tg_user');
        currentUser = null;
        document.getElementById('loginView').style.display = 'block';
        document.getElementById('userView').style.display = 'none';
        updateBalanceUI();
    });
});

async function loadMarketFromCloud() {
    if (!db) {
        renderMarket();
        return;
    }
    const { data, error } = await db.from('market_items').select('*').order('created_at', { ascending: false });
    if (!error && data) {
        marketItems = data;
    }
    renderMarket();
}

function renderShop() {
    const container = document.getElementById('shopCatalog');
    container.innerHTML = '';
    officialShopItems.forEach(item => {
        container.appendChild(createProductCard(item));
    });
}

function renderMarket() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const maxPrice = Number(document.getElementById('maxPriceInput').value);
    const container = document.getElementById('marketCatalog');
    container.innerHTML = '';

    const filtered = marketItems.filter(item => {
        const title = (item.title || '').toLowerCase();
        const cat = (item.category || '').toLowerCase();
        const matchText = title.includes(query) || cat.includes(query);
        const matchPrice = !maxPrice || item.price <= maxPrice;
        return matchText && matchPrice;
    });

    if (filtered.length === 0) {
        container.innerHTML = '<div class="apple-panel"><p class="panel-desc" style="margin:0;">В Market пока нет активных объявлений.</p></div>';
        return;
    }

    filtered.forEach(item => {
        container.appendChild(createProductCard({
            title: item.title,
            cat: item.category,
            desc: item.description,
            price: item.price,
            seller: item.seller_name
        }));
    });
}

function createProductCard(item) {
    const card = document.createElement('div');
    card.className = 'product';
    card.innerHTML = `
        <div>
            <div class="tag">${item.cat}${item.seller ? ' • @' + item.seller : ''}</div>
            <div class="title">${item.title}</div>
            <div class="desc">${item.desc}</div>
        </div>
        <div class="bottom-row">
            <span class="price">${item.price.toLocaleString('ru-RU')} ₽</span>
            <button class="apple-btn add-cart-btn">В корзину</button>
        </div>
    `;
    card.querySelector('.add-cart-btn').addEventListener('click', () => {
        cart.push({ title: item.title, price: item.price });
        localStorage.setItem('zav_cart_v3', JSON.stringify(cart));
        updateCartUI();
    });
    return card;
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const list = document.getElementById('cartList');
    const summary = document.getElementById('cartSummary');
    const totalEl = document.getElementById('cartTotal');

    badge.textContent = cart.length > 0 ? `(${cart.length})` : '';
    list.innerHTML = '';

    if (cart.length === 0) {
        list.innerHTML = '<div class="apple-panel"><p class="panel-desc" style="margin:0;">Ваша корзина пуста.</p></div>';
        summary.style.display = 'none';
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div>
                <div class="title" style="margin-bottom:2px; font-size:1.05rem;">${item.title}</div>
                <div class="price" style="font-size:0.9rem; color:var(--subtext);">${item.price.toLocaleString('ru-RU')} ₽</div>
            </div>
            <button class="apple-btn-outline remove-btn">Удалить</button>
        `;
        row.querySelector('.remove-btn').addEventListener('click', () => {
            cart.splice(index, 1);
            localStorage.setItem('zav_cart_v3', JSON.stringify(cart));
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
}

function showProfile(user) {
    document.getElementById('displayUser').textContent = '@' + user.username;
    document.getElementById('loginView').style.display = 'none';
    document.getElementById('userView').style.display = 'block';
}
