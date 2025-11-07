// Données des produits avec images réelles
const products = [
    // ========== SMARTPHONES (12 produits) ==========
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        category: "smartphone",
        brand: "apple",
        price: 1329,
        oldPrice: 1499,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop",
        description: "Écran 6.7\", Caméra 48MP, Puce A17 Pro",
        promo: true,
        featured: true,
        stock: 15
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        category: "smartphone",
        brand: "samsung",
        price: 1299,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
        description: "Stylus S-Pen intégré, écran Dynamic AMOLED 2X",
        featured: true,
        stock: 8
    },
    {
        id: 3,
        name: "Google Pixel 8 Pro",
        category: "smartphone",
        brand: "google",
        price: 999,
        image: "https://images.unsplash.com/photo-1598301257982-0cf01499abb2?w=400&h=300&fit=crop",
        description: "IA Google avancée, appareil photo exceptionnel",
        stock: 12
    },
    {
        id: 4,
        name: "Xiaomi 14 Pro",
        category: "smartphone",
        brand: "xiaomi",
        price: 899,
        image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=300&fit=crop",
        description: "Leica optics, chargeur 120W inclus",
        stock: 20
    },
    {
        id: 5,
        name: "OnePlus 12",
        category: "smartphone",
        brand: "oneplus",
        price: 849,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop",
        description: "Performance pure, charge rapide 100W",
        stock: 18
    },
    {
        id: 6,
        name: "iPhone 14",
        category: "smartphone",
        brand: "apple",
        price: 789,
        oldPrice: 899,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
        description: "Puce A15 Bionic, excellente autonomie",
        promo: true,
        stock: 5
    },
    {
        id: 7,
        name: "Samsung Galaxy A54",
        category: "smartphone",
        brand: "samsung",
        price: 449,
        image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=300&fit=crop",
        description: "Milieu de gamme performant, écran 120Hz",
        stock: 25
    },
    {
        id: 8,
        name: "Google Pixel 7a",
        category: "smartphone",
        brand: "google",
        price: 509,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
        description: "Compact et puissant avec l'IA Google",
        stock: 14
    },
    {
        id: 9,
        name: "Nothing Phone (2)",
        category: "smartphone",
        brand: "nothing",
        price: 649,
        image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=300&fit=crop",
        description: "Design unique avec Glyph Interface",
        stock: 10
    },
    {
        id: 10,
        name: "Xiaomi Redmi Note 13 Pro",
        category: "smartphone",
        brand: "xiaomi",
        price: 399,
        image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=300&fit=crop",
        description: "Rapport qualité-prix exceptionnel",
        stock: 30
    },
    {
        id: 11,
        name: "Samsung Galaxy Z Flip5",
        category: "smartphone",
        brand: "samsung",
        price: 1099,
        image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=300&fit=crop",
        description: "Smartphone pliable compact et stylé",
        stock: 7
    },
    {
        id: 12,
        name: "iPhone 13",
        category: "smartphone",
        brand: "apple",
        price: 699,
        oldPrice: 829,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop",
        description: "Valeur sûre, performances excellentes",
        promo: true,
        stock: 3
    },

    // ========== ORDINATEURS (12 produits) ==========
    {
        id: 13,
        name: "MacBook Pro 16\" M3 Max",
        category: "laptop",
        brand: "apple",
        price: 3799,
        oldPrice: 4299,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
        description: "Performance extrême pour professionnels",
        promo: true,
        featured: true,
        stock: 6
    },
    {
        id: 14,
        name: "Dell XPS 15 9530",
        category: "laptop",
        brand: "dell",
        price: 2299,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
        description: "Écran InfinityEdge 3.5K OLED",
        featured: true,
        stock: 12
    },
    {
        id: 15,
        name: "HP Spectre x360 14",
        category: "laptop",
        brand: "hp",
        price: 1699,
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop",
        description: "Convertible premium, design en gem-cut",
        stock: 8
    },
    {
        id: 16,
        name: "Lenovo ThinkPad X1 Carbon",
        category: "laptop",
        brand: "lenovo",
        price: 2199,
        image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400&h=300&fit=crop",
        description: "Ultraportable professionnel, clavier légendaire",
        stock: 15
    },
    {
        id: 17,
        name: "Asus ROG Zephyrus G16",
        category: "laptop",
        brand: "asus",
        price: 2599,
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop",
        description: "Gaming ultime avec écran Nebula",
        stock: 4
    },
    {
        id: 18,
        name: "MacBook Air 15\" M2",
        category: "laptop",
        brand: "apple",
        price: 1499,
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
        description: "Écran large, incroyablement fin et léger",
        stock: 20
    },
    {
        id: 19,
        name: "Microsoft Surface Laptop 5",
        category: "laptop",
        brand: "microsoft",
        price: 1299,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
        description: "Design premium, écran PixelSense",
        stock: 10
    },
    {
        id: 20,
        name: "Acer Swift Edge 16",
        category: "laptop",
        brand: "acer",
        price: 1199,
        image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400&h=300&fit=crop",
        description: "Ultra-léger avec écran OLED 4K",
        stock: 7
    },
    {
        id: 21,
        name: "Razer Blade 15",
        category: "laptop",
        brand: "razer",
        price: 2799,
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop",
        description: "Gaming portable au design aluminium CNC",
        stock: 3
    },
    {
        id: 22,
        name: "Samsung Galaxy Book3 Ultra",
        category: "laptop",
        brand: "samsung",
        price: 2399,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
        description: "Performance créative avec écran Dynamic AMOLED 2X",
        stock: 9
    },
    {
        id: 23,
        name: "MSI Stealth 16",
        category: "laptop",
        brand: "msi",
        price: 1999,
        image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400&h=300&fit=crop",
        description: "Gaming portable discret et puissant",
        stock: 5
    },
    {
        id: 24,
        name: "LG Gram 17",
        category: "laptop",
        brand: "lg",
        price: 1799,
        oldPrice: 1999,
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
        description: "Ultra-léger 17 pouces, autonomie exceptionnelle",
        promo: true,
        stock: 11
    },

    // ========== TABLETTES (12 produits) ==========
    {
        id: 25,
        name: "iPad Pro 12.9\" M2",
        category: "tablet",
        brand: "apple",
        price: 1399,
        oldPrice: 1599,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
        description: "Écran Liquid Retina XDR, performances pro",
        promo: true,
        featured: true,
        stock: 14
    },
    {
        id: 26,
        name: "Samsung Galaxy Tab S9 Ultra",
        category: "tablet",
        brand: "samsung",
        price: 1199,
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop",
        description: "Écran Dynamic AMOLED 2X 14.6\", S Pen incluse",
        featured: true,
        stock: 8
    },
    {
        id: 27,
        name: "Microsoft Surface Pro 9",
        category: "tablet",
        brand: "microsoft",
        price: 1299,
        image: "https://images.unsplash.com/photo-1558618666-fcd25856cd49?w=400&h=300&fit=crop",
        description: "2-en-1 ultime, Windows 11 complet",
        stock: 12
    },
    {
        id: 28,
        name: "iPad Air 5",
        category: "tablet",
        brand: "apple",
        price: 749,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
        description: "Puce M1, compatible Apple Pencil 2",
        stock: 18
    },
    {
        id: 29,
        name: "Lenovo Tab P12 Pro",
        category: "tablet",
        brand: "lenovo",
        price: 899,
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop",
        description: "Écran OLED 2.5K, stylet Precision Pen 3",
        stock: 6
    },
    {
        id: 30,
        name: "Samsung Galaxy Tab S9 FE",
        category: "tablet",
        brand: "samsung",
        price: 549,
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop",
        description: "Fan Edition, excellent rapport qualité-prix",
        stock: 22
    },
    {
        id: 31,
        name: "iPad 10",
        category: "tablet",
        brand: "apple",
        price: 499,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
        description: "Design tout écran, USB-C",
        stock: 25
    },
    {
        id: 32,
        name: "Xiaomi Pad 6 Pro",
        category: "tablet",
        brand: "xiaomi",
        price: 599,
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop",
        description: "Écran 11\" 144Hz, charge 67W",
        stock: 16
    },
    {
        id: 33,
        name: "Huawei MatePad Pro 13.2",
        category: "tablet",
        brand: "huawei",
        price: 1099,
        image: "https://images.unsplash.com/photo-1558618666-fcd25856cd49?w=400&h=300&fit=crop",
        description: "Écran OLED flexible, design ultra-fin",
        stock: 9
    },
    {
        id: 34,
        name: "OnePlus Pad",
        category: "tablet",
        brand: "oneplus",
        price: 479,
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop",
        description: "Écran 144Hz, design premium aluminium",
        stock: 13
    },
    {
        id: 35,
        name: "Amazon Fire HD 10",
        category: "tablet",
        brand: "amazon",
        price: 199,
        image: "https://images.unsplash.com/photo-1558618666-fcd25856cd49?w=400&h=300&fit=crop",
        description: "Tablette abordable pour le divertissement",
        stock: 30
    },
    {
        id: 36,
        name: "iPad Mini 6",
        category: "tablet",
        brand: "apple",
        price: 599,
        oldPrice: 699,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
        description: "Compact et puissant, format 8.3 pouces",
        promo: true,
        stock: 7
    },

    // ========== ACCESSOIRES (12 produits) ==========
    {
        id: 37,
        name: "AirPods Pro 2",
        category: "accessory",
        brand: "apple",
        price: 279,
        oldPrice: 329,
        image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=300&fit=crop",
        description: "Réduction active du bruit, autonomie 30h",
        promo: true,
        featured: true,
        stock: 35
    },
    {
        id: 38,
        name: "Sony WH-1000XM5",
        category: "accessory",
        brand: "sony",
        price: 399,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop",
        description: "Casque antibruit leader du marché",
        featured: true,
        stock: 20
    },
    {
        id: 39,
        name: "Chargeur MagSafe Apple",
        category: "accessory",
        brand: "apple",
        price: 45,
        image: "https://images.unsplash.com/photo-1609592810794-1c0d47694699?w=400&h=300&fit=crop",
        description: "Charge sans fil rapide et sécurisée",
        stock: 50
    },
    {
        id: 40,
        name: "Coque iPhone 15 Pro",
        category: "accessory",
        brand: "apple",
        price: 25,
        image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=300&fit=crop",
        description: "Protection renforcée avec design élégant",
        stock: 40
    },
    {
        id: 41,
        name: "Samsung Wireless Charger",
        category: "accessory",
        brand: "samsung",
        price: 59,
        image: "https://images.unsplash.com/photo-1609592810794-1c0d47694699?w=400&h=300&fit=crop",
        description: "Chargeur sans fil rapide 15W",
        stock: 28
    },
    {
        id: 42,
        name: "Apple Watch Series 9",
        category: "accessory",
        brand: "apple",
        price: 429,
        image: "https://images.unsplash.com/photo-1579586337278-3f436f4c5c90?w=400&h=300&fit=crop",
        description: "Montre connectée avec écran Retina",
        stock: 15
    },
    {
        id: 43,
        name: "Samsung Galaxy Watch6",
        category: "accessory",
        brand: "samsung",
        price: 299,
        image: "https://images.unsplash.com/photo-1579586337278-3f436f4c5c90?w=400&h=300&fit=crop",
        description: "Montre connectée Android, suivi santé",
        stock: 18
    },
    {
        id: 44,
        name: "Power Bank 20000mAh",
        category: "accessory",
        brand: "anker",
        price: 49,
        image: "https://images.unsplash.com/photo-1609592810794-1c0d47694699?w=400&h=300&fit=crop",
        description: "Batterie externe haute capacité",
        stock: 45
    },
    {
        id: 45,
        name: "Clavier Magic Keyboard",
        category: "accessory",
        brand: "apple",
        price: 129,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop",
        description: "Clavier sans fil avec Touch ID",
        stock: 22
    },
    {
        id: 46,
        name: "Souris MX Master 3S",
        category: "accessory",
        brand: "logitech",
        price: 119,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop",
        description: "Souris ergonomique pour productivité",
        stock: 30
    },
    {
        id: 47,
        name: "Webcam Logitech Brio 4K",
        category: "accessory",
        brand: "logitech",
        price: 199,
        image: "https://images.unsplash.com/photo-1597872200969-2c65bb6c5e7a?w=400&h=300&fit=crop",
        description: "Webcam 4K avec reconnaissance faciale",
        stock: 12
    },
    {
        id: 48,
        name: "Station d'accueil USB-C",
        category: "accessory",
        brand: "dell",
        price: 179,
        oldPrice: 229,
        image: "https://images.unsplash.com/photo-1609592810794-1c0d47694699?w=400&h=300&fit=crop",
        description: "Connectivité complète pour bureau",
        promo: true,
        stock: 8
    }
];

