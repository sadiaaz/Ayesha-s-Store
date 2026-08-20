/**
 * ONE-PAGE ECOMMERCE ENGINE (VANILLA JS)
 * Exact Business WhatsApp: 923340298308
 */

// Global Business Configuration
const CONFIG = {
    whatsappNumber: "923340298308", // NO '+' sign inside wa.me URL
    currency: "Rs.",
    cartStorageKey: "onePageStoreCart"
};

// Single Source of Truth for Products
const products = [
    {
        id: 1,
        name: "Premium Comfort Shoes",
        description: "Durable, breathable everyday athletic shoes.",
        price: 3500,
        oldPrice: 4200,
        category: "Footwear",
        sku: "SHOE-001",
        image: "images/products/shoes.jpg",
        available: true,
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Wireless ANC Headphones",
        description: "High-fidelity sound with active noise cancellation.",
        price: 5000,
        oldPrice: 6500,
        category: "Electronics",
        sku: "HEAD-001",
        image: "images/products/headphones.jpg",
        available: true,
        badge: "Popular"
    },
    {
        id: 3,
        name: "Smart Fitness Watch",
        description: "Track steps, heart rate, and notifications seamlessly.",
        price: 4200,
        oldPrice: 5000,
        category: "Electronics",
        sku: "WATCH-001",
        image: "images/products/watch.jpg",
        available: true,
        badge: "New"
    },
    {
        id: 4,
        name: "Ergonomic Travel Backpack",
        description: "Water-resistant back bag with dedicated laptop sleeve.",
        price: 2800,
        oldPrice: 3500,
        category: "Bags",
        sku: "BAG-001",
        image: "images/products/backpack.jpg",
        available: true,
        badge: "Sale"
    }
];

// Placeholder Customer Reviews
const reviews = [
    {
        id: 1,
        name: "Sadia K.",
        rating: 5,
        text: "Ordered shoes and received them in 2 days in Karachi. Great quality!",
        isPlaceholder: true
    },
    {
        id: 2,
        name: "Usman Raza",
        rating: 5,
        text: "WhatsApp ordering was super fast. Product matches description.",
        isPlaceholder: true
    },
    {
        id: 3,
        name: "Tariq Mahmood",
        rating: 4,
        text: "Headphones sound fantastic for the price. Recommended!",
        isPlaceholder: true
    }
];

