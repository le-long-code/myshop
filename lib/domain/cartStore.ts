import type { CartItem, LicenseType } from './types';

type CartListener = (items: CartItem[]) => void;

/**
 * Observer Pattern: decoupled shopping cart store that notifies React views
 * and syncs cleanly without external state library overhead.
 */
export class CartObserverStore {
  private items: CartItem[] = [];
  private listeners = new Set<CartListener>();

  constructor(initialItems: CartItem[] = []) {
    this.items = initialItems;
  }

  getItems(): CartItem[] {
    return this.items;
  }

  subscribe(listener: CartListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    for (const listener of this.listeners) {
      listener(this.items);
    }
  }

  hydrate(items: CartItem[]): void {
    this.items = items.filter(
      (i) =>
        typeof i?.productId === 'string' &&
        (i.license === 'personal' || i.license === 'commercial') &&
        Number.isFinite(i.quantity) &&
        i.quantity > 0
    );
    this.emit();
  }

  addItem(productId: string, license: LicenseType, quantity = 1): void {
    const existingIndex = this.items.findIndex(
      (i) => i.productId === productId && i.license === license
    );
    if (existingIndex >= 0) {
      this.items = this.items.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: Math.min(25, item.quantity + quantity) }
          : item
      );
    } else {
      this.items = [...this.items, { productId, license, quantity: Math.min(25, quantity) }];
    }
    this.emit();
  }

  updateQuantity(productId: string, license: LicenseType, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId, license);
      return;
    }
    this.items = this.items.map((item) =>
      item.productId === productId && item.license === license
        ? { ...item, quantity: Math.min(25, Math.floor(quantity)) }
        : item
    );
    this.emit();
  }

  removeItem(productId: string, license: LicenseType): void {
    this.items = this.items.filter(
      (item) => !(item.productId === productId && item.license === license)
    );
    this.emit();
  }

  clear(): void {
    this.items = [];
    this.emit();
  }
}
