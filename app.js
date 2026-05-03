// Products Data
const products = [
    {
        id: 1,
        name: "Minimalist Linen Shirt",
        category: "Shirts",
        price: 8500,
        img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1976&auto=format&fit=crop",
        colors: [
            { name: "White", hex: "#FFFFFF" },
            { name: "Sand", hex: "#E5D3B3" },
            { name: "Olive", hex: "#556B2F" }
        ],
        sizes: ["S", "M", "L", "XL"],
        description: "Crafted from premium European flax, this linen shirt offers unmatched breathability and a natural texture that softens with every wash. Perfect for layering or wearing on its own.",
        features: ["100% Organic Linen", "Breathable Fabric", "Ethically Made in Portugal"],
        styleNotes: "Pair it with our Tailored Wool Trousers for a sophisticated summer look."
    },
    {
        id: 2,
        name: "Tailored Wool Trousers",
        category: "Trousers",
        price: 12500,
        img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop",
        colors: [
            { name: "Charcoal", hex: "#36454F" },
            { name: "Navy", hex: "#000080" },
            { name: "Black", hex: "#000000" }
        ],
        sizes: ["30", "32", "34", "36"],
        description: "Our signature trousers are cut from high-twist virgin wool, providing a sharp silhouette with natural wrinkle resistance. A timeless staple for the modern wardrobe.",
        features: ["100% Virgin Wool", "Natural Stretch", "Double-stitched Seams"],
        styleNotes: "Elevate your office attire by pairing these with a crisp white shirt."
    },
    {
        id: 3,
        name: "Oversized Cotton Trench",
        category: "Outerwear",
        price: 24000,
        img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop",
        colors: [
            { name: "Beige", hex: "#F5F5DC" },
            { name: "Khaki", hex: "#C3B091" }
        ],
        sizes: ["S/M", "L/XL"],
        description: "A modern take on a classic icon. This trench is made from water-repellent Japanese cotton gabardine, featuring a relaxed fit that layers effortlessly over knitwear.",
        features: ["Water-repellent Finish", "Japanese Gabardine", "Detachable Belt"],
        styleNotes: "Wear it open over a minimalist hoodie for an effortless urban look."
    },
    {
        id: 4,
        name: "Leather Chelsea Boots",
        category: "Footwear",
        price: 18500,
        img: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1935&auto=format&fit=crop",
        colors: [
            { name: "Tan", hex: "#D2B48C" },
            { name: "Dark Brown", hex: "#654321" },
            { name: "Black", hex: "#000000" }
        ],
        sizes: ["40", "41", "42", "43", "44"],
        description: "Meticulously handcrafted from full-grain Italian leather, these Chelsea boots feature a sleek profile and a durable Goodyear welt construction.",
        features: ["Full-grain Italian Leather", "Goodyear Welted", "Comfort Cushioned Insole"],
        styleNotes: "These boots transition perfectly from casual denim to tailored suits."
    }
];

// State
let cart = [];
let currentSelection = {
    productId: null,
    color: null,
    size: null
};