// Translations Dictionary
const translations = {
    en: {
        announcement: "🚚 Fast Nationwide Delivery Across Pakistan | Order via WhatsApp",
        navHome: "Home",
        navProducts: "Products",
        navFeatures: "Features",
        navReviews: "Reviews",
        navFaq: "FAQ",
        cart: "Cart",
        heroBadge: "Premium Quality • Fast Delivery",
        heroHeading: "Quality Products, Delivered to Your Door",
        heroDesc: "Shop quality products at great prices and place your order directly through WhatsApp with reliable service nationwide.",
        shopNow: "Shop Now",
        orderWhatsapp: "Order on WhatsApp",
        whyChooseUs: "Why Choose Us",
        feat1Title: "Fast Delivery",
        feat1Desc: "Prompt and reliable dispatch across all cities in Pakistan.",
        feat2Title: "Quality Products",
        feat2Desc: "Carefully curated items verified for durability and performance.",
        feat3Title: "Easy WhatsApp Ordering",
        feat3Desc: "No complicated checkout forms. Confirm details directly via chat.",
        feat4Title: "Dedicated Support",
        feat4Desc: "Direct customer support available for all your questions.",
        ourProducts: "Our Products",
        productsSubtitle: "Explore our handpicked collection below",
        howItWorks: "How It Works",
        step1Title: "Choose Product",
        step1Desc: "Browse our catalog and pick your favorite items.",
        step2Title: "Add to Cart",
        step2Desc: "Select desired quantities and review your cart.",
        step3Title: "Order on WhatsApp",
        step3Desc: "Send your structured order details to us directly.",
        customerReviews: "Customer Reviews",
        completeOrder: "Complete Your Order",
        orderSummary: "Order Summary",
        deliveryDetails: "Delivery Details",
        formDisclaimer: "Your details are only used to format your WhatsApp order message.",
        lblFullname: "Full Name *",
        lblPhone: "Phone Number *",
        lblCity: "City *",
        lblAddress: "Complete Delivery Address *",
        lblNotes: "Order Notes (Optional)",
        btnSubmitWhatsapp: "💬 Send Order to WhatsApp",
        faqTitle: "Frequently Asked Questions",
        yourCart: "Your Shopping Cart",
        subtotal: "Subtotal:",
        total: "Total:",
        proceedCheckout: "Proceed to Checkout",
        clearCart: "Clear Cart",
        contactUs: "Contact Us",
        footerAbout: "Quality products delivered directly to your doorstep with easy WhatsApp ordering across Pakistan.",
        viewCart: "View Cart"
    },
    ur: {
        announcement: "🚚 پورے پاکستان میں تیز تر ڈلیوری | واٹس ایپ پر آرڈر کریں",
        navHome: "ہوم",
        navProducts: "مصنوعات",
        navFeatures: "خصوصیات",
        navReviews: "رائے",
        navFaq: "سوالات",
        cart: "کارٹ",
        heroBadge: "اعلیٰ معیار • تیز ترین ڈلیوری",
        heroHeading: "بہترین پروڈکٹس، آپ کی دہلیز پر",
        heroDesc: "مناسب قیمتوں پر معیاری مصنوعات خریدیں اور واٹس ایپ کے ذریعے براہ راست آرڈر کریں۔",
        shopNow: "ابھی خریدیں",
        orderWhatsapp: "واٹس ایپ پر آرڈر کریں",
        whyChooseUs: "ہمیں کیوں منتخب کریں",
        feat1Title: "تیز ڈلیوری",
        feat1Desc: "پاکستان کے تمام شہروں میں فوری اور قابل اعتماد ترسیل۔",
        feat2Title: "معیاری مصنوعات",
        feat2Desc: "پائیداری اور کارکردگی کے لیے جانچی گئی بہترین مصنوعات۔",
        feat3Title: "آسان واٹس ایپ آرڈر",
        feat3Desc: "کوئی پیچیدہ عمل نہیں۔ براہ راست چیٹ پر آرڈر کی تصدیق کریں۔",
        feat4Title: "کسٹمر سپورٹ",
        feat4Desc: "آپ کے تمام سوالات کے لیے براہ راست کسٹمر سپورٹ۔",
        ourProducts: "ہماری مصنوعات",
        productsSubtitle: "نیچے ہمارا منتخب کردہ مجموعہ دیکھیں",
        howItWorks: "یہ کیسے کام کرتا ہے",
        step1Title: "پروڈکٹ منتخب کریں",
        step1Desc: "ہماری کیٹلاگ سے اپنی پسندیدہ چیزیں چنیں۔",
        step2Title: "کارٹ میں شامل کریں",
        step2Desc: "مطلوبہ مقدار منتخب کریں اور جائزہ لیں۔",
        step3Title: "واٹس ایپ آرڈر",
        step3Desc: "اپنے آرڈر کی تفصیلات براہ راست بھیجیں۔",
        customerReviews: "گاہکوں کی رائے",
        completeOrder: "اپنا آرڈر مکمل کریں",
        orderSummary: "آرڈر کا خلاصہ",
        deliveryDetails: "ڈلیوری کی تفصیلات",
        formDisclaimer: "آپ کی معلومات صرف واٹس ایپ میسج بنانے کے لیے استعمال ہوتی ہیں۔",
        lblFullname: "پورا نام *",
        lblPhone: "فون نمبر *",
        lblCity: "شہر *",
        lblAddress: "مکمل پتہ *",
        lblNotes: "آرڈر نوٹ (اختیاری)",
        btnSubmitWhatsapp: "💬 واٹس ایپ پر آرڈر بھیجیں",
        faqTitle: "بار بار پوچھے گئے سوالات",
        yourCart: "آپ کی شاپنگ کارٹ",
        subtotal: "سب ٹوٹل:",
        total: "کل رقم:",
        proceedCheckout: "چیک آؤٹ پر جائیں",
        clearCart: "کارٹ خالی کریں",
        contactUs: "رابطہ کریں",
        footerAbout: "پاکستان بھر میں آسان واٹس ایپ آرڈر کے ساتھ معیاری مصنوعات آپ کی دہلیز پر۔",
        viewCart: "کارٹ دیکھیں"
    }
};

