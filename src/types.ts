/**
 * Definisi tipe data untuk aplikasi POS Cafe Pingopi.
 * Digunakan baik oleh antarmuka web (app.ts) maupun pengujian CLI (tests.ts).
 */

export type MenuCategory = 'Paketan' | 'Makanan' | 'Minuman' | 'Snack';

export type CategoryFilter = 'Semua' | MenuCategory;

export type ServiceType = 'Dine In' | 'Take Away' | 'Delivery';

export type PaymentMethod = 'Tunai' | 'Kartu' | 'QRIS';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  description: string;
  tag: string;
  emoji: string;
  accentColor: string;
  available: boolean;
}

export interface CartItem {
  menu: MenuItem;
  quantity: number;
}

export interface OrderSummary {
  subtotal: number;
  discount: number;
  promoApplied: string | null;
  tax: number;
  total: number;
  totalItems: number;
}

export interface PaymentInput {
  method: PaymentMethod;
  cashReceived?: number;
  cardLast4?: string;
  promoCode?: string;
}

export interface Receipt {
  receiptNumber: string;
  timestamp: string;
  tableNumber: string;
  customerName: string;
  cashierName: string;
  serviceType: ServiceType;
  items: CartItem[];
  summary: OrderSummary;
  paymentMethod: PaymentMethod;
  cashReceived?: number;
  change: number;
  cardLast4?: string;
}

export interface PaymentResult {
  success: boolean;
  message: string;
  change: number;
  receipt?: Receipt;
}

export interface ActiveTableOrder {
  tableCode: string;
  customerName: string;
  itemCount: number;
  status: 'Proses' | 'Siap';
  serviceType: ServiceType;
}