// État de l'application
let cart = [];
let wishlist = [];
let currentPage = 'home';
let currentProductId = null;
let previousPage = 'home';
let currentUser = JSON.parse(localStorage.getItem('techstore_currentUser')) || null;
let users = JSON.parse(localStorage.getItem('techstore_users')) || [];
let orders = JSON.parse(localStorage.getItem('techstore_orders')) || [];
let reviews = JSON.parse(localStorage.getItem('techstore_reviews')) || {};
let compareList = JSON.parse(localStorage.getItem('techstore_compare')) || [];
let appliedCoupon = null;

// Coupons disponibles
const coupons = [
    { code: "WELCOME10", discount: 10, type: "percent", minAmount: 50 },
    { code: "TECH20", discount: 20, type: "percent", minAmount: 100 },
    { code: "SUMMER15", discount: 15, type: "percent", minAmount: 75 },
    { code: "FREESHIP", discount: 0, type: "shipping", minAmount: 50 }
];

// Éléments DOM
const pages = {
    home: document.getElementById('home-page'),
    smartphones: document.getElementById('smartphones-page'),
    laptops: document.getElementById('laptops-page'),
    tablets: document.getElementById('tablets-page'),
    accessories: document.getElementById('accessories-page'),
    promotions: document.getElementById('promotions-page'),
    'product-detail': document.getElementById('product-detail-page'),
    compare: document.getElementById('compare-page'),
    account: document.getElementById('account-page'),
    about: document.getElementById('about-page')
};

