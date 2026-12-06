import { INITIAL_ACTIVE_TABLES, MENU_ITEMS } from './menuData.js';
import {
  addItemToCart,
  calculateOrderSummary,
  filterMenuItems,
  formatReceiptText,
  formatRupiah,
  updateCartItemQuantity,
  validateAndProcessPayment,
} from './posLogic.js';
import {
  ActiveTableOrder,
  CartItem,
  CategoryFilter,
  MenuCategory,
  PaymentMethod,
  Receipt,
  ServiceType,
} from './types.js';

interface AppState {
  activeCategory: CategoryFilter;
  searchKeyword: string;
  serviceType: ServiceType;
  tableNumber: string;
  customerName: string;
  cashierName: string;
  cart: CartItem[];
  paymentMethod: PaymentMethod;
  promoCode: string;
  cashReceived: string;
  cardLast4: string;
  activeTables: ActiveTableOrder[];
  receiptHistory: Receipt[];
  currentReceipt: Receipt | null;
  activeNav: 'menu' | 'history';
  errorMessage: string | null;
}

const state: AppState = {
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

const CATEGORIES: { key: CategoryFilter; label: string; icon: string }[] = [
  { key: 'Semua', label: 'Semua Menu', icon: '⊞' },
  { key: 'Paketan', label: 'Paketan', icon: '🎁' },
  { key: 'Makanan', label: 'Makanan', icon: '🍽️' },
  { key: 'Minuman', label: 'Minuman', icon: '☕' },
  { key: 'Snack', label: 'Snack', icon: '🍟' },
];

function getCategoryCount(category: CategoryFilter): number {
  if (category === 'Semua') return MENU_ITEMS.length;
  return MENU_ITEMS.filter((item) => item.category === (category as MenuCategory)).length;
}

function getCartQuantity(menuId: string): number {
  const found = state.cart.find((c) => c.menu.id === menuId);
  return found ? found.quantity : 0;
}

function renderCategories(): void {
  const container = document.getElementById('categoryList');
  if (!container) return;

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

  container.querySelectorAll<HTMLButtonElement>('.category-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = (btn.dataset.category as CategoryFilter) || 'Semua';
      renderCategories();
      renderMenuGrid();
    });
  });
}

function renderMenuGrid(): void {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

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
            ${
              item.discountBadge
                ? `<span class="discount-badge">${item.discountBadge}</span>`
                : ''
            }
            <span class="menu-emoji" aria-hidden="true">${item.emoji}</span>
            <span class="menu-cat-pill">${item.category}</span>
          </div>
          <div class="menu-body">
            <h3 class="menu-title">${item.name}</h3>
            <p class="menu-desc">${item.description}</p>
            <div class="menu-price-row">
              <div class="price-group">
                <span class="menu-price">${formatRupiah(item.price)}</span>
                ${
                  item.originalPrice
                    ? `<span class="menu-old-price">${formatRupiah(item.originalPrice)}</span>`
                    : ''
                }
              </div>
              <span class="menu-tag">${item.tag}</span>
            </div>
            ${
              qty === 0
                ? `<button type="button" class="btn-add-dish" data-add-id="${item.id}">+ Tambah Pesanan</button>`
                : `<div class="qty-stepper">
                    <button type="button" class="qty-btn" data-dec-id="${item.id}" aria-label="Kurangi">−</button>
                    <span class="qty-value">${qty}</span>
                    <button type="button" class="qty-btn" data-inc-id="${item.id}" aria-label="Tambah">+</button>
                  </div>`
            }
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll<HTMLButtonElement>('[data-add-id]').forEach((btn) => {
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

  grid.querySelectorAll<HTMLButtonElement>('[data-inc-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.incId!;
      state.cart = updateCartItemQuantity(state.cart, id, 1);
      state.errorMessage = null;
      renderAllOrderViews();
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-dec-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.decId!;
      state.cart = updateCartItemQuantity(state.cart, id, -1);
      state.errorMessage = null;
      renderAllOrderViews();
    });
  });
}

function renderActiveTables(): void {
  const container = document.getElementById('activeTablesBar');
  if (!container) return;

  container.innerHTML = state.activeTables
    .slice(0, 4)
    .map(
      (t) => `
      <div class="table-pill">
        <span class="table-badge ${t.status === 'Siap' ? 'ready' : 'process'}">${t.tableCode}</span>
        <div class="table-info">
          <div class="table-customer">${t.customerName}</div>
          <div class="table-sub">${t.itemCount} Item • ${t.serviceType}</div>
        </div>
        <span class="status-tag ${t.status === 'Siap' ? 'ready' : 'process'}">${t.status}</span>
      </div>
    `
    )
    .join('');
}

