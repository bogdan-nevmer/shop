let currentCategory = 'all';
let currentBrand = 'all';

function getFilteredProducts() {
    return products.filter(product => {
        const categoryMatch = currentCategory === 'all' || product.category === currentCategory;
        const brandMatch = currentBrand === 'all' || product.brand === currentBrand;
        return categoryMatch && brandMatch;
    });
}

function renderCatalog() {
    const filtered = getFilteredProducts();
    const catalog = document.getElementById('catalog');
    
    if (filtered.length === 0) {
        catalog.innerHTML = '<div class="no-products">😕 Нет товаров в выбранной категории</div>';
        return;
    }
    
    catalog.innerHTML = filtered.map(product => {
        const brandNames = {
            'nasty': 'Nasty Juice',
            'vaporesso': 'Vaporesso',
            'geekvape': 'GeekVape',
            'husky': 'Husky',
            'five': 'Five Salts'
        };
        
        const categoryNames = {
            'liquid': 'Жидкость',
            'pod': 'Под',
            'coils': 'Испаритель'
        };
        
        return `
            <div class="product-card">
                <p class="brand">${brandNames[product.brand]} • ${categoryNames[product.category]}</p>
                <h3>${product.name}</h3>
                <p class="description">${product.description}</p>
                <p class="price">${product.price} BYN</p>
                <button class="add-btn" onclick="addToCart(${product.id})">✨ Добавить в корзину</button>
            </div>
        `;
    }).join('');
}

function filterProducts() {
    const categoryRadio = document.querySelector('input[name="category"]:checked');
    const brandRadio = document.querySelector('input[name="brand"]:checked');
    
    currentCategory = categoryRadio ? categoryRadio.value : 'all';
    currentBrand = brandRadio ? brandRadio.value : 'all';
    
    renderCatalog();
}

function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function checkout() {
    if (cart.length === 0) {
        alert('📦 Корзина пуста! Добавьте товары.');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let message = '✅ Заказ оформлен!\n\n';
    message += '📋 Ваши товары:\n';
    cart.forEach(item => {
        message += `• ${item.name} × ${item.quantity} = ${item.price * item.quantity} BYN\n`;
    });
    message += `\n💰 Итого: ${total} BYN\n\n`;
    message += 'Свяжитесь с продавцом для оплаты и получения заказа.';
    
    alert(message);
    
    cart = [];
    updateCart();
    toggleCart();
}

document.getElementById('cart-modal').addEventListener('click', function(e) {
    if (e.target === this) toggleCart();
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        toggleCart();
        if (document.getElementById('sidebar').classList.contains('active')) {
            toggleMenu();
        }
    }
});

document.addEventListener('DOMContentLoaded', function() {
    renderCatalog();
    updateCart();
});