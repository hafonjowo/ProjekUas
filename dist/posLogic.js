import { PROMO_CODES } from './menuData.js';
export const TAX_RATE = 0.1; // Pajak Restoran (PB1) 10%
/**
 * Memformat angka menjadi format mata uang Rupiah (contoh: Rp 25.000).
 */
export function formatRupiah(amount) {
    const rounded = Math.round(amount);
    const formatted = Math.abs(rounded)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return rounded < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
}
/**
 * Menyaring daftar menu berdasarkan kategori dan kata kunci pencarian.
 */
export function filterMenuItems(items, category, keyword) {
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
export function addItemToCart(cart, menu) {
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
export function updateCartItemQuantity(cart, menuId, delta) {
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
export function calculateOrderSummary(cart, promoCode) {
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
export function generateReceiptNumber(now = new Date()) {
    const pad = (n) => n.toString().padStart(2, '0');
    const datePart = `${now.getFullYear().toString().slice(-2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    const timePart = `${pad(now.getHours())}${pad(now.getMinutes())}`;
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    return `PNG-${datePart}-${timePart}-${randomSuffix}`;
}
/**
 * Memvalidasi input pembayaran dan menghasilkan struk transaksi jika valid.
 */
export function validateAndProcessPayment(cart, tableNumber, customerName, cashierName, serviceType, payment) {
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
export function formatReceiptText(receipt) {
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