const modals = {
    cart: document.getElementById('cart-modal'),
    wishlist: document.getElementById('wishlist-modal'),
    login: document.getElementById('login-modal'),
    register: document.getElementById('register-modal'),
    review: document.getElementById('review-modal'),
    checkout: document.getElementById('checkout-modal')
};

// Initialisation
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
    setupEventListeners();
    loadFromStorage();
    showPage('home');
});

function initializeApp() {
    displayFeaturedProducts();
    displayProductsByCategory('smartphone');
    displayProductsByCategory('laptop');
    displayProductsByCategory('tablet');
    displayProductsByCategory('accessory');
    displayPromotionalProducts();
    startPromoTimer();
    updateUserUI();
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-links a, .category-card, .footer-section a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            if (page) showPage(page);
        });
    });

    // CTA Button
    document.querySelector('.cta-button').addEventListener('click', function () {
        showPage(this.getAttribute('data-page'));
    });

    // Modals
    document.getElementById('cart-btn').addEventListener('click', () => openModal('cart'));
    document.getElementById('wishlist-btn').addEventListener('click', () => openModal('wishlist'));
    document.getElementById('user-btn').addEventListener('click', handleUserButton);

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeModals);
    });

    // Recherche
    document.getElementById('search-input').addEventListener('input', handleSearch);
    document.getElementById('search-btn').addEventListener('click', handleSearch);

    // Filtres
    setupFilters();

    // Processus de commande
    setupCheckoutProcess();

    // Onglets compte
    setupAccountTabs();

    // Étoiles de notation
    setupRatingStars();
}

// Gestion des pages
function showPage(pageName) {
    // Masquer toutes les pages
    Object.values(pages).forEach(page => page.classList.remove('active'));

    // Afficher la page demandée
    if (pages[pageName]) {
        pages[pageName].classList.add('active');
        currentPage = pageName;

        // Mettre à jour la navigation active
        updateActiveNav(pageName);

        // Actions spécifiques à certaines pages
        if (pageName === 'account') {
            loadAccountData();
        } else if (pageName === 'compare') {
            displayCompareProducts();
        }
    }
}

function updateActiveNav(pageName) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
}

// Affichage des produits
function displayFeaturedProducts() {
    const featuredProducts = products.filter(product => product.featured);
    const container = document.getElementById('featured-products');
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

function displayProductsByCategory(category) {
    const categoryProducts = products.filter(product => product.category === category);
    const container = document.getElementById(`${category}s-products`);
    if (container) {
        container.innerHTML = categoryProducts.map(product => createProductCard(product)).join('');
    }
}

function displayPromotionalProducts() {
    const promoProducts = products.filter(product => product.promo);
    const container = document.getElementById('promotions-products');
    container.innerHTML = promoProducts.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const isInWishlist = wishlist.some(item => item.id === product.id);
    const stockStatus = getStockStatus(product.stock);

    return `
        <div class="product-card" data-id="${product.id}">
            <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                <i class="far fa-heart"></i>
            </button>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="image-placeholder">${getCategoryIcon(product.category)}</div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice}€</span>` : ''}
                    ${product.price}€
                    ${product.promo ? '<span class="product-promo">PROMO</span>' : ''}
                </div>
                <div class="stock-info ${stockStatus.class}">
                    <i class="fas ${stockStatus.icon}"></i> ${stockStatus.text}
                </div>
                <div class="product-actions">
                    <button class="btn-secondary" onclick="viewProduct(${product.id})">
                        <i class="fas fa-eye"></i> Voir
                    </button>
                    <button class="btn-primary" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-cart-plus"></i> ${product.stock === 0 ? 'Rupture' : 'Ajouter'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function getStockStatus(stock) {
    if (stock > 10) {
        return { class: 'stock-in', icon: 'fa-check-circle', text: 'En stock' };
    } else if (stock > 0) {
        return { class: 'stock-low', icon: 'fa-exclamation-triangle', text: `Plus que ${stock} unités` };
    } else {
        return { class: 'stock-out', icon: 'fa-times-circle', text: 'Rupture de stock' };
    }
}

function getCategoryIcon(category) {
    const icons = {
        smartphone: '📱',
        laptop: '💻',
        tablet: '📟',
        accessory: '🎧'
    };
    return icons[category] || '📦';
}

