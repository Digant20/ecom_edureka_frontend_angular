import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductResponse, Review } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-quick-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-quick-view.component.html',
  styleUrls: ['./product-quick-view.component.css']
})
export class ProductQuickViewComponent {
  @Input() product: ProductResponse | null = null;
  @Output() close = new EventEmitter<void>();

  constructor(private cartService: CartService) {}

  closeModal() {
    this.close.emit();
  }

  onBackdropClick() {
    this.close.emit();
  }

  addToCart() {
    if (!this.product) return;
    this.cartService.addItem(this.product, 1);
    alert(`${this.product.name} added to cart`);
  }

  getRatingStars(rating: number): string {
    const full = Math.round(rating || 0);
    const filled = '★'.repeat(Math.max(0, Math.min(5, full)));
    const empty = '☆'.repeat(Math.max(0, 5 - full));
    return filled + empty;
  }
}
