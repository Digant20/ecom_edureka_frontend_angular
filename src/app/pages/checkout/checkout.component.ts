import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main class="checkout container">
      <h1>Checkout</h1>
      <div class="checkout-grid glass-panel">
        <form class="checkout-form">
          <label>Full name <input type="text" placeholder="Name" /></label>
          <label>Address <textarea placeholder="Address"></textarea></label>
          <label>Payment method
            <select><option>Card</option><option>UPI</option><option>COD</option></select>
          </label>
          <button class="btn btn-primary" (click)="placeOrder()">Place Order (demo)</button>
        </form>

        <aside class="order-summary">
          <h3>Order Summary</h3>
          <p>Total: ₹{{ total }}</p>
          <p>Note: This is a demo checkout page.</p>
        </aside>
      </div>
    </main>
  `,
  styles: [`
    .checkout.container { max-width:1100px; margin:2rem auto; }
    .checkout-grid { display:grid; grid-template-columns: 1fr 320px; gap:1rem; padding:1rem; }
    .checkout-form label { display:block; margin-bottom:1rem; }
    .order-summary { padding:1rem; }
    @media (max-width:900px) { .checkout-grid { grid-template-columns: 1fr; } }
  `]
})
export class CheckoutComponent implements OnInit {
  total = 0;
  constructor(private cart: CartService, private router: Router) { }

  ngOnInit(): void {
    this.total = this.cart.getTotal();
  }

  placeOrder() {
    alert('Order placed (demo). Thank you!');
    this.cart.clear();
    this.router.navigate(['/']);
  }
}