// Page détail produit
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentProductId = productId;
    previousPage = currentPage;

    // Mettre à jour l'interface de la page détail
    document.getElementById('product-detail-name').textContent = product.name;
    document.getElementById('detail-product-image').src = product.image;
    document.getElementById('detail-product-image').alt = product.name;

    const priceElement = document.getElementById('detail-product-price');
    priceElement.innerHTML = product.oldPrice
        ? `${product.price}€`
        : `${product.price}€`;

    const oldPriceElement = document.getElementById('detail-product-old-price');
    oldPriceElement.textContent = product.oldPrice ? `${product.oldPrice}€` : '';

    document.getElementById('detail-product-promo').textContent = product.promo ? 'PROMO' : '';
    document.getElementById('detail-product-description').textContent = product.description;

    // Mettre à jour le bouton wishlist
    const isInWishlist = wishlist.some(item => item.id === productId);
    const wishlistBtn = document.getElementById('detail-wishlist-btn');
    wishlistBtn.innerHTML = isInWishlist
        ? '<i class="fas fa-heart"></i> Retirer des favoris'
        : '<i class="far fa-heart"></i> Ajouter aux favoris';

    // Afficher les spécifications
    displayProductSpecs(product);

    // Afficher le stock
    displayStockInfo(product);

    // Afficher les avis
    displayProductReviews(productId);

    // Afficher la page
    showPage('product-detail');
}

function displayProductSpecs(product) {
    const specsContainer = document.getElementById('product-specs');
    const specs = generateSpecsForProduct(product);

    specsContainer.innerHTML = `
        <h3>Caractéristiques</h3>
        <ul>
            ${specs.map(spec => `<li><strong>${spec.name}:</strong> ${spec.value}</li>`).join('')}
        </ul>
    `;
}

function generateSpecsForProduct(product) {
    const baseSpecs = [
        { name: 'Marque', value: product.brand.charAt(0).toUpperCase() + product.brand.slice(1) },
        { name: 'Catégorie', value: getCategoryName(product.category) }
    ];

    if (product.category === 'smartphone') {
        baseSpecs.push(
            { name: 'Écran', value: '6.1" OLED' },
            { name: 'RAM', value: '8 Go' },
            { name: 'Stockage', value: '128 Go' },
            { name: 'Batterie', value: '4000 mAh' }
        );
    } else if (product.category === 'laptop') {
        baseSpecs.push(
            { name: 'Écran', value: '13.3" Retina' },
            { name: 'Processeur', value: 'Intel Core i5' },
            { name: 'RAM', value: '8 Go' },
            { name: 'Stockage', value: '256 Go SSD' }
        );
    } else if (product.category === 'tablet') {
        baseSpecs.push(
            { name: 'Écran', value: '10.9" Liquid Retina' },
            { name: 'Stockage', value: '64 Go' },
            { name: 'Compatibilité Stylet', value: 'Oui' }
        );
    } else if (product.category === 'accessory') {
        baseSpecs.push(
            { name: 'Compatibilité', value: 'Universelle' },
            { name: 'Couleur', value: 'Blanc' },
            { name: 'Garantie', value: '1 an' }
        );
    }

    return baseSpecs;
}

function getCategoryName(category) {
    const names = {
        smartphone: 'Smartphone',
        laptop: 'Ordinateur portable',
        tablet: 'Tablette',
        accessory: 'Accessoire'
    };
    return names[category] || category;
}

function displayStockInfo(product) {
    const stockContainer = document.getElementById('stock-info');
    const stockStatus = getStockStatus(product.stock);

    stockContainer.innerHTML = `
        <div class="${stockStatus.class}">
            <i class="fas ${stockStatus.icon}"></i> ${stockStatus.text}
        </div>
    `;
}

function displayProductReviews(productId) {
    const reviewsContainer = document.getElementById('product-reviews-list');
    const productReviews = reviews[productId] || [];

    if (productReviews.length === 0) {
        reviewsContainer.innerHTML = '<p>Aucun avis pour ce produit. Soyez le premier à donner votre avis!</p>';
        return;
    }

    const averageRating = productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length;

    reviewsContainer.innerHTML = `
        <div class="average-rating">
            <div class="rating-stars">
                ${generateStarRating(averageRating)}
            </div>
            <span>${averageRating.toFixed(1)}/5 (${productReviews.length} avis)</span>
        </div>
        <div class="reviews-list">
            ${productReviews.map(review => `
                <div class="review-item">
                    <div class="review-header">
                        <div class="reviewer-name">${review.user}</div>
                        <div class="review-date">${review.date}</div>
                    </div>
                    <div class="review-rating">
                        ${generateStarRating(review.rating)}
                    </div>
                    <h4 class="review-title">${review.title}</h4>
                    <p class="review-content">${review.content}</p>
                </div>
            `).join('')}
        </div>
    `;
}

function generateStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Recherche
function handleSearch() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const resultsContainer = document.getElementById('search-results');

    if (searchTerm.length < 2) {
        resultsContainer.style.display = 'none';
        return;
    }

    const results = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm)
    );

    if (results.length > 0) {
        resultsContainer.innerHTML = results.map(product => `
            <div class="search-result-item" onclick="selectSearchResult(${product.id})">
                <img src="${product.image}" alt="${product.name}" class="search-result-image">
                <div>
                    <strong>${product.name}</strong>
                    <div>${product.price}€ • ${getCategoryName(product.category)}</div>
                </div>
            </div>
        `).join('');
        resultsContainer.style.display = 'block';
    } else {
        resultsContainer.innerHTML = '<div class="search-result-item">Aucun résultat trouvé</div>';
        resultsContainer.style.display = 'block';
    }
}

function selectSearchResult(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        showPage(product.category + 's');
        document.getElementById('search-input').value = '';
        document.getElementById('search-results').style.display = 'none';

        // Animation de scroll vers le produit
        setTimeout(() => {
            const productElement = document.querySelector(`.product-card[data-id="${productId}"]`);
            if (productElement) {
                productElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                productElement.style.animation = 'highlight 2s ease';
            }
        }, 500);
    }
}

// Filtres
function setupFilters() {
    // Smartphones
    document.getElementById('smartphone-brand').addEventListener('change', filterSmartphones);
    document.getElementById('smartphone-price').addEventListener('change', filterSmartphones);

    // Ordinateurs
    document.getElementById('laptop-type').addEventListener('change', filterLaptops);
    document.getElementById('laptop-brand').addEventListener('change', filterLaptops);

    // Tablettes
    document.getElementById('tablet-size').addEventListener('change', filterTablets);
    document.getElementById('tablet-brand').addEventListener('change', filterTablets);

    // Accessoires
    document.getElementById('accessory-type').addEventListener('change', filterAccessories);
}

