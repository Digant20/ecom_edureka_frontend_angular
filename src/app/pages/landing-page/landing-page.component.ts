import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ProductService, ProductResponse, Review } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductQuickViewComponent } from '../../shared/product-quick-view/product-quick-view.component';
import { ProductsGridComponent } from '../../shared/products-grid';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductQuickViewComponent, ProductsGridComponent], // added quick view modal component and products grid component
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements OnInit {
  products: ProductResponse[] = [];
  categories: string[] = [];

  // Infinite scroll state
  displayedProducts: ProductResponse[] = [];
  pageSize = 8;
  page = 0;
  loadingMore = false;

  // Modal for quick product details
  isModalOpen = false;
  selectedProduct: ProductResponse | null = null;

  openModal(product: ProductResponse) {
    this.selectedProduct = product;
    this.isModalOpen = true;
    // prevent background scroll while modal is open
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedProduct = null;
    document.body.style.overflow = '';
  }

  bannerImages = [
    'images/promo1.jpg',
    'images/promo2.jpg',
    'images/promo3.jpg',
    'images/promo4.jpg'
  ];
  bannerImage = this.bannerImages[Math.floor(Math.random() * this.bannerImages.length)];

  constructor(private productService: ProductService, private router: Router, private cartService: CartService) { }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data.map(p => ({ ...p, imageUrl: p.imageUrl || this.getImageByCategory(p.category) }));
        this.initCategories();
        this.resetInfiniteScroll();
      },
      error: () => {
        // Fallback to a small client-side mock if backend isn't available
        this.loadMockData();
        this.initCategories();
        this.resetInfiniteScroll();
      }
    });
  }

  loadMockData() {
    // Keep a minimal set matching the products page mock
    this.products = [
      { id: 1, name: 'Premium Smartwatch', price: 24999, description: 'Advanced health tracking', category: 'Electronics', subCategory: 'Wearables', brand: 'TechPro', stockQuantity: 15, reviews: [{ id: 101, userId: 1, userName: 'John D.', rating: 5, comment: 'Amazing battery life!', date: '2023-12-01' }], imageUrl: 'images/product-watch.png' },
      { id: 2, name: 'Wireless Headphones', price: 12999, description: 'Active noise cancellation', category: 'Electronics', subCategory: 'Audio', brand: 'SoundMax', stockQuantity: 42, reviews: [], imageUrl: 'images/electronics.png' },
      { id: 3, name: 'Designer Hoodie', price: 8999, description: '100% organic cotton', category: 'Fashion', subCategory: 'Apparel', brand: 'UrbanStyle', stockQuantity: 100, reviews: [], imageUrl: 'images/fashion.png' },
      { id: 4, name: 'Gourmet Food Basket', price: 3499, description: 'Fine cheeses and chocolates', category: 'Food', subCategory: 'Gift Sets', brand: 'Delish', stockQuantity: 20, reviews: [], imageUrl: 'images/food.png' }
    ];
  }

  initCategories() {
    const set = new Set<string>(this.products.map(p => (p.category || 'Other')));
    this.categories = Array.from(set);
  }

  resetInfiniteScroll() {
    this.displayedProducts = [];
    this.page = 0;
    this.loadMore();
  }

  loadMore() {
    if (this.loadingMore) return;
    this.loadingMore = true;
    const start = this.page * this.pageSize;
    const next = this.products.slice(start, start + this.pageSize);
    this.displayedProducts = this.displayedProducts.concat(next);
    this.page++;
    this.loadingMore = false;
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const threshold = 400; // px from bottom
    if ((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - threshold)) {
      // load more if available
      if (this.displayedProducts.length < this.products.length) {
        this.loadMore();
      }
    }
  }

  navigateToCategory(category: string) {
    // Navigate to products page filtered by category
    this.router.navigate(['/products'], { queryParams: { category } });
  }

  shopNow() {
    // Navigate to products page
    this.router.navigate(['/products']);
  }

  viewProduct(productId: number) {
    this.router.navigate(['/product', productId]);
  }

  addToCart(prodId: number) {
    const product = this.products.find(p => p.id === prodId);
    if (!product) {
      alert('Product not found');
      return;
    }
    this.cartService.addItem(product, 1);
    alert(`${product.name} added to cart`);
  }

  getAverageRating(reviews: Review[] = []): number {
    if (!reviews || !reviews.length) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }

  getImageByCategory(category: any): string {
    const catName = (typeof category === 'string' ? category : category?.name || '').toLowerCase();
    if (catName.includes('electronic')) return 'images/electronics.png';
    if (catName.includes('fashion') || catName.includes('cloth')) return 'images/fashion.png';
    if (catName.includes('foot') || catName.includes('shoe')) return 'images/footwear.png';
    if (catName.includes('food')) return 'images/food.png';
    return 'images/electronics.png';
  }

  getRatingStars(rating: number): string {
    const full = Math.round(rating || 0);
    const filled = '★'.repeat(Math.max(0, Math.min(5, full)));
    const empty = '☆'.repeat(Math.max(0, 5 - full));
    return filled + empty;
  }
}