// Elements
const productGrid = document.getElementById('productGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartTrigger = document.getElementById('cartTrigger');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.querySelector('.cart-count');
const cartTotalValue = document.getElementById('cartTotalValue');

// Checkout Elements
const checkoutModal = document.getElementById('checkoutModal');
const checkoutTrigger = document.getElementById('checkoutTrigger');
const closeModal = document.getElementById('closeModal');
const orderForm = document.getElementById('orderForm');
const summaryTotal = document.getElementById('summaryTotal');
const successToast = document.getElementById('successToast');

// Product Detail Modal Elements
const productDetailModal = document.getElementById('productDetailModal');
const productDetailGrid = document.getElementById('productDetailGrid');
const closeProductModal = document.getElementById('closeProductModal');

// Mobile Menu Elements
const menuTrigger = document.getElementById('menuTrigger');
const navLinks = document.querySelector('.nav-links');

// --- Telegram Configuration ---
// IMPORTANT: Replace these with your actual Bot Token and Chat ID
const TELEGRAM_BOT_TOKEN = '8213388771:AAF6ZxnG6MlqlLeEfrtBUj8_OIiAdy7s8fc';
const TELEGRAM_CHAT_ID = '5601085081';

// --- Security Utils ---
function escapeHTML(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// --- Initialization ---

function init() {
    renderProducts();
    setupEventListeners();
    console.log('VOLER initialized.');
}

// --- Rendering Product Grid ---

function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="openProductDetail(${product.id})">
            <div class="product-image-container">
                <img src="${product.img}" alt="${escapeHTML(product.name)}" class="product-image">
                <div class="add-to-cart-overlay">View Details</div>
            </div>
            <div class="product-info">
                <div class="product-category">${escapeHTML(product.category)}</div>
                <h3 class="product-name">${escapeHTML(product.name)}</h3>
                <div class="product-price">${product.price.toLocaleString()} DZD</div>
            </div>
        </div>
    `).join('');
}

// --- Product Detail Modal Logic ---

window.openProductDetail = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentSelection = {
        productId: product.id,
        color: product.colors[0].name,
        size: product.sizes[0]
    };
    renderProductDetail(product);
    productDetailModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

function renderProductDetail(product) {
    productDetailGrid.innerHTML = `
        <div class="product-detail-image-container">
            <img src="${product.img}" alt="${escapeHTML(product.name)}">
        </div>
        <div class="product-detail-info">
            <div class="product-page-header">
                <div class="product-category">${escapeHTML(product.category)}</div>
                <h1 class="product-name">${escapeHTML(product.name)}</h1>
                <div class="product-price">${product.price.toLocaleString()} DZD</div>
            </div>
            
            <p class="product-long-description">${escapeHTML(product.description)}</p>

            <div class="product-options">
                <div class="option-section">
                    <span class="option-label">Select Color: <span id="modal-color-name">${escapeHTML(currentSelection.color)}</span></span>
                    <div class="color-swatches">
                        ${product.colors.map(color => `
                            <div class="swatch ${currentSelection.color === color.name ? 'active' : ''}" 
                                 style="background-color: ${escapeHTML(color.hex)};" 
                                 onclick="selectModalColor('${escapeHTML(color.name)}')"
                                 title="${escapeHTML(color.name)}"></div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="option-section">
                    <span class="option-label">Select Size:</span>
                    <div class="size-options">
                        ${product.sizes.map(size => `
                            <button class="size-btn ${currentSelection.size === size ? 'active' : ''}" 
                                    onclick="selectModalSize('${escapeHTML(size)}')">${escapeHTML(size)}</button>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <button class="add-to-cart-btn" onclick="handleModalAddToCart()">Add to Bag — ${product.price.toLocaleString()} DZD</button>

            <div class="product-extras">
                <div class="extra-item">
                    <h4>Materials & Care</h4>
                    <p>${product.features.map(f => escapeHTML(f)).join(' • ')}</p>
                </div>
                <div class="extra-item">
                    <h4>Style Notes</h4>
                    <p>${escapeHTML(product.styleNotes)}</p>
                </div>
                <div class="extra-item">
                    <h4>Free Shipping</h4>
                    <p>Express delivery available across all 58 Wilayas.</p>
                </div>
            </div>
        </div>
    `;
}

window.selectModalColor = (colorName) => {
    currentSelection.color = colorName;
    const colorLabel = document.getElementById('modal-color-name');
    if (colorLabel) colorLabel.innerText = colorName;
    
    document.querySelectorAll('.product-modal .swatch').forEach(s => {
        s.classList.toggle('active', s.getAttribute('title') === colorName);
    });
};

window.selectModalSize = (size) => {
    currentSelection.size = size;
    document.querySelectorAll('.product-modal .size-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText === size);
    });
};

window.handleModalAddToCart = () => {
    const product = products.find(p => p.id === currentSelection.productId);
    if (!product) return;
    addToCart(product.id, product.name, product.price, product.img, currentSelection.color, currentSelection.size);
    productDetailModal.classList.remove('active');
    document.body.style.overflow = '';
};

// --- Cart Logic ---

function toggleCart() {
    cartDrawer.classList.toggle('active');
    overlay.classList.toggle('active');
}

function addToCart(id, name, price, img, color, size) {
    const itemKey = `${id}-${color}-${size}`;
    const existingItem = cart.find(item => item.itemKey === itemKey);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, itemKey, name, price, img, color, size, quantity: 1 });
    }
    
    updateCart();
    if (!cartDrawer.classList.contains('active')) {
        toggleCart();
    }
}

window.removeFromCart = (itemKey) => {
    cart = cart.filter(item => item.itemKey !== itemKey);
    updateCart();
};

function updateCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalCount;

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" class="cart-item-img" alt="${escapeHTML(item.name)}">
            <div class="cart-item-info">
                <h4>${escapeHTML(item.name)}</h4>
                <p style="font-size: 0.8rem; color: #888;">${escapeHTML(item.color)} / ${escapeHTML(item.size)}</p>
                <p>${item.price.toLocaleString()} DZD x ${item.quantity}</p>
                <button onclick="removeFromCart('${escapeHTML(item.itemKey)}')" style="background: none; border: none; color: #888; cursor: pointer; text-decoration: underline; font-size: 0.8rem; margin-top: 0.5rem;">Remove</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalValue.innerText = `${total.toLocaleString()} DZD`;
    summaryTotal.innerText = `${total.toLocaleString()} DZD`;
}

// --- Checkout Logic ---

function toggleCheckout() {
    if (cart.length === 0) {
        alert("Your bag is empty.");
        return;
    }
    checkoutModal.classList.toggle('active');
    if (cartDrawer.classList.contains('active')) toggleCart();
}

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const phoneInput = document.getElementById('phone');
    const firstNameInput = document.getElementById('firstName');
    const lastNameInput = document.getElementById('lastName');
    const stateInput = document.getElementById('state');

    const phone = phoneInput.value.trim();
    const algerianPhoneRegex = /^(05|06|07)[0-9]{8}$/;

    if (!algerianPhoneRegex.test(phone)) {
        alert("يرجى إدخال رقم هاتف جزائري صحيح (مثال: 0512345678)");
        return;
    }
    
    // Final sanitization of order data before "sending"
    const orderData = {
        firstName: escapeHTML(firstNameInput.value),
        lastName: escapeHTML(lastNameInput.value),
        state: escapeHTML(stateInput.value),
        phone: escapeHTML(phone),
        items: cart.map(item => ({
            name: item.name,
            color: item.color,
            size: item.size,
            quantity: item.quantity,
            price: item.price
        })),
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        timestamp: new Date().toISOString()
    };

    console.log('Order Placed Securely:', orderData);
    
    // Send to Telegram
    sendToTelegram(orderData);
    
    checkoutModal.classList.remove('active');
    cart = [];
    updateCart();
    showToast();
});

async function sendToTelegram(order) {
    if (TELEGRAM_BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE') {
        console.warn('Telegram Bot Token not configured.');
        return;
    }

    // Escape all components for Telegram HTML mode
    const escapedFirstName = escapeHTML(order.firstName);
    const escapedLastName = escapeHTML(order.lastName);
    const escapedState = escapeHTML(order.state);
    const escapedPhone = escapeHTML(order.phone);

    const itemsList = order.items.map(item => 
        `• <b>${escapeHTML(item.name)}</b> (${escapeHTML(item.color)} / ${escapeHTML(item.size)}) x${item.quantity}`
    ).join('\n');

    const message = `
<b>🛍️ طلب جديد من VOLER!</b>
-----------------------------
<b>👤 العميل:</b> ${escapedFirstName} ${escapedLastName}
<b>📍 الولاية:</b> ${escapedState}
<b>📞 الهاتف:</b> <code>${escapedPhone}</code>

<b>📦 المنتجات:</b>
${itemsList}

<b>💰 الإجمالي:</b> <b>${order.total.toLocaleString()} DZD</b>
-----------------------------
<b>📅 التاريخ:</b> ${new Date().toLocaleString('ar-DZ')}
    `.trim();

    try {
        const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: message,
                parse_mode: 'HTML'
            })
        });

        if (!response.ok) throw new Error('Failed to send message to Telegram');
        console.log('Telegram notification sent successfully');
    } catch (error) {
        console.error('Error sending to Telegram:', error);
    }
}

function showToast() {
    successToast.classList.add('active');
    setTimeout(() => {
        successToast.classList.remove('active');
    }, 4000);
}

// --- Event Listeners ---

function setupEventListeners() {
    cartTrigger.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', toggleCart);
    overlay.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
        checkoutModal.classList.remove('active');
        productDetailModal.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
        overlay.classList.remove('active');
    });

    checkoutTrigger.addEventListener('click', toggleCheckout);
    closeModal.addEventListener('click', toggleCheckout);
    closeProductModal.addEventListener('click', () => {
        productDetailModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Mobile Menu Toggle
    menuTrigger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

window.addEventListener('DOMContentLoaded', init);
console.log('VOLER Security Patched.');