function filterSmartphones() {
    const brand = document.getElementById('smartphone-brand').value;
    const price = document.getElementById('smartphone-price').value;

    let filtered = products.filter(p => p.category === 'smartphone');

    if (brand !== 'all') filtered = filtered.filter(p => p.brand === brand);
    if (price !== 'all') {
        filtered = filtered.filter(p => {
            if (price === '0-500') return p.price <= 500;
            if (price === '500-1000') return p.price > 500 && p.price <= 1000;
            if (price === '1000+') return p.price > 1000;
            return true;
        });
    }

    const container = document.getElementById('smartphones-products');
    if (container) {
        container.innerHTML = filtered.map(p => createProductCard(p)).join('');
    }
}

function filterLaptops() {
    const type = document.getElementById('laptop-type').value;
    const brand = document.getElementById('laptop-brand').value;

    let filtered = products.filter(p => p.category === 'laptop');

    if (brand !== 'all') filtered = filtered.filter(p => p.brand === brand);
    if (type !== 'all') {
        filtered = filtered.filter(p => {
            if (type === 'gaming') return p.name.toLowerCase().includes('gaming') || p.name.toLowerCase().includes('rog') || p.name.toLowerCase().includes('razer');
            if (type === 'ultrabook') return p.name.toLowerCase().includes('air') || p.name.toLowerCase().includes('spectre') || p.name.toLowerCase().includes('xps');
            if (type === 'workstation') return p.name.toLowerCase().includes('pro') || p.name.toLowerCase().includes('thinkpad') || p.name.toLowerCase().includes('workstation');
            return true;
        });
    }

    const container = document.getElementById('laptops-products');
    if (container) {
        container.innerHTML = filtered.map(p => createProductCard(p)).join('');
    }
}

function filterTablets() {
    const size = document.getElementById('tablet-size').value;
    const brand = document.getElementById('tablet-brand').value;

    let filtered = products.filter(p => p.category === 'tablet');

    if (brand !== 'all') filtered = filtered.filter(p => p.brand === brand);
    if (size !== 'all') {
        filtered = filtered.filter(p => {
            if (size === 'small') return p.name.includes('Mini') || p.name.includes('FE');
            if (size === 'medium') return p.name.includes('Air') || p.name.includes('10');
            if (size === 'large') return p.name.includes('Pro') || p.name.includes('Ultra') || p.name.includes('12.9') || p.name.includes('13.2');
            return true;
        });
    }

    const container = document.getElementById('tablets-products');
    if (container) {
        container.innerHTML = filtered.map(p => createProductCard(p)).join('');
    }
}

function filterAccessories() {
    const type = document.getElementById('accessory-type').value;

    let filtered = products.filter(p => p.category === 'accessory');

    if (type !== 'all') {
        filtered = filtered.filter(p => {
            if (type === 'audio') return p.name.toLowerCase().includes('airpods') || p.name.toLowerCase().includes('casque') || p.name.toLowerCase().includes('sony') || p.name.toLowerCase().includes('watch');
            if (type === 'charging') return p.name.toLowerCase().includes('chargeur') || p.name.toLowerCase().includes('power') || p.name.toLowerCase().includes('mag');
            if (type === 'protection') return p.name.toLowerCase().includes('coque') || p.name.toLowerCase().includes('protection');
            if (type === 'computing') return p.name.toLowerCase().includes('clavier') || p.name.toLowerCase().includes('souris') || p.name.toLowerCase().includes('webcam') || p.name.toLowerCase().includes('station');
            return true;
        });
    }

    const container = document.getElementById('accessories-products');
    if (container) {
        container.innerHTML = filtered.map(p => createProductCard(p)).join('');
    }
}

// Gestion du panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock === 0) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            showNotification('Stock insuffisant pour ce produit', 'error');
            return;
        }
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    saveToStorage();
    showAddToCartAnimation();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveToStorage();
}

function updateCartUI() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = cartCount;

    const cartItems = document.getElementById('cart-items');
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    let discount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percent') {
            discount = subtotal * (appliedCoupon.discount / 100);
        } else if (appliedCoupon.type === 'fixed') {
            discount = appliedCoupon.discount;
        }
    }

    const total = subtotal - discount;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
        appliedCoupon = null;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price}€ x ${item.quantity}</p>
                </div>
                <div class="cart-item-actions">
                    <span class="cart-item-total">${item.price * item.quantity}€</span>
                    <button class="btn-danger" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    document.getElementById('cart-subtotal').textContent = `${subtotal.toFixed(2)}€`;
    document.getElementById('cart-discount').textContent = `-${discount.toFixed(2)}€`;
    document.getElementById('cart-total-price').textContent = `${total.toFixed(2)}€`;
}

// Gestion des favoris
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const existingIndex = wishlist.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
    } else {
        wishlist.push(product);
    }

    updateWishlistUI();
    saveToStorage();

    // Mettre à jour le bouton wishlist sur la carte produit
    const wishlistBtn = document.querySelector(`.product-card[data-id="${productId}"] .wishlist-btn`);
    if (wishlistBtn) {
        wishlistBtn.classList.toggle('active', existingIndex === -1);
    }
}

