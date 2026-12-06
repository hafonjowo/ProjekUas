// Auto-generated browser bundle for Cafe Pingopi POS
(() => {
'use strict';

// === menuData.js ===
/**
 * Daftar menu lengkap Cafe Pingopi dengan 4 kategori (total 32 variasi menu):
 * Paketan (8), Makanan (8), Minuman (8), dan Snack (8).
 */
const MENU_ITEMS = [
    // === PAKETAN (8) ===
    {
        id: 'PKT-01',
        name: 'Paket Nongkrong Berdua',
        category: 'Paketan',
        price: 68000,
        originalPrice: 82000,
        discountBadge: 'Hemat 17%',
        description: '2 Es Kopi Susu Pingopi + 1 Kentang Goreng Truffle + 1 Pisang Bakar.',
        tag: 'Best Seller',
        emoji: '☕🍟',
        accentColor: '#d1fae5',
        available: true,
    },
    {
        id: 'PKT-02',
        name: 'Paket Kopi & Croissant',
        category: 'Paketan',
        price: 38000,
        originalPrice: 45000,
        discountBadge: 'Hemat 15%',
        description: '1 Caramel Macchiato (Hot/Ice) + 1 Butter Croissant hangat.',
        tag: 'Sarapan',
        emoji: '🥐☕',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'PKT-03',
        name: 'Paket Kenyang Pingopi',
        category: 'Paketan',
        price: 52000,
        originalPrice: 60000,
        discountBadge: 'Favorit',
        description: '1 Chicken Katsu Rice Bowl + 1 Lychee Tea Segar + 1 Tahu Walik.',
        tag: 'Komplit',
        emoji: '🍛🧋',
        accentColor: '#dcfce7',
        available: true,
    },
    {
        id: 'PKT-04',
        name: 'Paket Ramean Mabar (4 Orang)',
        category: 'Paketan',
        price: 125000,
        originalPrice: 150000,
        discountBadge: 'Hemat 25K',
        description: '4 Minuman Pilihan + 2 Snack Platter + 2 Nasi Goreng Pingopi.',
        tag: 'Grup',
        emoji: '🍽️🥤',
        accentColor: '#e0f2fe',
        available: true,
    },
    {
        id: 'PKT-05',
        name: 'Paket Nugas Produktif',
        category: 'Paketan',
        price: 36000,
        originalPrice: 44000,
        discountBadge: 'Hemat 18%',
        description: '1 Iced Americano House Blend + 1 Roti Bakar Kaya & Keju.',
        tag: 'WFC',
        emoji: '💻☕',
        accentColor: '#ede9fe',
        available: true,
    },
    {
        id: 'PKT-06',
        name: 'Paket Sore Manis',
        category: 'Paketan',
        price: 44000,
        originalPrice: 52000,
        discountBadge: 'Promo Sore',
        description: '1 Iced Matcha Latte + 1 Croffle Caramel Almond renyah.',
        tag: 'Sweet',
        emoji: '🧇🍵',
        accentColor: '#fce7f3',
        available: true,
    },
    {
        id: 'PKT-07',
        name: 'Paket Pedas Mantap',
        category: 'Paketan',
        price: 42000,
        originalPrice: 49000,
        discountBadge: 'Hemat 7K',
        description: '1 Ayam Geprek Sambal Matah + 1 Lemon Tea Mint Dingin.',
        tag: 'Pedas',
        emoji: '🌶️🍗',
        accentColor: '#fee2e2',
        available: true,
    },
    {
        id: 'PKT-08',
        name: 'Paket Date Night Pingopi',
        category: 'Paketan',
        price: 118000,
        originalPrice: 138000,
        discountBadge: 'Couple',
        description: '2 Spaghetti Carbonara + 2 Red Velvet Latte + 1 Churros Kayu Manis.',
        tag: 'Berdua',
        emoji: '🍝💖',
        accentColor: '#fae8ff',
        available: true,
    },
    // === MAKANAN (8) ===
    {
        id: 'MKN-01',
        name: 'Nasi Goreng Pingopi Spesial',
        category: 'Makanan',
        price: 32000,
        description: 'Nasi goreng bumbu rempah khas dengan telur mata sapi, ayam suwir, dan acar.',
        tag: 'Pedas Sedang',
        emoji: '🍳',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'MKN-02',
        name: 'Chicken Katsu Rice Bowl',
        category: 'Makanan',
        price: 35000,
        description: 'Ayam katsu renyah dengan saus teriyaki/mentai di atas nasi hangat.',
        tag: 'Favorit',
        emoji: '🍗',
        accentColor: '#fef9c3',
        available: true,
    },
    {
        id: 'MKN-03',
        name: 'Spaghetti Creamy Carbonara',
        category: 'Makanan',
        price: 38000,
        description: 'Pasta spaghetti saus keju creamy dengan smoked beef dan taburan parsley.',
        tag: 'Western',
        emoji: '🍝',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'MKN-04',
        name: 'Mie Tek-Tek Kuah Pingopi',
        category: 'Makanan',
        price: 28000,
        description: 'Mie kuah gurih hangat dengan sawi, telur orak-arik, dan kerupuk.',
        tag: 'Hangat',
        emoji: '🍜',
        accentColor: '#fee2e2',
        available: true,
    },
    {
        id: 'MKN-05',
        name: 'Ayam Geprek Sambal Matah',
        category: 'Makanan',
        price: 31000,
        description: 'Ayam goreng tepung renyah digeprek dengan sambal matah Bali segar & nasi.',
        tag: 'Pedas Segar',
        emoji: '🌶️',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'MKN-06',
        name: 'Beef Burger & Cheese Fries',
        category: 'Makanan',
        price: 45000,
        description: 'Patty daging sapi juicy, keju cheddar leleh, selada segar, dan kentang keju.',
        tag: 'Signature',
        emoji: '🍔',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'MKN-07',
        name: 'Rice Bowl Beef Bulgogi',
        category: 'Makanan',
        price: 42000,
        description: 'Irisan daging sapi panggang saus bulgogi manis gurih dengan wijen & telur.',
        tag: 'Korean',
        emoji: '🥩',
        accentColor: '#dcfce7',
        available: true,
    },
    {
        id: 'MKN-08',
        name: 'Soto Ayam Lamongan Hangat',
        category: 'Makanan',
        price: 29000,
        description: 'Kuah kuning gurih dengan koya, suwiran ayam, soun, telur rebus, dan nasi.',
        tag: 'Nusantara',
        emoji: '🍲',
        accentColor: '#fef9c3',
        available: true,
    },
    // === MINUMAN (8) ===
    {
        id: 'MNM-01',
        name: 'Es Kopi Susu Gula Aren',
        category: 'Minuman',
        price: 22000,
        description: 'Espresso arabika house blend dengan susu segar dan gula aren organik.',
        tag: 'Signature',
        emoji: '🧋',
        accentColor: '#ede9fe',
        available: true,
    },
    {
        id: 'MNM-02',
        name: 'Iced Matcha Latte',
        category: 'Minuman',
        price: 26000,
        description: 'Pure Uji Matcha Jepang berpadu dengan susu creamy dan es batu.',
        tag: 'Non-Kopi',
        emoji: '🍵',
        accentColor: '#dcfce7',
        available: true,
    },
    {
        id: 'MNM-03',
        name: 'Caramel Macchiato',
        category: 'Minuman',
        price: 28000,
        description: 'Espresso, susu steamed lembut, dan sirup karamel manis legit.',
        tag: 'Kopi',
        emoji: '☕',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'MNM-04',
        name: 'Lychee Tea Segar',
        category: 'Minuman',
        price: 20000,
        description: 'Teh melati dingin dengan buah leci utuh dan sensasi segar.',
        tag: 'Fresh',
        emoji: '🍹',
        accentColor: '#fce7f3',
        available: true,
    },
    {
        id: 'MNM-05',
        name: 'Iced Americano House Blend',
        category: 'Minuman',
        price: 19000,
        description: 'Double shot espresso arabika Gayo disajikan dingin tanpa gula.',
        tag: 'Strong',
        emoji: '🖤',
        accentColor: '#e2e8f0',
        available: true,
    },
    {
        id: 'MNM-06',
        name: 'Red Velvet Latte',
        category: 'Minuman',
        price: 27000,
        description: 'Minuman red velvet creamy dengan sentuhan cokelat dan foam susu lembut.',
        tag: 'Sweet',
        emoji: '🥤',
        accentColor: '#ffe4e6',
        available: true,
    },
    {
        id: 'MNM-07',
        name: 'Chocolate Hazelnut Cream',
        category: 'Minuman',
        price: 26000,
        description: 'Cokelat Belgia pekat berpadu aroma hazelnut panggang dan whipped cream.',
        tag: 'Cokelat',
        emoji: '🍫',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'MNM-08',
        name: 'Lemon Tea Mint Dingin',
        category: 'Minuman',
        price: 18000,
        description: 'Perpaduan teh hitam pilihan, perasan lemon segar, dan daun mint.',
        tag: 'Segar',
        emoji: '🍋',
        accentColor: '#fef9c3',
        available: true,
    },
    // === SNACK (8) ===
    {
        id: 'SNK-01',
        name: 'Kentang Goreng Truffle',
        category: 'Snack',
        price: 22000,
        description: 'French fries renyah berbumbu truffle parmesan dengan saus sambal & mayo.',
        tag: 'Crispy',
        emoji: '🍟',
        accentColor: '#fef9c3',
        available: true,
    },
    {
        id: 'SNK-02',
        name: 'Pisang Bakar Coklat Keju',
        category: 'Snack',
        price: 20000,
        description: 'Pisang kepok bakar mentega dengan topping coklat lumer dan keju parut.',
        tag: 'Manis',
        emoji: '🍌',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'SNK-03',
        name: 'Tahu Walik Crispy',
        category: 'Snack',
        price: 18000,
        description: 'Tahu goreng isi adonan ayam gurih disajikan dengan sambal kecap pedas.',
        tag: 'Gurih',
        emoji: '🥟',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'SNK-04',
        name: 'Churros Kayu Manis',
        category: 'Snack',
        price: 24000,
        description: 'Churros renyah bertabur gula kayu manis dengan saus celup dark chocolate.',
        tag: 'Dessert',
        emoji: '🥨',
        accentColor: '#fae8ff',
        available: true,
    },
    {
        id: 'SNK-05',
        name: 'Roti Bakar Kaya & Keju',
        category: 'Snack',
        price: 21000,
        description: 'Roti panggang tebal isi selai srikaya pandan dan keju cheddar melimpah.',
        tag: 'Klasik',
        emoji: '🍞',
        accentColor: '#dcfce7',
        available: true,
    },
    {
        id: 'SNK-06',
        name: 'Onion Rings Renyah',
        category: 'Snack',
        price: 20000,
        description: 'Cincin bawang bombay balut tepung krispi keemasan dengan saus tartar.',
        tag: 'Crunchy',
        emoji: '🧅',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'SNK-07',
        name: 'Dimsum Ayam Udang (4 pcs)',
        category: 'Snack',
        price: 25000,
        description: 'Dimsum kukus hangat isi daging ayam dan udang dengan chili oil spesial.',
        tag: 'Gurih',
        emoji: '🥠',
        accentColor: '#fee2e2',
        available: true,
    },
    {
        id: 'SNK-08',
        name: 'Croffle Caramel Almond',
        category: 'Snack',
        price: 26000,
        description: 'Croissant waffle renyah berlapis saus karamel dan taburan almond panggang.',
        tag: 'Pastry',
        emoji: '🧇',
        accentColor: '#fef3c7',
        available: true,
    },
];
/**
 * Daftar kode promo yang valid di Cafe Pingopi.
 */
const PROMO_CODES = {
    PINGOPI10: { type: 'percent', value: 10, label: 'Diskon 10%' },
    HEMAT5K: { type: 'flat', value: 5000, label: 'Potongan Rp 5.000' },
};
/**
 * Contoh pesanan meja aktif di bar bawah (inspirasi UI POS).
 */
const INITIAL_ACTIVE_TABLES = [
    { tableCode: 'M1', customerName: 'Raka Pratama', itemCount: 4, status: 'Siap', serviceType: 'Dine In' },
    { tableCode: 'M2', customerName: 'Siti Aisyah', itemCount: 3, status: 'Proses', serviceType: 'Dine In' },
    { tableCode: 'M3', customerName: 'Budi Santoso', itemCount: 2, status: 'Proses', serviceType: 'Take Away' },
];

// === posLogic.js ===
const TAX_RATE = 0.1; // Pajak Restoran (PB1) 10%
/**
 * Memformat angka menjadi format mata uang Rupiah (contoh: Rp 25.000).
 */
function formatRupiah(amount) {
    const rounded = Math.round(amount);
    const formatted = Math.abs(rounded)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return rounded < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
}
/**
 * Menyaring daftar menu berdasarkan kategori dan kata kunci pencarian.
 */
function filterMenuItems(items, category, keyword) {
    const normalizedQuery = keyword.trim().toLowerCase();
    return items.filter((item) => {
        const matchCategory = category === 'Semua' || item.category === category;
        const matchKeyword = normalizedQuery === '' ||
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            item.tag.toLowerCase().includes(normalizedQuery);
        return matchCategory && matchKeyword;
    });
}
/**
 * Menambahkan menu ke keranjang. Jika item sudah ada, jumlahnya ditambah 1.
 */
function addItemToCart(cart, menu) {
    if (!menu.available) {
        return cart;
    }
    const existingIndex = cart.findIndex((entry) => entry.menu.id === menu.id);
    if (existingIndex !== -1) {
        return cart.map((entry, idx) => idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry);
    }
    return [...cart, { menu, quantity: 1 }];
}
/**
 * Mengubah jumlah item di keranjang berdasarkan delta (+1 atau -1).
 * Jika jumlah menjadi <= 0, item dihapus dari keranjang.
 */
function updateCartItemQuantity(cart, menuId, delta) {
    const updated = [];
    for (const item of cart) {
        if (item.menu.id === menuId) {
            const nextQty = item.quantity + delta;
            if (nextQty > 0) {
                updated.push({ ...item, quantity: nextQty });
            }
        }
        else {
            updated.push(item);
        }
    }
    return updated;
}
/**
 * Menghitung ringkasan pesanan: subtotal, diskon promo, pajak 10%, dan total akhir.
 */
function calculateOrderSummary(cart, promoCode) {
    let subtotal = 0;
    let totalItems = 0;
    for (const item of cart) {
        subtotal += item.menu.price * item.quantity;
        totalItems += item.quantity;
    }
    let discount = 0;
    let promoApplied = null;
    const cleanCode = promoCode ? promoCode.trim().toUpperCase() : '';
    if (cleanCode && PROMO_CODES[cleanCode] && subtotal > 0) {
        const promo = PROMO_CODES[cleanCode];
        promoApplied = `${cleanCode} (${promo.label})`;
        if (promo.type === 'percent') {
            discount = Math.round((subtotal * promo.value) / 100);
        }
        else {
            discount = Math.min(promo.value, subtotal);
        }
    }
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = Math.round(taxableAmount * TAX_RATE);
    const total = taxableAmount + tax;
    return {
        subtotal,
        discount,
        promoApplied,
        tax,
        total,
        totalItems,
    };
}
/**
 * Membuat nomor struk unik berbasis tanggal dan nomor acak.
 */
function generateReceiptNumber(now = new Date()) {
    const pad = (n) => n.toString().padStart(2, '0');
    const datePart = `${now.getFullYear().toString().slice(-2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    const timePart = `${pad(now.getHours())}${pad(now.getMinutes())}`;
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    return `PNG-${datePart}-${timePart}-${randomSuffix}`;
}
/**
 * Memvalidasi input pembayaran dan menghasilkan struk transaksi jika valid.
 */
function validateAndProcessPayment(cart, tableNumber, customerName, cashierName, serviceType, payment) {
    if (cart.length === 0) {
        return {
            success: false,
            message: 'Keranjang pesanan masih kosong. Silakan pilih menu terlebih dahulu.',
            change: 0,
        };
    }
    const summary = calculateOrderSummary(cart, payment.promoCode);
    let change = 0;
    let cashReceived = undefined;
    let cardLast4 = undefined;
    if (payment.method === 'Tunai') {
        const paid = payment.cashReceived ?? 0;
        if (Number.isNaN(paid) || paid <= 0) {
            return {
                success: false,
                message: 'Masukkan nominal uang tunai yang valid.',
                change: 0,
            };
        }
        if (paid < summary.total) {
            const kurang = formatRupiah(summary.total - paid);
            return {
                success: false,
                message: `Uang tunai kurang ${kurang} dari total pembayaran.`,
                change: 0,
            };
        }
        cashReceived = paid;
        change = paid - summary.total;
    }
    else if (payment.method === 'Kartu') {
        const digits = (payment.cardLast4 ?? '').trim();
        if (!/^\d{4}$/.test(digits)) {
            return {
                success: false,
                message: 'Masukkan 4 digit terakhir kartu debit/kredit.',
                change: 0,
            };
        }
        cardLast4 = digits;
    }
    const now = new Date();
    const receipt = {
        receiptNumber: generateReceiptNumber(now),
        timestamp: now.toLocaleString('id-ID', {
            dateStyle: 'medium',
            timeStyle: 'short',
        }),
        tableNumber: serviceType === 'Dine In' ? tableNumber || 'Meja 1' : '-',
        customerName: customerName.trim() || 'Tamu Pingopi',
        cashierName: cashierName.trim() || 'Barista Pingopi',
        serviceType,
        items: cart.map((item) => ({ ...item })),
        summary,
        paymentMethod: payment.method,
        cashReceived,
        change,
        cardLast4,
    };
    return {
        success: true,
        message: 'Pembayaran berhasil diproses!',
        change,
        receipt,
    };
}
/**
 * Menghasilkan representasi teks struk pembayaran (untuk cetak/terminal).
 */
function formatReceiptText(receipt) {
    const lines = [
        '========================================',
        '             CAFE PINGOPI               ',
        '   Jl. Kopi Nusantara No. 24, Malang    ',
        '========================================',
        `No. Struk : ${receipt.receiptNumber}`,
        `Waktu     : ${receipt.timestamp}`,
        `Kasir     : ${receipt.cashierName}`,
        `Pelanggan : ${receipt.customerName}`,
        `Layanan   : ${receipt.serviceType}${receipt.serviceType === 'Dine In' ? ` (${receipt.tableNumber})` : ''}`,
        '----------------------------------------',
    ];
    for (const item of receipt.items) {
        const lineTotal = formatRupiah(item.menu.price * item.quantity);
        lines.push(`${item.menu.name}`);
        lines.push(`  ${item.quantity} x ${formatRupiah(item.menu.price)} = ${lineTotal}`);
    }
    lines.push('----------------------------------------');
    lines.push(`Subtotal   : ${formatRupiah(receipt.summary.subtotal)}`);
    if (receipt.summary.discount > 0) {
        lines.push(`Diskon     : -${formatRupiah(receipt.summary.discount)}`);
    }
    lines.push(`Pajak 10%  : ${formatRupiah(receipt.summary.tax)}`);
    lines.push(`TOTAL      : ${formatRupiah(receipt.summary.total)}`);
    lines.push('----------------------------------------');
    lines.push(`Metode     : ${receipt.paymentMethod}`);
    if (receipt.paymentMethod === 'Tunai' && receipt.cashReceived !== undefined) {
        lines.push(`Tunai      : ${formatRupiah(receipt.cashReceived)}`);
        lines.push(`Kembalian  : ${formatRupiah(receipt.change)}`);
    }
    else if (receipt.paymentMethod === 'Kartu' && receipt.cardLast4) {
        lines.push(`Kartu      : **** **** **** ${receipt.cardLast4}`);
    }
    else if (receipt.paymentMethod === 'QRIS') {
        lines.push(`Status     : LUNAS via QRIS`);
    }
    lines.push('========================================');
    lines.push('  Terima kasih telah berkunjung ke      ');
    lines.push('            CAFE PINGOPI!               ');
    lines.push('========================================');
    return lines.join('\n');
}

// === app.js ===
const state = {
    activeCategory: 'Semua',
    searchKeyword: '',
    serviceType: 'Dine In',
    tableNumber: 'Meja 4',
    customerName: 'Tamu Pingopi',
    cashierName: 'Rina (Kasir)',
    cart: [],
    paymentMethod: 'QRIS',
    promoCode: '',
    cashReceived: '',
    cardLast4: '',
    activeTables: [...INITIAL_ACTIVE_TABLES],
    receiptHistory: [],
    currentReceipt: null,
    activeNav: 'menu',
    errorMessage: null,
};
const CATEGORIES = [
    { key: 'Semua', label: 'Semua Menu', icon: '⊞' },
    { key: 'Paketan', label: 'Paketan', icon: '🎁' },
    { key: 'Makanan', label: 'Makanan', icon: '🍽️' },
    { key: 'Minuman', label: 'Minuman', icon: '☕' },
    { key: 'Snack', label: 'Snack', icon: '🍟' },
];
function getCategoryCount(category) {
    if (category === 'Semua')
        return MENU_ITEMS.length;
    return MENU_ITEMS.filter((item) => item.category === category).length;
}
function getCartQuantity(menuId) {
    const found = state.cart.find((c) => c.menu.id === menuId);
    return found ? found.quantity : 0;
}
function renderCategories() {
    const container = document.getElementById('categoryList');
    if (!container)
        return;
    container.innerHTML = CATEGORIES.map((cat) => {
        const isActive = state.activeCategory === cat.key;
        const count = getCategoryCount(cat.key);
        return `
      <button
        type="button"
        class="category-card ${isActive ? 'active' : ''}"
        data-category="${cat.key}"
      >
        <span class="category-icon">${cat.icon}</span>
        <div class="category-meta">
          <span class="category-name">${cat.label}</span>
          <span class="category-count">${count} Item</span>
        </div>
      </button>
    `;
    }).join('');
    container.querySelectorAll('.category-card').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.activeCategory = btn.dataset.category || 'Semua';
            renderCategories();
            renderMenuGrid();
        });
    });
}
function renderMenuGrid() {
    const grid = document.getElementById('menuGrid');
    if (!grid)
        return;
    const filtered = filterMenuItems(MENU_ITEMS, state.activeCategory, state.searchKeyword);
    if (filtered.length === 0) {
        grid.innerHTML = `
      <div class="empty-menu-state">
        <div class="empty-emoji">🔍</div>
        <h3>Menu tidak ditemukan</h3>
        <p>Coba kata kunci lain atau pilih kategori "Semua Menu".</p>
      </div>
    `;
        return;
    }
    grid.innerHTML = filtered
        .map((item) => {
        const qty = getCartQuantity(item.id);
        const isSelected = qty > 0;
        return `
        <article class="menu-card ${isSelected ? 'in-cart' : ''}">
          <div class="menu-thumb" style="background: ${item.accentColor};">
            ${item.discountBadge
            ? `<span class="discount-badge">${item.discountBadge}</span>`
            : ''}
            <span class="menu-emoji" aria-hidden="true">${item.emoji}</span>
            <span class="menu-cat-pill">${item.category}</span>
          </div>
          <div class="menu-body">
            <h3 class="menu-title">${item.name}</h3>
            <p class="menu-desc">${item.description}</p>
            <div class="menu-price-row">
              <div class="price-group">
                <span class="menu-price">${formatRupiah(item.price)}</span>
                ${item.originalPrice
            ? `<span class="menu-old-price">${formatRupiah(item.originalPrice)}</span>`
            : ''}
              </div>
              <span class="menu-tag">${item.tag}</span>
            </div>
            ${qty === 0
            ? `<button type="button" class="btn-add-dish" data-add-id="${item.id}">+ Tambah Pesanan</button>`
            : `<div class="qty-stepper">
                    <button type="button" class="qty-btn" data-dec-id="${item.id}" aria-label="Kurangi">−</button>
                    <span class="qty-value">${qty}</span>
                    <button type="button" class="qty-btn" data-inc-id="${item.id}" aria-label="Tambah">+</button>
                  </div>`}
          </div>
        </article>
      `;
    })
        .join('');
    grid.querySelectorAll('[data-add-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.addId;
            const menu = MENU_ITEMS.find((m) => m.id === id);
            if (menu) {
                state.cart = addItemToCart(state.cart, menu);
                state.errorMessage = null;
                renderAllOrderViews();
            }
        });
    });
    grid.querySelectorAll('[data-inc-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.incId;
            state.cart = updateCartItemQuantity(state.cart, id, 1);
            state.errorMessage = null;
            renderAllOrderViews();
        });
    });
    grid.querySelectorAll('[data-dec-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.decId;
            state.cart = updateCartItemQuantity(state.cart, id, -1);
            state.errorMessage = null;
            renderAllOrderViews();
        });
    });
}
function renderActiveTables() {
    const container = document.getElementById('activeTablesBar');
    if (!container)
        return;
    container.innerHTML = state.activeTables
        .slice(0, 4)
        .map((t) => `
      <div class="table-pill">
        <span class="table-badge ${t.status === 'Siap' ? 'ready' : 'process'}">${t.tableCode}</span>
        <div class="table-info">
          <div class="table-customer">${t.customerName}</div>
          <div class="table-sub">${t.itemCount} Item • ${t.serviceType}</div>
        </div>
        <span class="status-tag ${t.status === 'Siap' ? 'ready' : 'process'}">${t.status}</span>
      </div>
    `)
        .join('');
}
function renderCartAndSummary() {
    const cartContainer = document.getElementById('cartItems');
    const summaryContainer = document.getElementById('orderSummaryBox');
    const paymentExtra = document.getElementById('paymentExtraBox');
    const errorBox = document.getElementById('paymentError');
    if (!cartContainer || !summaryContainer || !paymentExtra || !errorBox)
        return;
    if (state.errorMessage) {
        errorBox.textContent = state.errorMessage;
        errorBox.classList.remove('hidden');
    }
    else {
        errorBox.classList.add('hidden');
    }
    if (state.cart.length === 0) {
        cartContainer.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <p>Belum ada pesanan</p>
        <span>Pilih menu Paketan, Makanan, Minuman, atau Snack di sebelah kiri.</span>
      </div>
    `;
    }
    else {
        cartContainer.innerHTML = state.cart
            .map((item) => `
        <div class="cart-item">
          <div class="cart-thumb" style="background: ${item.menu.accentColor};">${item.menu.emoji}</div>
          <div class="cart-info">
            <div class="cart-name">${item.menu.name}</div>
            <div class="cart-unit">${formatRupiah(item.menu.price)} × ${item.quantity}</div>
          </div>
          <div class="cart-right">
            <div class="cart-subtotal">${formatRupiah(item.menu.price * item.quantity)}</div>
            <div class="cart-mini-ctrl">
              <button type="button" data-cart-dec="${item.menu.id}">−</button>
              <button type="button" data-cart-inc="${item.menu.id}">+</button>
            </div>
          </div>
        </div>
      `)
            .join('');
        cartContainer.querySelectorAll('[data-cart-inc]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.cart = updateCartItemQuantity(state.cart, btn.dataset.cartInc, 1);
                renderAllOrderViews();
            });
        });
        cartContainer.querySelectorAll('[data-cart-dec]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.cart = updateCartItemQuantity(state.cart, btn.dataset.cartDec, -1);
                renderAllOrderViews();
            });
        });
    }
    const summary = calculateOrderSummary(state.cart, state.promoCode);
    summaryContainer.innerHTML = `
    <div class="summary-row">
      <span>Subtotal (${summary.totalItems} item)</span>
      <span>${formatRupiah(summary.subtotal)}</span>
    </div>
    ${summary.discount > 0
        ? `<div class="summary-row discount-row">
            <span>Promo (${summary.promoApplied})</span>
            <span>−${formatRupiah(summary.discount)}</span>
          </div>`
        : ''}
    <div class="summary-row">
      <span>Pajak Restoran (10%)</span>
      <span>${formatRupiah(summary.tax)}</span>
    </div>
    <div class="summary-divider"></div>
    <div class="summary-row total-row">
      <span>Total Bayar</span>
      <span>${formatRupiah(summary.total)}</span>
    </div>
  `;
    // Render dynamic payment input based on selected payment method
    if (state.paymentMethod === 'Tunai') {
        const cashNum = Number(state.cashReceived) || 0;
        const previewChange = cashNum >= summary.total && summary.total > 0 ? cashNum - summary.total : 0;
        paymentExtra.innerHTML = `
      <div class="payment-detail-card">
        <label for="cashInput">Nominal Uang Tunai (Rp)</label>
        <input
          id="cashInput"
          type="number"
          min="0"
          step="1000"
          placeholder="Contoh: 100000"
          value="${state.cashReceived}"
        />
        <div class="quick-cash-row">
          <button type="button" class="quick-cash-btn" data-cash="${summary.total}">Uang Pas</button>
          <button type="button" class="quick-cash-btn" data-cash="50000">50K</button>
          <button type="button" class="quick-cash-btn" data-cash="100000">100K</button>
        </div>
        ${cashNum > 0 && summary.total > 0
            ? `<div class="change-preview ${cashNum < summary.total ? 'insufficient' : ''}">
                ${cashNum >= summary.total
                ? `Estimasi Kembalian: <strong>${formatRupiah(previewChange)}</strong>`
                : `Kurang: <strong>${formatRupiah(summary.total - cashNum)}</strong>`}
              </div>`
            : ''}
      </div>
    `;
        const cashInput = document.getElementById('cashInput');
        cashInput?.addEventListener('input', () => {
            state.cashReceived = cashInput.value;
            state.errorMessage = null;
            const previewEl = paymentExtra.querySelector('.change-preview');
            const val = Number(cashInput.value) || 0;
            if (previewEl && summary.total > 0) {
                if (val >= summary.total) {
                    previewEl.className = 'change-preview';
                    previewEl.innerHTML = `Estimasi Kembalian: <strong>${formatRupiah(val - summary.total)}</strong>`;
                }
                else {
                    previewEl.className = 'change-preview insufficient';
                    previewEl.innerHTML = `Kurang: <strong>${formatRupiah(summary.total - val)}</strong>`;
                }
            }
            else if (!previewEl && val > 0) {
                renderCartAndSummary();
            }
        });
        paymentExtra.querySelectorAll('.quick-cash-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.cashReceived = btn.dataset.cash || '';
                state.errorMessage = null;
                renderCartAndSummary();
            });
        });
    }
    else if (state.paymentMethod === 'Kartu') {
        paymentExtra.innerHTML = `
      <div class="payment-detail-card">
        <label for="cardLast4Input">4 Digit Terakhir Kartu Debit / Kredit</label>
        <input
          id="cardLast4Input"
          type="text"
          maxlength="4"
          inputmode="numeric"
          placeholder="Contoh: 4821"
          value="${state.cardLast4}"
        />
      </div>
    `;
        const cardInput = document.getElementById('cardLast4Input');
        cardInput?.addEventListener('input', () => {
            state.cardLast4 = cardInput.value.replace(/\D/g, '').slice(0, 4);
            cardInput.value = state.cardLast4;
            state.errorMessage = null;
        });
    }
    else {
        paymentExtra.innerHTML = `
      <div class="payment-detail-card qris-hint">
        <span>📱</span>
        <div>
          <strong>QRIS Cafe Pingopi</strong>
          <p>Kode QR & struk digital akan tampil setelah tombol Buat Pesanan diklik.</p>
        </div>
      </div>
    `;
    }
}
function renderReceiptModal(receipt) {
    const modal = document.getElementById('receiptModal');
    const body = document.getElementById('receiptBody');
    if (!modal || !body)
        return;
    const itemsHtml = receipt.items
        .map((item) => `
      <div class="rcp-item">
        <div class="rcp-item-name">${item.menu.name}</div>
        <div class="rcp-item-line">
          <span>${item.quantity} × ${formatRupiah(item.menu.price)}</span>
          <span>${formatRupiah(item.menu.price * item.quantity)}</span>
        </div>
      </div>
    `)
        .join('');
    let paymentInfoHtml = `
    <div class="rcp-row"><span>Metode Bayar</span><strong>${receipt.paymentMethod}</strong></div>
  `;
    if (receipt.paymentMethod === 'Tunai' && receipt.cashReceived !== undefined) {
        paymentInfoHtml += `
      <div class="rcp-row"><span>Tunai Diterima</span><span>${formatRupiah(receipt.cashReceived)}</span></div>
      <div class="rcp-row"><span>Kembalian</span><strong>${formatRupiah(receipt.change)}</strong></div>
    `;
    }
    else if (receipt.paymentMethod === 'Kartu' && receipt.cardLast4) {
        paymentInfoHtml += `
      <div class="rcp-row"><span>No. Kartu</span><span>•••• •••• •••• ${receipt.cardLast4}</span></div>
    `;
    }
    else if (receipt.paymentMethod === 'QRIS') {
        paymentInfoHtml += `
      <div class="qris-box">
        <div class="qris-pattern" aria-label="QRIS Simulasi">
          <div class="qr-sq"></div><div class="qr-sq"></div><div class="qr-sq"></div>
          <div class="qr-mid">QRIS</div>
        </div>
        <small>Pembayaran QRIS Terverifikasi • LUNAS</small>
      </div>
    `;
    }
    body.innerHTML = `
    <div class="receipt-paper" id="printableReceipt">
      <div class="rcp-header">
        <div class="rcp-logo">☕</div>
        <h3>CAFE PINGOPI</h3>
        <p>Jl. Kopi Nusantara No. 24, Malang</p>
        <p>Telp: (0341) 555-0192</p>
      </div>
      <div class="rcp-dashed"></div>
      <div class="rcp-meta">
        <div class="rcp-row"><span>No. Struk</span><span>${receipt.receiptNumber}</span></div>
        <div class="rcp-row"><span>Waktu</span><span>${receipt.timestamp}</span></div>
        <div class="rcp-row"><span>Kasir</span><span>${receipt.cashierName}</span></div>
        <div class="rcp-row"><span>Pelanggan</span><span>${receipt.customerName}</span></div>
        <div class="rcp-row"><span>Layanan</span><span>${receipt.serviceType}${receipt.serviceType === 'Dine In' ? ` (${receipt.tableNumber})` : ''}</span></div>
      </div>
      <div class="rcp-dashed"></div>
      <div class="rcp-items">${itemsHtml}</div>
      <div class="rcp-dashed"></div>
      <div class="rcp-totals">
        <div class="rcp-row"><span>Subtotal</span><span>${formatRupiah(receipt.summary.subtotal)}</span></div>
        ${receipt.summary.discount > 0
        ? `<div class="rcp-row"><span>Diskon</span><span>−${formatRupiah(receipt.summary.discount)}</span></div>`
        : ''}
        <div class="rcp-row"><span>Pajak (10%)</span><span>${formatRupiah(receipt.summary.tax)}</span></div>
        <div class="rcp-row rcp-grand"><span>TOTAL</span><span>${formatRupiah(receipt.summary.total)}</span></div>
      </div>
      <div class="rcp-dashed"></div>
      <div class="rcp-payment">${paymentInfoHtml}</div>
      <div class="rcp-dashed"></div>
      <div class="rcp-footer">
        <p>Terima kasih sudah mampir ke Cafe Pingopi!</p>
        <small>Simpan struk ini sebagai bukti pembayaran yang sah.</small>
      </div>
    </div>
  `;
    modal.classList.remove('hidden');
}
function renderHistoryView() {
    const historyList = document.getElementById('historyList');
    if (!historyList)
        return;
    if (state.receiptHistory.length === 0) {
        historyList.innerHTML = `
      <div class="empty-menu-state">
        <div class="empty-emoji">🧾</div>
        <h3>Belum ada riwayat transaksi</h3>
        <p>Transaksi yang sudah dibayar akan muncul di sini dan struknya dapat dilihat kembali.</p>
      </div>
    `;
        return;
    }
    historyList.innerHTML = state.receiptHistory
        .map((r, idx) => `
      <div class="history-card">
        <div>
          <div class="history-id">${r.receiptNumber}</div>
          <div class="history-meta">${r.customerName} • ${r.serviceType} • ${r.timestamp}</div>
          <div class="history-items-count">${r.summary.totalItems} item • ${r.paymentMethod}</div>
        </div>
        <div class="history-actions">
          <strong>${formatRupiah(r.summary.total)}</strong>
          <button type="button" class="btn-view-receipt" data-history-idx="${idx}">Lihat Struk</button>
        </div>
      </div>
    `)
        .join('');
    historyList.querySelectorAll('[data-history-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.historyIdx);
            const r = state.receiptHistory[idx];
            if (r) {
                state.currentReceipt = r;
                renderReceiptModal(r);
            }
        });
    });
}
function renderAllOrderViews() {
    renderMenuGrid();
    renderCartAndSummary();
}
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    searchInput?.addEventListener('input', () => {
        state.searchKeyword = searchInput.value;
        renderMenuGrid();
    });
    // Service Type Toggle
    document.querySelectorAll('[data-service]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.serviceType = btn.dataset.service;
            document.querySelectorAll('[data-service]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const tableSelect = document.getElementById('tableSelect');
            if (tableSelect) {
                tableSelect.disabled = state.serviceType !== 'Dine In';
            }
        });
    });
    // Table & Customer
    const tableSelect = document.getElementById('tableSelect');
    tableSelect?.addEventListener('change', () => {
        state.tableNumber = tableSelect.value;
    });
    const customerInput = document.getElementById('customerNameInput');
    customerInput?.addEventListener('input', () => {
        state.customerName = customerInput.value;
    });
    // Promo Code
    const applyPromoBtn = document.getElementById('applyPromoBtn');
    const promoInput = document.getElementById('promoInput');
    applyPromoBtn?.addEventListener('click', () => {
        state.promoCode = promoInput?.value.trim().toUpperCase() || '';
        renderCartAndSummary();
    });
    // Payment Method Selector
    document.querySelectorAll('[data-payment]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.paymentMethod = btn.dataset.payment;
            state.errorMessage = null;
            document.querySelectorAll('[data-payment]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderCartAndSummary();
        });
    });
    // Place Order / Process Payment
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    placeOrderBtn?.addEventListener('click', () => {
        const result = validateAndProcessPayment(state.cart, state.tableNumber, state.customerName, state.cashierName, state.serviceType, {
            method: state.paymentMethod,
            cashReceived: state.cashReceived ? Number(state.cashReceived) : undefined,
            cardLast4: state.cardLast4,
            promoCode: state.promoCode,
        });
        if (!result.success || !result.receipt) {
            state.errorMessage = result.message;
            renderCartAndSummary();
            return;
        }
        state.errorMessage = null;
        state.currentReceipt = result.receipt;
        state.receiptHistory.unshift(result.receipt);
        // Tambahkan ke bar meja aktif
        const tableCode = state.serviceType === 'Dine In'
            ? state.tableNumber.replace('Meja ', 'M')
            : state.serviceType === 'Take Away'
                ? 'TA'
                : 'DL';
        state.activeTables.unshift({
            tableCode,
            customerName: result.receipt.customerName,
            itemCount: result.receipt.summary.totalItems,
            status: 'Proses',
            serviceType: state.serviceType,
        });
        renderActiveTables();
        renderHistoryView();
        renderReceiptModal(result.receipt);
    });
    // Modal Actions
    const closeModalBtn = document.getElementById('closeReceiptBtn');
    const newOrderBtn = document.getElementById('newOrderBtn');
    const printBtn = document.getElementById('printReceiptBtn');
    const copyBtn = document.getElementById('copyReceiptBtn');
    const closeAndResetOrder = () => {
        document.getElementById('receiptModal')?.classList.add('hidden');
        state.cart = [];
        state.cashReceived = '';
        state.cardLast4 = '';
        state.promoCode = '';
        if (promoInput)
            promoInput.value = '';
        renderAllOrderViews();
    };
    closeModalBtn?.addEventListener('click', () => {
        document.getElementById('receiptModal')?.classList.add('hidden');
    });
    newOrderBtn?.addEventListener('click', closeAndResetOrder);
    printBtn?.addEventListener('click', () => {
        window.print();
    });
    copyBtn?.addEventListener('click', async () => {
        if (!state.currentReceipt)
            return;
        const text = formatReceiptText(state.currentReceipt);
        try {
            await navigator.clipboard.writeText(text);
            copyBtn.textContent = 'Tersalin!';
            setTimeout(() => {
                copyBtn.textContent = 'Salin Teks';
            }, 1800);
        }
        catch {
            alert(text);
        }
    });
    // Sidebar Navigation
    document.querySelectorAll('[data-nav]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.nav;
            state.activeNav = target;
            document.querySelectorAll('[data-nav]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const menuView = document.getElementById('menuView');
            const historyView = document.getElementById('historyView');
            if (target === 'menu') {
                menuView?.classList.remove('hidden');
                historyView?.classList.add('hidden');
            }
            else {
                menuView?.classList.add('hidden');
                historyView?.classList.remove('hidden');
                renderHistoryView();
            }
        });
    });
}
function init() {
    renderCategories();
    renderMenuGrid();
    renderActiveTables();
    renderCartAndSummary();
    renderHistoryView();
    setupEventListeners();
}
document.addEventListener('DOMContentLoaded', init);
})();