// Cart State Initialization
let cart = [];

/* ==========================================================================
   INITIALIZATION & LOCAL STORAGE
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    loadCart();
    renderProducts();
    renderReviews();
    updateCartUI();
});

function loadCart() {
    try {
        const savedCart = localStorage.getItem(CONFIG.cartStorageKey);
        if (savedCart) {
            const parsed = JSON.parse(savedCart);
            if (Array.isArray(parsed)) {
                cart = parsed;
            } else {
                cart = [];
            }
        }
    } catch (e) {
        console.error("Cart loading error reset:", e);
        cart = [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(CONFIG.cartStorageKey, JSON.stringify(cart));
    } catch (e) {
        console.error("Failed to save cart:", e);
    }
}

/* ==========================================================================
   PRODUCT RENDERING
   ========================================================================== */
function renderProducts() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    grid.innerHTML = products.map(product => {
        const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
        return `
            <article class="product-card">
                <div class="product-image-wrapper">
                    <img src="${product.image}" 
                         alt="${product.name}" 
                         width="300" 
                         height="300" 
                         loading="lazy" 
                         class="product-img"
                         onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'300\' height=\'300\' viewBox=\'0 0 300 300\'><rect width=\'100%\' height=\'100%\' fill=\'%23e2e8f0\'/><text x=\'50%\' y=\'50%\' dominant-baseline=\'middle\' text-anchor=\'middle\' fill=\'%2364748b\'>${encodeURIComponent(product.name)}</text></svg>'">
                    ${product.badge ? `<span class="product-badge">${product.badge} (${discount}% OFF)</span>` : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-price-row">
                        <span class="current-price">${CONFIG.currency} ${product.price}</span>
                        ${product.oldPrice ? `<span class="old-price">${CONFIG.currency} ${product.oldPrice}</span>` : ''}
                    </div>
                    <div class="product-card-actions">
                        <button class="btn btn-primary btn-sm btn-block" onclick="addToCart(${product.id})">🛒 Add to Cart</button>
                        <button class="btn btn-whatsapp btn-sm btn-block" onclick="sendProductWhatsApp(${product.id})">💬 Buy Now</button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function renderReviews() {
    const grid = document.getElementById("reviewsGrid");
    if (!grid) return;

    grid.innerHTML = reviews.map(rev => `
        <div class="review-card">
            <div class="review-stars">${"★".repeat(rev.rating)}</div>
            <p>"${rev.text}"</p>
            <div class="review-author">- ${rev.name}</div>
        </div>
    `).join("");
}

/* ==========================================================================
   CART SYSTEM FUNCTIONS
   ========================================================================== */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            sku: product.sku,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    toggleCartModal(true);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    // Total count calculation (sum of quantities, not distinct items)
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update badges
    const cartBadge = document.getElementById("cartBadge");
    const mobileCartCount = document.getElementById("mobileCartCount");
    if (cartBadge) cartBadge.textContent = totalCount;
    if (mobileCartCount) mobileCartCount.textContent = totalCount;

    // Update Drawer Body
    const drawerBody = document.getElementById("cartDrawerBody");
    const drawerTotal = document.getElementById("drawerTotal");
    
    if (drawerTotal) drawerTotal.textContent = `${CONFIG.currency} ${subtotal}`;

    if (drawerBody) {
        if (cart.length === 0) {
            drawerBody.innerHTML = `<p style="text-align:center; color: var(--text-muted); padding: 2rem 0;">Your cart is empty.</p>`;
        } else {
            drawerBody.innerHTML = cart.map(item => `
                <div class="drawer-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="drawer-item-details">
                        <strong>${item.name}</strong>
                        <div>${CONFIG.currency} ${item.price}</div>
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="close-btn" onclick="removeFromCart(${item.id})" aria-label="Remove item">&times;</button>
                </div>
            `).join("");
        }
    }

    // Update Checkout Summary Box
    const cartSummaryList = document.getElementById("cartSummaryList");
    const summarySubtotal = document.getElementById("summarySubtotal");
    const summaryTotal = document.getElementById("summaryTotal");

    if (summarySubtotal) summarySubtotal.textContent = `${CONFIG.currency} ${subtotal}`;
    if (summaryTotal) summaryTotal.textContent = `${CONFIG.currency} ${subtotal}`;

    if (cartSummaryList) {
        if (cart.length === 0) {
            cartSummaryList.innerHTML = `<p style="color: var(--text-muted);">No items in cart.</p>`;
        } else {
            cartSummaryList.innerHTML = cart.map(item => `
                <div class="cart-summary-item">
                    <span>${item.name} × ${item.quantity}</span>
                    <strong>${CONFIG.currency} ${item.price * item.quantity}</strong>
                </div>
            `).join("");
        }
    }
}

function toggleCartModal(forceOpen = false) {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    
    if (forceOpen) {
        drawer.classList.add("open");
        overlay.classList.add("open");
    } else {
        drawer.classList.toggle("open");
        overlay.classList.toggle("open");
    }
}

/* ==========================================================================
   WHATSAPP ORDER GENERATION
   ========================================================================== */
function sendProductWhatsApp(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const message = `Hello! I want to order:

Product: ${product.name}
SKU: ${product.sku}
Price: ${CONFIG.currency} ${product.price}
Quantity: 1

Please confirm availability and delivery details.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, "_blank");
}

