import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, CartItem } from '../../services/cart.service';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <main class="cart-page container">
      <h1>Your Cart</h1>
      <div *ngIf="!items.length" class="empty-cart glass-panel">
        <p>Your cart is empty.</p>
        <a routerLink="/products" class="btn btn-glass">Continue Shopping</a>
      </div>

      <div *ngIf="items.length" class="cart-grid">
        <div class="cart-items">
          <div *ngFor="let it of items" class="cart-item glass-panel">
            <img [src]="it.product.imageUrl || 'images/electronics.png'" [alt]="it.product.name">
            <div class="meta">
              <h3>{{ it.product.name }}</h3>
              <p>₹{{ it.product.price }} • x{{ it.quantity }}</p>
            </div>
            <div class="actions">
              <button class="btn btn-glass" (click)="remove(it.product.id)">Remove</button>
            </div>
          </div>
        </div>

        <aside class="cart-summary glass-panel">
          <h3>Order Summary</h3>
          <p>Items: {{ items.length }}</p>
          <p>Total: ₹{{ total }}</p>
          <div class="cta">
            <a routerLink="/checkout" class="btn btn-primary">Proceed to Checkout</a>
            <button class="btn btn-glass" (click)="clear()">Clear Cart</button>
          </div>
        </aside>
      </div>
    </main>
  `,
  styles: [`
    .cart-page.container { max-width:1100px; margin:2rem auto; }
    .cart-grid { display:grid; grid-template-columns: 1fr 320px; gap:1rem; }
    .cart-item { display:flex; gap:1rem; align-items:center; padding:1rem; }
    .cart-item img { width:80px; height:80px; object-fit:cover; border-radius:8px; }
    .cart-summary { padding:1rem; }
    .cta { display:flex; gap:0.75rem; margin-top:1rem; }
    @media (max-width: 900px) { .cart-grid { grid-template-columns: 1fr; } }
  `]
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  total = 0;

  constructor(private cart: CartService, private router: Router) { }

  ngOnInit(): void {
    this.cart.getItems().subscribe(items => {
      this.items = items;
      this.total = this.cart.getTotal();
    });
  }

  remove(id: number) {
    this.cart.removeItem(id);
  }

  clear() {
    this.cart.clear();
  }
}