function updateWishlistUI() {
    const wishlistCount = wishlist.length;
    document.querySelector('.wishlist-count').textContent = wishlistCount;

    const wishlistItems = document.getElementById('wishlist-items');

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="empty-wishlist">Aucun produit dans vos favoris</p>';
    } else {
        wishlistItems.innerHTML = wishlist.map(item => `
            <div class="wishlist-item">
                <div class="wishlist-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price}€</p>
                </div>
                <div class="wishlist-item-actions">
                    <button class="btn-primary" onclick="addToCart(${item.id})">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                    <button class="btn-danger" onclick="toggleWishlist(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// Système de coupons
function applyCoupon() {
    const couponCode = document.getElementById('coupon-code').value.toUpperCase();
    const couponMessage = document.getElementById('coupon-message');
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    const coupon = coupons.find(c => c.code === couponCode);

    if (!coupon) {
        couponMessage.innerHTML = '<div class="coupon-error">Code promo invalide</div>';
        return;
    }

    if (subtotal < coupon.minAmount) {
        couponMessage.innerHTML = `<div class="coupon-error">Minimum ${coupon.minAmount}€ requis pour ce code</div>`;
        return;
    }

    appliedCoupon = coupon;
    updateCartUI();

    let message = '';
    if (coupon.type === 'percent') {
        message = `Réduction de ${coupon.discount}% appliquée!`;
    } else if (coupon.type === 'fixed') {
        message = `Réduction de ${coupon.discount}€ appliquée!`;
    } else if (coupon.type === 'shipping') {
        message = 'Livraison gratuite appliquée!';
    }

    couponMessage.innerHTML = `<div class="coupon-success">${message}</div>`;
    showNotification(message, 'success');
}

function applyCartCoupon() {
    const couponCode = document.getElementById('cart-coupon-code').value.toUpperCase();
    const couponMessage = document.getElementById('cart-coupon-message');
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    const coupon = coupons.find(c => c.code === couponCode);

    if (!coupon) {
        couponMessage.innerHTML = '<div class="coupon-error">Code promo invalide</div>';
        return;
    }

    if (subtotal < coupon.minAmount) {
        couponMessage.innerHTML = `<div class="coupon-error">Minimum ${coupon.minAmount}€ requis pour ce code</div>`;
        return;
    }

    appliedCoupon = coupon;
    updateCartUI();

    let message = '';
    if (coupon.type === 'percent') {
        message = `Réduction de ${coupon.discount}% appliquée!`;
    } else if (coupon.type === 'fixed') {
        message = `Réduction de ${coupon.discount}€ appliquée!`;
    } else if (coupon.type === 'shipping') {
        message = 'Livraison gratuite appliquée!';
    }

    couponMessage.innerHTML = `<div class="coupon-success">${message}</div>`;
    showNotification(message, 'success');
}

// Comparaison de produits
function addToCompare(productId) {
    const product = products.find(p => p.id === productId);

    if (compareList.length >= 4) {
        showNotification('Vous ne pouvez comparer que 4 produits maximum', 'error');
        return;
    }

    if (compareList.some(item => item.id === productId)) {
        showNotification('Produit déjà dans la comparaison', 'info');
        return;
    }

    compareList.push(product);
    localStorage.setItem('techstore_compare', JSON.stringify(compareList));
    showNotification('Produit ajouté à la comparaison', 'success');
}

function displayCompareProducts() {
    const compareContainer = document.getElementById('compare-products');

    if (compareList.length === 0) {
        compareContainer.innerHTML = '<p>Aucun produit à comparer. Ajoutez des produits à la comparaison depuis les pages produits.</p>';
        return;
    }

    // Récupérer toutes les spécifications uniques
    const allSpecs = [];
    compareList.forEach(product => {
        const specs = generateSpecsForProduct(product);
        specs.forEach(spec => {
            if (!allSpecs.find(s => s.name === spec.name)) {
                allSpecs.push(spec);
            }
        });
    });

    let tableHTML = `
        <div class="compare-table-container">
            <table class="compare-table">
                <thead>
                    <tr>
                        <th>Caractéristiques</th>
                        ${compareList.map(product => `
                            <th class="compare-product">
                                <img src="${product.image}" alt="${product.name}">
                                <div>${product.name}</div>
                                <div class="product-price">${product.price}€</div>
                                <button class="btn-danger" onclick="removeFromCompare(${product.id})">
                                    <i class="fas fa-times"></i> Retirer
                                </button>
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody>
    `;

    // Ajouter les spécifications
    allSpecs.forEach(spec => {
        tableHTML += `
            <tr>
                <td><strong>${spec.name}</strong></td>
                ${compareList.map(product => {
            const productSpecs = generateSpecsForProduct(product);
            const productSpec = productSpecs.find(s => s.name === spec.name);
            return `<td>${productSpec ? productSpec.value : '-'}</td>`;
        }).join('')}
            </tr>
        `;
    });

    // Ajouter les actions
    tableHTML += `
            <tr>
                <td><strong>Actions</strong></td>
                ${compareList.map(product => `
                    <td>
                        <button class="btn-primary" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Ajouter
                        </button>
                        <button class="btn-secondary" onclick="viewProduct(${product.id})">
                            <i class="fas fa-eye"></i> Voir
                        </button>
                    </td>
                `).join('')}
            </tr>
        </tbody>
        </table>
        </div>
    `;

    compareContainer.innerHTML = tableHTML;
}

function removeFromCompare(productId) {
    compareList = compareList.filter(item => item.id !== productId);
    localStorage.setItem('techstore_compare', JSON.stringify(compareList));
    displayCompareProducts();
    showNotification('Produit retiré de la comparaison', 'info');
}

// Système d'utilisateurs
function handleUserButton() {
    if (currentUser) {
        showPage('account');
    } else {
        openLoginModal();
    }
}

function updateUserUI() {
    const userBtn = document.getElementById('user-btn');
    if (currentUser) {
        userBtn.innerHTML = '<i class="fas fa-user"></i>';
        userBtn.setAttribute('title', `Connecté en tant que ${currentUser.name}`);
    } else {
        userBtn.innerHTML = '<i class="far fa-user"></i>';
        userBtn.setAttribute('title', 'Se connecter');
    }
}

function openLoginModal() {
    closeModals();
    modals.login.classList.add('active');
}

function openRegisterModal() {
    closeModals();
    modals.register.classList.add('active');
}

function login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('techstore_currentUser', JSON.stringify(currentUser));
        updateUserUI();
        closeModals();
        showNotification('Connexion réussie!', 'success');
    } else {
        showNotification('Email ou mot de passe incorrect', 'error');
    }
}

function register() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;

    if (!name || !email || !password) {
        showNotification('Veuillez remplir tous les champs', 'error');
        return;
    }

    if (password !== confirm) {
        showNotification('Les mots de passe ne correspondent pas', 'error');
        return;
    }

    if (users.some(u => u.email === email)) {
        showNotification('Cet email est déjà utilisé', 'error');
        return;
    }

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        addresses: []
    };

    users.push(newUser);
    localStorage.setItem('techstore_users', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('techstore_currentUser', JSON.stringify(currentUser));
    updateUserUI();
    closeModals();
    showNotification('Compte créé avec succès!', 'success');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('techstore_currentUser');
    updateUserUI();
    showPage('home');
    showNotification('Déconnexion réussie', 'info');
}

function loadAccountData() {
    if (!currentUser) return;

    // Profil
    document.getElementById('account-name').textContent = currentUser.name;
    document.getElementById('account-email').textContent = currentUser.email;

    // Commandes
    displayUserOrders();

    // Adresses
    displayUserAddresses();
}

