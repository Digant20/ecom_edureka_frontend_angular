import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductResponse } from '../../services/product.service';

@Component({
  selector: 'app-products-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products-grid.component.html',
  styleUrls: ['./products-grid.component.css']
})
export class ProductsGridComponent {
  @Input() products: ProductResponse[] = [];
  @Input() emptyMessage = 'No products found.';
  @Output() open = new EventEmitter<ProductResponse>();
  @Output() add = new EventEmitter<number>();

  onOpen(product: ProductResponse) {
    this.open.emit(product);
  }

  onAdd(productId: number, event?: Event) {
    if (event) event.stopPropagation();
    this.add.emit(productId);
  }

  getAverageRating(reviews: any[] = []): number {
    if (!reviews || !reviews.length) return 0;
    const sum = reviews.reduce((acc, r) => acc + (r.rating || 0), 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }
}
