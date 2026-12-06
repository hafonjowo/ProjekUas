import { MENU_ITEMS } from './menuData.js';
import {
  addItemToCart,
  calculateOrderSummary,
  filterMenuItems,
  formatReceiptText,
  formatRupiah,
  updateCartItemQuantity,
  validateAndProcessPayment,
} from './posLogic.js';
import { CartItem } from './types.js';

let passed = 0;
let failed = 0;

function assert(condition: boolean, testName: string, detail?: string): void {
  if (condition) {
    passed++;
    console.log(`✅ [PASS] ${testName}`);
  } else {
    failed++;
    console.error(`❌ [FAIL] ${testName}${detail ? ` -> ${detail}` : ''}`);
  }
}

console.log('=== PENGUJIAN LOGIKA POS CAFE PINGOPI (TypeScript) ===\n');

// Test 1: Filter menu berdasarkan kategori & kata kunci
const paketanList = filterMenuItems(MENU_ITEMS, 'Paketan', '');
assert(
  paketanList.length === 8 && paketanList.every((m) => m.category === 'Paketan'),
  'Test 1a: Filter kategori Paketan mengembalikan 8 item'
);

const snackList = filterMenuItems(MENU_ITEMS, 'Snack', '');
assert(
  snackList.length === 8 && snackList.every((m) => m.category === 'Snack'),
  'Test 1b: Filter kategori Snack mengembalikan 8 item'
);

const searchKopi = filterMenuItems(MENU_ITEMS, 'Semua', 'kopi');
assert(
  searchKopi.length >= 2,
  'Test 1b: Pencarian kata kunci "kopi" menemukan menu terkait'
);

const notFound = filterMenuItems(MENU_ITEMS, 'Minuman', 'pizza');
assert(
  notFound.length === 0,
  'Test 1c: Kondisi data tidak ditemukan mengembalikan array kosong'
);

// Test 2: Tambah item & duplikasi item ke keranjang
let cart: CartItem[] = [];
const kopiSusu = MENU_ITEMS.find((m) => m.id === 'MNM-01')!;
const kentang = MENU_ITEMS.find((m) => m.id === 'SNK-01')!;

cart = addItemToCart(cart, kopiSusu);
cart = addItemToCart(cart, kopiSusu); // Tambah item yang sama (duplikat)
cart = addItemToCart(cart, kentang);

assert(
  cart.length === 2 && cart[0].quantity === 2 && cart[1].quantity === 1,
  'Test 2: Penambahan item duplikat menggabungkan quantity menjadi 2'
);

// Test 3: Kurangi quantity hingga 0 (item terhapus)
cart = updateCartItemQuantity(cart, 'SNK-01', -1);
assert(
  cart.length === 1 && cart[0].menu.id === 'MNM-01',
  'Test 3: Mengurangi quantity item dari 1 ke 0 menghapus item dari keranjang'
);

// Test 4: Perhitungan subtotal, diskon promo PINGOPI10, pajak 10%, dan total
// 2 x Es Kopi Susu (22.000) = 44.000
// Diskon 10% = 4.400 -> setelah diskon = 39.600
// Pajak 10% = 3.960 -> Total = 43.560
const summary = calculateOrderSummary(cart, 'PINGOPI10');
assert(
  summary.subtotal === 44000 &&
    summary.discount === 4400 &&
    summary.tax === 3960 &&
    summary.total === 43560,
  'Test 4: Perhitungan subtotal, diskon 10%, pajak 10%, dan total akurat',
  `Got subtotal=${summary.subtotal}, discount=${summary.discount}, tax=${summary.tax}, total=${summary.total}`
);

// Test 5: Pembayaran Tunai valid
const validCash = validateAndProcessPayment(
  cart,
  'Meja 4',
  'Andi',
  'Rina',
  'Dine In',
  { method: 'Tunai', cashReceived: 50000, promoCode: 'PINGOPI10' }
);
assert(
  validCash.success === true && validCash.change === 6440 && !!validCash.receipt,
  'Test 5: Pembayaran Tunai Rp 50.000 untuk total Rp 43.560 menghasilkan kembalian Rp 6.440'
);

// Test 6: Kondisi tidak valid (uang kurang, kartu salah, keranjang kosong)
const underpaidCash = validateAndProcessPayment(
  cart,
  'Meja 4',
  'Andi',
  'Rina',
  'Dine In',
  { method: 'Tunai', cashReceived: 20000 }
);
assert(
  underpaidCash.success === false,
  'Test 6a: Pembayaran Tunai kurang dari total ditolak'
);

const invalidCard = validateAndProcessPayment(
  cart,
  'Meja 4',
  'Andi',
  'Rina',
  'Dine In',
  { method: 'Kartu', cardLast4: '12' }
);
assert(
  invalidCard.success === false,
  'Test 6b: Input 4 digit kartu tidak valid ditolak'
);

const emptyCartPay = validateAndProcessPayment(
  [],
  'Meja 1',
  'Budi',
  'Rina',
  'Take Away',
  { method: 'QRIS' }
);
assert(
  emptyCartPay.success === false,
  'Test 6c: Pembayaran dengan keranjang kosong ditolak'
);

console.log('\n--- Contoh Output Struk Pembayaran ---');
if (validCash.receipt) {
  console.log(formatReceiptText(validCash.receipt));
}

console.log(`\nRingkasan Pengujian: ${passed} Lulus, ${failed} Gagal`);
console.log(`Format Rupiah sample: ${formatRupiah(43560)}`);

if (failed > 0) {
  throw new Error(`${failed} test(s) failed.`);
}
