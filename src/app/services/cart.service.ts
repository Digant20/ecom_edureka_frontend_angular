import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ProductResponse } from './product.service';

export interface CartItem {
  product: ProductResponse;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: CartItem[] = [];
  private items$ = new BehaviorSubject<CartItem[]>([]);

  addItem(product: ProductResponse, qty = 1) {
    const existing = this.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity += qty;
    } else {
      this.items.push({ product, quantity: qty });
    }
    this.items$.next(this.items.slice());
  }

  getItems(): Observable<CartItem[]> {
    return this.items$.asObservable();
  }

  removeItem(productId: number) {
    this.items = this.items.filter(i => i.product.id !== productId);
    this.items$.next(this.items.slice());
  }

  clear() {
    this.items = [];
    this.items$.next(this.items.slice());
  }

  getTotal(): number {
    return this.items.reduce((acc, i) => acc + (i.product.price * i.quantity), 0);
  }
}