function displayUserOrders() {
    const ordersList = document.getElementById('orders-list');
    const userOrders = orders.filter(order => order.userId === currentUser.id);

    if (userOrders.length === 0) {
        ordersList.innerHTML = '<p>Aucune commande passée pour le moment.</p>';
        return;
    }

    ordersList.innerHTML = userOrders.map(order => `
        <div class="order-item">
            <div class="order-header">
                <strong>Commande #${order.id}</strong>
                <span>${order.date}</span>
            </div>
            <div class="order-status ${order.status}">
                Statut: ${getOrderStatusText(order.status)}
            </div>
            <div class="order-total">
                Total: ${order.total}€
            </div>
        </div>
    `).join('');
}

function getOrderStatusText(status) {
    const statuses = {
        'pending': 'En attente',
        'processing': 'En traitement',
        'shipped': 'Expédiée',
        'delivered': 'Livrée',
        'cancelled': 'Annulée'
    };
    return statuses[status] || status;
}

function displayUserAddresses() {
    const addressesList = document.getElementById('addresses-list');
    const userAddresses = currentUser.addresses || [];

    if (userAddresses.length === 0) {
        addressesList.innerHTML = '<p>Aucune adresse enregistrée.</p>';
        return;
    }

    addressesList.innerHTML = userAddresses.map(address => `
        <div class="address-item">
            <strong>${address.name}</strong>
            <p>${address.street}</p>
            <p>${address.city}, ${address.zipCode}</p>
            <button class="btn-secondary">Modifier</button>
            <button class="btn-danger">Supprimer</button>
        </div>
    `).join('');
}

function setupAccountTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const tabId = this.getAttribute('data-tab');

            // Désactiver tous les onglets
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

            // Activer l'onglet courant
            this.classList.add('active');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// Avis et notations
function openReviewModal() {
    if (!currentUser) {
        showNotification('Veuillez vous connecter pour laisser un avis', 'error');
        openLoginModal();
        return;
    }

    // Réinitialiser le formulaire
    document.querySelectorAll('.stars i').forEach(star => {
        star.className = 'far fa-star';
    });
    document.getElementById('review-title').value = '';
    document.getElementById('review-content').value = '';

    // Ouvrir le modal
    openModal('review');
}

function submitReview() {
    const rating = getSelectedRating();
    const title = document.getElementById('review-title').value;
    const content = document.getElementById('review-content').value;

    if (rating === 0) {
        showNotification('Veuillez donner une note', 'error');
        return;
    }

    if (!title.trim() || !content.trim()) {
        showNotification('Veuillez remplir tous les champs', 'error');
        return;
    }

    // Créer l'objet avis
    const review = {
        id: Date.now(),
        productId: currentProductId,
        user: currentUser.name,
        rating: rating,
        title: title,
        content: content,
        date: new Date().toLocaleDateString('fr-FR')
    };

    // Ajouter aux avis
    if (!reviews[currentProductId]) {
        reviews[currentProductId] = [];
    }
    reviews[currentProductId].push(review);

    // Sauvegarder
    localStorage.setItem('techstore_reviews', JSON.stringify(reviews));

    // Fermer le modal et rafraîchir les avis
    closeModals();
    displayProductReviews(currentProductId);

    // Afficher une confirmation
    showNotification('Votre avis a été publié avec succès!', 'success');
}

function setupRatingStars() {
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('fa-star') && e.target.closest('.stars')) {
            const starsContainer = e.target.closest('.stars');
            const rating = parseInt(e.target.getAttribute('data-rating'));

            // Mettre à jour l'affichage des étoiles
            const stars = starsContainer.querySelectorAll('i');
            stars.forEach((star, index) => {
                if (index < rating) {
                    star.className = 'fas fa-star';
                } else {
                    star.className = 'far fa-star';
                }
                star.setAttribute('data-rating', index + 1);
            });

            // Stocker la note sélectionnée
            starsContainer.setAttribute('data-selected-rating', rating);
        }
    });
}

function getSelectedRating() {
    const starsContainer = document.querySelector('.stars');
    return parseInt(starsContainer.getAttribute('data-selected-rating') || 0);
}

// Processus de commande
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Votre panier est vide', 'error');
        return;
    }

    if (!currentUser) {
        showNotification('Veuillez vous connecter pour passer commande', 'error');
        openLoginModal();
        return;
    }

    openModal('checkout');
    resetCheckoutProcess();
    updateCheckoutSummary();
}

function setupCheckoutProcess() {
    let currentStep = 1;

    document.getElementById('checkout-next').addEventListener('click', function () {
        if (currentStep === 1 && !validateStep1()) {
            showNotification('Veuillez remplir toutes les informations d\'adresse', 'error');
            return;
        }

        if (currentStep < 3) {
            currentStep++;
            updateCheckoutSteps(currentStep);
        }

        if (currentStep === 3) {
            document.getElementById('checkout-next').style.display = 'none';
            document.getElementById('checkout-confirm').style.display = 'block';
        }
    });

    document.getElementById('checkout-prev').addEventListener('click', function () {
        if (currentStep > 1) {
            currentStep--;
            updateCheckoutSteps(currentStep);
            document.getElementById('checkout-next').style.display = 'block';
            document.getElementById('checkout-confirm').style.display = 'none';
        }
    });

    document.getElementById('checkout-confirm').addEventListener('click', function () {
        placeOrder();
    });
}

function resetCheckoutProcess() {
    document.querySelectorAll('.checkout-step').forEach(step => step.classList.remove('active'));
    document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));

    document.getElementById('checkout-step-1').classList.add('active');
    document.querySelector('.step[data-step="1"]').classList.add('active');

    document.getElementById('checkout-next').style.display = 'block';
    document.getElementById('checkout-confirm').style.display = 'none';
}

function updateCheckoutSteps(step) {
    document.querySelectorAll('.checkout-step').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));

    document.getElementById(`checkout-step-${step}`).classList.add('active');
    document.querySelector(`.step[data-step="${step}"]`).classList.add('active');
}

function validateStep1() {
    const name = document.getElementById('checkout-name').value;
    const address = document.getElementById('checkout-address').value;
    const city = document.getElementById('checkout-city').value;
    const zip = document.getElementById('checkout-zip').value;

    return name && address && city && zip;
}

function updateCheckoutSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    let discount = 0;

    if (appliedCoupon) {
        if (appliedCoupon.type === 'percent') {
            discount = subtotal * (appliedCoupon.discount / 100);
        } else if (appliedCoupon.type === 'fixed') {
            discount = appliedCoupon.discount;
        }
    }

    const total = subtotal - discount;

    document.getElementById('checkout-summary').innerHTML = `
        ${cart.map(item => `
            <div class="checkout-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}€</span>
            </div>
        `).join('')}
        ${appliedCoupon ? `
            <div class="checkout-discount">
                <span>Réduction (${appliedCoupon.code})</span>
                <span>-${discount.toFixed(2)}€</span>
            </div>
        ` : ''}
    `;

    document.getElementById('checkout-total').textContent = `${total.toFixed(2)}€`;
}