function handleCheckoutSubmit(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty. Please add products before checking out.");
        return;
    }

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const city = document.getElementById("custCity").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    const notes = document.getElementById("custNotes").value.trim();

    if (!name || !phone || !city || !address) {
        alert("Please fill in all required fields.");
        return;
    }

    // Format products list
    const productLines = cart.map((item, index) => 
        `${index + 1}. ${item.name} × ${item.quantity} — ${CONFIG.currency} ${item.price * item.quantity}`
    ).join("\n");

    const grandTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Standard Structured WhatsApp Message
    const message = `🛍️ NEW ORDER

Customer: ${name}
Phone: ${phone}
City: ${city}
Address: ${address}

Products:
${productLines}

Total: ${CONFIG.currency} ${grandTotal}

Notes:
${notes ? notes : 'None'}

Please confirm my order.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");
}

/* ==========================================================================
   DYNAMIC LANGUAGE & MENU TOGGLES
   ========================================================================== */
function changeLanguage(langCode) {
    const htmlTag = document.documentElement;
    htmlTag.lang = langCode;

    // Apply Directionality based on RTL languages
    if (langCode === "ur" || langCode === "ar") {
        htmlTag.dir = "rtl";
    } else {
        htmlTag.dir = "ltr";
    }

    const langDict = translations[langCode] || translations.en;

    document.querySelectorAll("[data-lang]").forEach(element => {
        const key = element.getAttribute("data-lang");
        if (langDict[key]) {
            element.textContent = langDict[key];
        }
    });
}

function toggleMobileMenu() {
    const navLinks = document.getElementById("navLinks");
    const menuBtn = document.getElementById("mobileMenuBtn");
    
    const isOpen = navLinks.classList.toggle("mobile-open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
}