function renderCartAndSummary(): void {
  const cartContainer = document.getElementById('cartItems');
  const summaryContainer = document.getElementById('orderSummaryBox');
  const paymentExtra = document.getElementById('paymentExtraBox');
  const errorBox = document.getElementById('paymentError');

  if (!cartContainer || !summaryContainer || !paymentExtra || !errorBox) return;

  if (state.errorMessage) {
    errorBox.textContent = state.errorMessage;
    errorBox.classList.remove('hidden');
  } else {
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
  } else {
    cartContainer.innerHTML = state.cart
      .map(
        (item) => `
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
      `
      )
      .join('');

    cartContainer.querySelectorAll<HTMLButtonElement>('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart = updateCartItemQuantity(state.cart, btn.dataset.cartInc!, 1);
        renderAllOrderViews();
      });
    });

    cartContainer.querySelectorAll<HTMLButtonElement>('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart = updateCartItemQuantity(state.cart, btn.dataset.cartDec!, -1);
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
    ${
      summary.discount > 0
        ? `<div class="summary-row discount-row">
            <span>Promo (${summary.promoApplied})</span>
            <span>−${formatRupiah(summary.discount)}</span>
          </div>`
        : ''
    }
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
        ${
          cashNum > 0 && summary.total > 0
            ? `<div class="change-preview ${cashNum < summary.total ? 'insufficient' : ''}">
                ${
                  cashNum >= summary.total
                    ? `Estimasi Kembalian: <strong>${formatRupiah(previewChange)}</strong>`
                    : `Kurang: <strong>${formatRupiah(summary.total - cashNum)}</strong>`
                }
              </div>`
            : ''
        }
      </div>
    `;

    const cashInput = document.getElementById('cashInput') as HTMLInputElement | null;
    cashInput?.addEventListener('input', () => {
      state.cashReceived = cashInput.value;
      state.errorMessage = null;
      const previewEl = paymentExtra.querySelector('.change-preview');
      const val = Number(cashInput.value) || 0;
      if (previewEl && summary.total > 0) {
        if (val >= summary.total) {
          previewEl.className = 'change-preview';
          previewEl.innerHTML = `Estimasi Kembalian: <strong>${formatRupiah(val - summary.total)}</strong>`;
        } else {
          previewEl.className = 'change-preview insufficient';
          previewEl.innerHTML = `Kurang: <strong>${formatRupiah(summary.total - val)}</strong>`;
        }
      } else if (!previewEl && val > 0) {
        renderCartAndSummary();
      }
    });

    paymentExtra.querySelectorAll<HTMLButtonElement>('.quick-cash-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cashReceived = btn.dataset.cash || '';
        state.errorMessage = null;
        renderCartAndSummary();
      });
    });
  } else if (state.paymentMethod === 'Kartu') {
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
    const cardInput = document.getElementById('cardLast4Input') as HTMLInputElement | null;
    cardInput?.addEventListener('input', () => {
      state.cardLast4 = cardInput.value.replace(/\D/g, '').slice(0, 4);
      cardInput.value = state.cardLast4;
      state.errorMessage = null;
    });
  } else {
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

function renderReceiptModal(receipt: Receipt): void {
  const modal = document.getElementById('receiptModal');
  const body = document.getElementById('receiptBody');
  if (!modal || !body) return;

  const itemsHtml = receipt.items
    .map(
      (item) => `
      <div class="rcp-item">
        <div class="rcp-item-name">${item.menu.name}</div>
        <div class="rcp-item-line">
          <span>${item.quantity} × ${formatRupiah(item.menu.price)}</span>
          <span>${formatRupiah(item.menu.price * item.quantity)}</span>
        </div>
      </div>
    `
    )
    .join('');

  let paymentInfoHtml = `
    <div class="rcp-row"><span>Metode Bayar</span><strong>${receipt.paymentMethod}</strong></div>
  `;
  if (receipt.paymentMethod === 'Tunai' && receipt.cashReceived !== undefined) {
    paymentInfoHtml += `
      <div class="rcp-row"><span>Tunai Diterima</span><span>${formatRupiah(receipt.cashReceived)}</span></div>
      <div class="rcp-row"><span>Kembalian</span><strong>${formatRupiah(receipt.change)}</strong></div>
    `;
  } else if (receipt.paymentMethod === 'Kartu' && receipt.cardLast4) {
    paymentInfoHtml += `
      <div class="rcp-row"><span>No. Kartu</span><span>•••• •••• •••• ${receipt.cardLast4}</span></div>
    `;
  } else if (receipt.paymentMethod === 'QRIS') {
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
        <div class="rcp-row"><span>Layanan</span><span>${receipt.serviceType}${
          receipt.serviceType === 'Dine In' ? ` (${receipt.tableNumber})` : ''
        }</span></div>
      </div>
      <div class="rcp-dashed"></div>
      <div class="rcp-items">${itemsHtml}</div>
      <div class="rcp-dashed"></div>
      <div class="rcp-totals">
        <div class="rcp-row"><span>Subtotal</span><span>${formatRupiah(receipt.summary.subtotal)}</span></div>
        ${
          receipt.summary.discount > 0
            ? `<div class="rcp-row"><span>Diskon</span><span>−${formatRupiah(receipt.summary.discount)}</span></div>`
            : ''
        }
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

function renderHistoryView(): void {
  const historyList = document.getElementById('historyList');
  if (!historyList) return;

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
    .map(
      (r, idx) => `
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
    `
    )
    .join('');

  historyList.querySelectorAll<HTMLButtonElement>('[data-history-idx]').forEach((btn) => {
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

function renderAllOrderViews(): void {
  renderMenuGrid();
  renderCartAndSummary();
}

function setupEventListeners(): void {
  const searchInput = document.getElementById('searchInput') as HTMLInputElement | null;
  searchInput?.addEventListener('input', () => {
    state.searchKeyword = searchInput.value;
    renderMenuGrid();
  });

  // Service Type Toggle
  document.querySelectorAll<HTMLButtonElement>('[data-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.serviceType = btn.dataset.service as ServiceType;
      document.querySelectorAll('[data-service]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const tableSelect = document.getElementById('tableSelect') as HTMLSelectElement | null;
      if (tableSelect) {
        tableSelect.disabled = state.serviceType !== 'Dine In';
      }
    });
  });

  // Table & Customer
  const tableSelect = document.getElementById('tableSelect') as HTMLSelectElement | null;
  tableSelect?.addEventListener('change', () => {
    state.tableNumber = tableSelect.value;
  });

  const customerInput = document.getElementById('customerNameInput') as HTMLInputElement | null;
  customerInput?.addEventListener('input', () => {
    state.customerName = customerInput.value;
  });

  // Promo Code
  const applyPromoBtn = document.getElementById('applyPromoBtn');
  const promoInput = document.getElementById('promoInput') as HTMLInputElement | null;
  applyPromoBtn?.addEventListener('click', () => {
    state.promoCode = promoInput?.value.trim().toUpperCase() || '';
    renderCartAndSummary();
  });

  // Payment Method Selector
  document.querySelectorAll<HTMLButtonElement>('[data-payment]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paymentMethod = btn.dataset.payment as PaymentMethod;
      state.errorMessage = null;
      document.querySelectorAll('[data-payment]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCartAndSummary();
    });
  });

  // Place Order / Process Payment
  const placeOrderBtn = document.getElementById('placeOrderBtn');
  placeOrderBtn?.addEventListener('click', () => {
    const result = validateAndProcessPayment(
      state.cart,
      state.tableNumber,
      state.customerName,
      state.cashierName,
      state.serviceType,
      {
        method: state.paymentMethod,
        cashReceived: state.cashReceived ? Number(state.cashReceived) : undefined,
        cardLast4: state.cardLast4,
        promoCode: state.promoCode,
      }
    );

    if (!result.success || !result.receipt) {
      state.errorMessage = result.message;
      renderCartAndSummary();
      return;
    }

    state.errorMessage = null;
    state.currentReceipt = result.receipt;
    state.receiptHistory.unshift(result.receipt);

    // Tambahkan ke bar meja aktif
    const tableCode =
      state.serviceType === 'Dine In'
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

  const closeAndResetOrder = (): void => {
    document.getElementById('receiptModal')?.classList.add('hidden');
    state.cart = [];
    state.cashReceived = '';
    state.cardLast4 = '';
    state.promoCode = '';
    if (promoInput) promoInput.value = '';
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
    if (!state.currentReceipt) return;
    const text = formatReceiptText(state.currentReceipt);
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = 'Tersalin!';
      setTimeout(() => {
        copyBtn.textContent = 'Salin Teks';
      }, 1800);
    } catch {
      alert(text);
    }
  });

  // Sidebar Navigation
  document.querySelectorAll<HTMLButtonElement>('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.nav as 'menu' | 'history';
      state.activeNav = target;
      document.querySelectorAll('[data-nav]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const menuView = document.getElementById('menuView');
      const historyView = document.getElementById('historyView');
      if (target === 'menu') {
        menuView?.classList.remove('hidden');
        historyView?.classList.add('hidden');
      } else {
        menuView?.classList.add('hidden');
        historyView?.classList.remove('hidden');
        renderHistoryView();
      }
    });
  });
}

function init(): void {
  renderCategories();
  renderMenuGrid();
  renderActiveTables();
  renderCartAndSummary();
  renderHistoryView();
  setupEventListeners();
}

document.addEventListener('DOMContentLoaded', init);
