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

const gamesItems = [
    { id: 'g1', title: '400 Robux', cat: 'Roblox', desc: 'Зачисление по нику или геймпассу.', price: 499 },
    { id: 'g2', title: '800 Robux', cat: 'Roblox', desc: 'Зачисление по нику или геймпассу.', price: 980 },
    { id: 'g3', title: 'Minecraft Java & Bedrock', cat: 'Minecraft', desc: 'Лицензионный ключ активации.', price: 1890 },
    { id: 'g4', title: '1720 Minecoins', cat: 'Minecraft', desc: 'Код пополнения для Minecraft Marketplace.', price: 790 },
    { id: 'g5', title: '80 Гемов', cat: 'Brawl Stars', desc: 'Официальное пополнение по Supercell ID.', price: 479 },
    { id: 'g6', title: '170 Гемов', cat: 'Brawl Stars', desc: 'Официальное пополнение по Supercell ID.', price: 949 },
    { id: 'g7', title: '325 UC', cat: 'PUBG Mobile', desc: 'Мгновенная доставка по Player ID.', price: 459 },
    { id: 'g8', title: '660 UC', cat: 'PUBG Mobile', desc: 'Мгновенная доставка по Player ID.', price: 899 }
];

let currentUser = JSON.parse(localStorage.getItem('zav_tg_user')) || null;
let savedAccounts = JSON.parse(localStorage.getItem('zav_accounts_v3')) || {};
let savedTheme = localStorage.getItem('zav_theme_v9') || 'light';
let marketItems = JSON.parse(localStorage.getItem('zav_market_v9')) || [];
let cart = JSON.parse(localStorage.getItem('zav_cart_v9')) || [];
let activeGameFilter = 'all';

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
    renderShop();
    renderGames();
    updateCartUI();

    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        document.getElementById('themeBtn').textContent = 'Темная';
    }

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

    document.getElementById('themeBtn').addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        document.getElementById('themeBtn').textContent = isDark ? 'Темная' : 'Светлая';
        localStorage.setItem('zav_theme_v9', isDark ? 'dark' : 'light');
    });

    document.querySelectorAll('.dock-item[data-tab], .glass-pill[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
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
        const qty = Number(document.getElementById('pQty').value) || 1;
        const price = Number(document.getElementById('pPrice').value);

        if (!cat) return alert('Выберите категорию');
        if (title.length < 4 || title.length > 35 || !isValidText(title)) {
            return alert('Введите осмысленное название товара (от 4 до 35 символов)');
        }
        if (desc.length < 10 || desc.length > 80 || !isValidText(desc)) {
            return alert('Введите нормальное описание (от 10 до 80 символов)');
        }
        if (qty < 1 || qty > 1000) {
            return alert('Количество должно быть от 1 до 1000 шт.');
        }
        if (!price || price < 50 || price > 50000) {
            return alert('Цена должна быть от 50 до 50 000 ₽');
        }

        const uniqueId = 'item_' + Date.now();
        const newItem = {
            id: uniqueId,
            seller_id: currentUser.tg_id,
            seller_name: currentUser.username,
            category: cat,
            title: title,
            description: desc,
            qty: qty,
            price: price
        };

        marketItems.unshift(newItem);
        localStorage.setItem('zav_market_v9', JSON.stringify(marketItems));
        renderMarket();

        try {
            await sbFetch('market_items', {
                method: 'POST',
                body: JSON.stringify({
                    seller_id: currentUser.tg_id,
                    seller_name: currentUser.username,
                    category: cat,
                    title: `${title} (${qty} шт.)`,
                    description: desc,
                    price: price
                })
            });
        } catch (e) {}

        document.getElementById('pCat').value = '';
        document.getElementById('pTitle').value = '';
        document.getElementById('pDesc').value = '';
        document.getElementById('pQty').value = '';
        document.getElementById('pPrice').value = '';
        document.getElementById('sellFormBox').style.display = 'none';
        alert('Объявление опубликовано!');
    });

    // Открытие выбора фото по клику на кружок или кнопку «Изменить фото»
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
                canvas.width = 200;
                canvas.height = 200;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, 200, 200);
                const compressedAvatar = canvas.toDataURL('image/jpeg', 0.8);

                const key = currentUser.username.toLowerCase();
                currentUser.avatar = compressedAvatar;
                if (savedAccounts[key]) {
                    savedAccounts[key].user.avatar = compressedAvatar;
                    localStorage.setItem('zav_accounts_v3', JSON.stringify(savedAccounts));
                }
                localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
                showProfile(currentUser);
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    });

    // Смена пароля
    document.getElementById('changePassBtn').addEventListener('click', () => {
        if (!currentUser) return;
        const oldP = document.getElementById('oldPassInput').value.trim();
        const newP = document.getElementById('newPassInput').value.trim();
        const key = currentUser.username.toLowerCase();

        if (!savedAccounts[key] || savedAccounts[key].password !== oldP) {
            return alert('Текущий пароль введен неверно');
        }
        if (newP.length < 6) {
            return alert('Новый пароль должен быть не короче 6 символов');
        }

        savedAccounts[key].password = newP;
        localStorage.setItem('zav_accounts_v3', JSON.stringify(savedAccounts));
        document.getElementById('oldPassInput').value = '';
        document.getElementById('newPassInput').value = '';
        alert('Пароль успешно изменен!');
    });
    document.getElementById('addFundsBtn').addEventListener('click', () => {
        if (!currentUser) return alert('Сначала войдите в разделе «Профиль»');
        const amount = Number(document.getElementById('customAmountInput').value);
        if (!amount || amount < 10 || amount > 100000) {
            return alert('Введите сумму от 10 до 100 000 ₽');
        }
        document.getElementById('customAmountInput').value = '';
        alert(`Заявка на пополнение карты на ${amount.toLocaleString('ru-RU')} ₽ создана для @${currentUser.username}.\n\nОжидается оплата по СБП.`);
    });

    document.getElementById('checkoutBtn').addEventListener('click', async () => {
        if (!currentUser) return alert('Войдите в профиль для оплаты');
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        const bal = currentUser.balance || 0;

        if (bal < total) {
            return alert(`Недостаточно средств на карте. Пополните счет через СБП на ${(total - bal).toLocaleString('ru-RU')} ₽`);
        }

        const recipient = prompt('Введите Telegram @username или игровой ID получателя:', '@' + currentUser.username);
        if (!recipient || recipient.trim().length < 3) {
            return alert('Оплата отменена: не указан получатель.');
        }

        const cleanRecipient = recipient.trim().replace(/^@/, '');
        const itemsText = cart.map(i => i.title).join(', ');
        const newBal = bal - total;

        try {
            await sbFetch(`users?tg_id=eq.${currentUser.tg_id}`, {
                method: 'PATCH',
                body: JSON.stringify({ balance: newBal })
            });
            await sbFetch('orders', {
                method: 'POST',
                body: JSON.stringify({
                    buyer_id: currentUser.tg_id,
                    buyer_username: currentUser.username,
                    recipient_username: cleanRecipient,
                    items: itemsText,
                    total_price: total
                })
            });
        } catch (e) {}

        currentUser.balance = newBal;
        localStorage.setItem('zav_tg_user', JSON.stringify(currentUser));
        cart = [];
        localStorage.setItem('zav_cart_v9', JSON.stringify(cart));
        updateBalanceUI();
        updateCartUI();
        alert(`Заказ оплачен! Товар скоро поступит для ${cleanRecipient}.`);
    });

    document.getElementById('loginBtn').addEventListener('click', async () => {
        const rawNick = document.getElementById('userNameInput').value.trim().replace(/^@/, '');
        const pass = document.getElementById('userPassInput').value.trim();

        if (rawNick.length < 3 || !isValidText(rawNick)) {
            return alert('Введите корректный Telegram @username (от 3 символов)');
        }
        if (pass.length < 6) {
            return alert('Пароль должен содержать минимум 6 символов');
        }

        const key = rawNick.toLowerCase();
        if (savedAccounts[key]) {
            if (savedAccounts[key].password !== pass) {
                return alert('Неверный пароль для этого аккаунта');
            }
            currentUser = savedAccounts[key].user;
        } else {
            const fakeId = Math.abs(key.split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0));
            const newUser = {
                tg_id: fakeId,
                username: rawNick,
                first_name: rawNick,
                balance: 0,
                avatar: '',
                cardNumber: generateCardDigits(rawNick)
            };
            savedAccounts[key] = { password: pass, user: newUser };
            localStorage.setItem('zav_accounts_v3', JSON.stringify(savedAccounts));
            currentUser = newUser;

            try {
                await sbFetch('users', {
                    method: 'POST',
                    body: JSON.stringify({ tg_id: fakeId, username: rawNick, first_name: rawNick, balance: 0 })
                });
            } catch (e) {}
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

async function loadMarketFromCloud() {
    try {
        const data = await sbFetch('market_items?select=*&order=created_at.desc');
        if (data && data.length > 0) {
            marketItems = data;
            localStorage.setItem('zav_market_v9', JSON.stringify(marketItems));
        }
    } catch (e) {}
    renderMarket();
}

function deleteMarketItem(itemId) {
    if (!confirm('Снять это объявление с продажи?')) return;
    marketItems = marketItems.filter(i => String(i.id) !== String(itemId));
    localStorage.setItem('zav_market_v9', JSON.stringify(marketItems));
    renderMarket();
    sbFetch(`market_items?id=eq.${itemId}`, { method: 'DELETE' }).catch(() => {});
}

function renderShop() {
    const container = document.getElementById('shopCatalog');
    container.innerHTML = '';
    officialShopItems.forEach(item => container.appendChild(createProductCard(item)));
}

function renderGames() {
    const container = document.getElementById('gamesCatalog');
    if (!container) return;
    container.innerHTML = '';
    const filtered = activeGameFilter === 'all'
        ? gamesItems
        : gamesItems.filter(item => item.cat === activeGameFilter);
    filtered.forEach(item => container.appendChild(createProductCard(item)));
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
        container.innerHTML = '<div class="glass-panel"><p class="panel-desc" style="margin:0;">В Market пока нет активных объявлений.</p></div>';
        return;
    }

    filtered.forEach(item => {
        const isOwner = currentUser && item.seller_name && item.seller_name.toLowerCase() === currentUser.username.toLowerCase();
        const qtyBadge = item.qty ? ` • В наличии: ${item.qty} шт.` : '';
        container.appendChild(createProductCard({
            id: item.id,
            title: item.title,
            cat: item.category + qtyBadge,
            desc: item.description,
            price: item.price,
            seller: item.seller_name,
            isOwner: isOwner
        }));
    });
}

function createProductCard(item) {
    const card = document.createElement('div');
    card.className = 'product';
    const actionHtml = item.isOwner
        ? `<button type="button" class="danger-btn remove-lot-btn">Снять</button>`
        : `<button type="button" class="apple-btn add-cart-btn">В корзину</button>`;

    card.innerHTML = `
        <div>
            <div class="tag">${item.cat}${item.seller ? ' • @' + item.seller : ''}</div>
            <div class="title">${item.title}</div>
            <div class="desc">${item.desc}</div>
        </div>
        <div class="bottom-row">
            <span class="price">${item.price.toLocaleString('ru-RU')} ₽</span>
            ${actionHtml}
        </div>
    `;

    if (item.isOwner) {
        card.querySelector('.remove-lot-btn').addEventListener('click', () => deleteMarketItem(item.id));
    } else {
        card.querySelector('.add-cart-btn').addEventListener('click', () => {
            cart.push({ title: item.title, price: item.price });
            localStorage.setItem('zav_cart_v9', JSON.stringify(cart));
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
        list.innerHTML = '<div class="glass-panel"><p class="panel-desc" style="margin:0;">Ваша корзина пуста.</p></div>';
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
            <button type="button" class="apple-btn-outline remove-btn">Удалить</button>
        `;
        row.querySelector('.remove-btn').addEventListener('click', () => {
            cart.splice(index, 1);
            localStorage.setItem('zav_cart_v9', JSON.stringify(cart));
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
    if (holder) {
        holder.textContent = currentUser ? `@${currentUser.username}` : 'ГОСТЬ';
    }
    if (num) {
        num.textContent = currentUser ? (currentUser.cardNumber || generateCardDigits(currentUser.username)) : '5536 •••• •••• 0000';
    }
}

function showProfile(user) {
    document.getElementById('displayUser').textContent = '@' + user.username;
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