function placeOrder() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    let discount = 0;

    if (appliedCoupon) {
        if (appliedCoupon.type === 'percent') {
            discount = subtotal * (appliedCoupon.discount / 100);
        } else if (appliedCoupon.type === 'fixed') {
            discount = appliedCoupon.discount;
        }
    }

    const total = subtotal - discount;

    const order = {
        id: Date.now(),
        userId: currentUser.id,
        date: new Date().toLocaleDateString('fr-FR'),
        items: [...cart],
        subtotal: subtotal,
        discount: discount,
        total: total,
        status: 'pending',
        shippingAddress: {
            name: document.getElementById('checkout-name').value,
            address: document.getElementById('checkout-address').value,
            city: document.getElementById('checkout-city').value,
            zipCode: document.getElementById('checkout-zip').value
        },
        paymentMethod: document.querySelector('input[name="payment"]:checked').value
    };

    orders.push(order);
    localStorage.setItem('techstore_orders', JSON.stringify(orders));

    // Vider le panier
    cart = [];
    appliedCoupon = null;
    updateCartUI();
    saveToStorage();

    closeModals();
    showNotification('Commande passée avec succès!', 'success');

    // Rediriger vers la page compte
    showPage('account');
}

// Modals
function openModal(modalName) {
    closeModals();
    if (modals[modalName]) {
        modals[modalName].classList.add('active');
    }
}

function closeModals() {
    Object.values(modals).forEach(modal => modal.classList.remove('active'));
}

// Timer promotion
function startPromoTimer() {
    function updateTimer() {
        const now = new Date();
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const diff = endOfDay - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('promo-timer').textContent =
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// Stockage local
function saveToStorage() {
    localStorage.setItem('techstore_cart', JSON.stringify(cart));
    localStorage.setItem('techstore_wishlist', JSON.stringify(wishlist));
    localStorage.setItem('techstore_users', JSON.stringify(users));
    localStorage.setItem('techstore_orders', JSON.stringify(orders));
    localStorage.setItem('techstore_reviews', JSON.stringify(reviews));
    localStorage.setItem('techstore_compare', JSON.stringify(compareList));
}

function loadFromStorage() {
    const savedCart = localStorage.getItem('techstore_cart');
    const savedWishlist = localStorage.getItem('techstore_wishlist');
    const savedUsers = localStorage.getItem('techstore_users');
    const savedOrders = localStorage.getItem('techstore_orders');
    const savedReviews = localStorage.getItem('techstore_reviews');
    const savedCompare = localStorage.getItem('techstore_compare');

    if (savedCart) cart = JSON.parse(savedCart);
    if (savedWishlist) wishlist = JSON.parse(savedWishlist);
    if (savedUsers) users = JSON.parse(savedUsers);
    if (savedOrders) orders = JSON.parse(savedOrders);
    if (savedReviews) reviews = JSON.parse(savedReviews);
    if (savedCompare) compareList = JSON.parse(savedCompare);

    updateCartUI();
    updateWishlistUI();
}

// Animations et notifications
function showAddToCartAnimation() {
    const animation = document.createElement('div');
    animation.className = 'add-to-cart-animation';
    animation.innerHTML = '<i class="fas fa-check"></i> Ajouté au panier!';
    animation.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(animation);

    setTimeout(() => {
        animation.remove();
    }, 2000);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        color: white;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Fonctions manquantes pour la gestion des adresses
function openAddAddressModal() {
    showNotification('Fonctionnalité en cours de développement', 'info');
}

// CSS pour les animations et images
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes highlight {
        0% { background-color: transparent; }
        50% { background-color: rgba(37, 99, 235, 0.1); }
        100% { background-color: transparent; }
    }
    
    .nav-links a.active {
        color: var(--accent) !important;
    }
    
    .add-to-cart-animation {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    }
    
    .product-image {
        position: relative;
        width: 100%;
        height: 200px;
        background: var(--light);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
    }
    
    .product-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: var(--transition);
    }
    
    .product-image:hover img {
        transform: scale(1.05);
    }
    
    .image-placeholder {
        position: absolute;
        font-size: 3rem;
        opacity: 0.3;
    }
    
    .search-result-image {
        width: 40px;
        height: 40px;
        object-fit: cover;
        border-radius: 4px;
    }
    
    .search-result-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 15px;
        border-bottom: 1px solid #eee;
        cursor: pointer;
    }
    
    .search-result-item:hover {
        background: var(--light);
    }
    
    .search-result-item:last-child {
        border-bottom: none;
    }
    
    .stock-info {
        padding: 5px 10px;
        border-radius: 4px;
        font-size: 0.8rem;
        margin-bottom: 10px;
    }
    
    .stock-in {
        background: #d1fae5;
        color: #065f46;
    }
    
    .stock-low {
        background: #fef3c7;
        color: #92400e;
    }
    
    .stock-out {
        background: #fee2e2;
        color: #991b1b;
    }
    
    .order-item {
        background: white;
        padding: 20px;
        border-radius: var(--border-radius);
        margin-bottom: 15px;
        box-shadow: var(--shadow);
    }
    
    .order-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 10px;
    }
    
    .order-status {
        padding: 5px 10px;
        border-radius: 4px;
        display: inline-block;
        margin-bottom: 10px;
    }
    
    .order-status.pending {
        background: #fef3c7;
        color: #92400e;
    }
    
    .order-status.processing {
        background: #dbeafe;
        color: #1e40af;
    }
    
    .order-status.shipped {
        background: #d1fae5;
        color: #065f46;
    }
    
    .order-status.delivered {
        background: #dcfce7;
        color: #166534;
    }
    
    .order-status.cancelled {
        background: #fee2e2;
        color: #991b1b;
    }
    
    .address-item {
        background: white;
        padding: 20px;
        border-radius: var(--border-radius);
        margin-bottom: 15px;
        box-shadow: var(--shadow);
    }
    
    .checkout-item, .checkout-discount {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
        border-bottom: 1px solid #eee;
    }
    
    .compare-table-container {
        overflow-x: auto;
    }
`;
document.head.appendChild(style);