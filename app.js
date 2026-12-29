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
                <button type="button" class="react-chip open-news-comm" style="margin-left:auto;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    ${post.comments.length}
                </button>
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
            div.querySelector('.reply-link').addEventListener('click', () => {
                input.value = `${c.author}, `;
                input.focus();
            });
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
            div.querySelector('.reply-link').addEventListener('click', () => {
                input.value = `@${rev.author}, `;
                input.focus();
            });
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
        container.appendChild(createProductCard({
            title: item.title, cat: t('officialTag'), desc: t('instantDesc'), price: item.price
        }));
    });
}

function renderGames() {
    const container = document.getElementById('gamesCatalog');
    if (!container) return;
    container.innerHTML = '';
    const filtered = activeGameFilter === 'all' ? gamesItems : gamesItems.filter(item => item.cat === activeGameFilter);
    filtered.forEach(item => {
        container.appendChild(createProductCard({
            title: item.title, cat: item.cat,
            desc: savedLang === 'en' ? item.descEn : item.descRu, price: item.price
        }));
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
        container.appendChild(createProductCard({
            id: item.id, title: item.title, cat: item.category + qtyBadge,
            desc: item.description, price: item.price, seller: item.seller_name, isOwner
        }));
    });
}

function createProductCard(item) {
    const card = document.createElement('div');
    card.className = 'product';
    const actionHtml = item.isOwner
        ? `<button type="button" class="danger-btn remove-lot-btn">${t('removeLot')}</button>`
        : `<button type="button" class="apple-btn add-cart-btn">${t('addCart')}</button>`;

    let sellerRow = '';
    if (item.seller) {
        const r = getSellerRating(item.seller);
        sellerRow = `<div class="seller-meta-row"><span>@${item.seller}</span><button type="button" class="rating-pill open-rev-btn">★ ${r.avg} (${r.count})</button></div>`;
    }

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
