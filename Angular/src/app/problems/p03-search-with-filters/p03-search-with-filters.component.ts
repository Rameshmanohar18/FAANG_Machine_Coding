/**
 * P03 — Product Search with Filters + Sort
 * Asked at: Amazon, Flipkart, Intuit
 */
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

interface Product { id:number; name:string; category:string; price:number; rating:number; brand:string; }

const PRODUCTS: Product[] = [
  { id:1,  name:'MacBook Pro 14',    category:'Laptops',   price:199999, rating:4.8, brand:'Apple'    },
  { id:2,  name:'Dell XPS 15',       category:'Laptops',   price:149999, rating:4.5, brand:'Dell'     },
  { id:3,  name:'iPhone 15 Pro',     category:'Phones',    price:134999, rating:4.7, brand:'Apple'    },
  { id:4,  name:'Samsung S24 Ultra', category:'Phones',    price:124999, rating:4.6, brand:'Samsung'  },
  { id:5,  name:'Sony WH-1000XM5',   category:'Audio',     price:29999,  rating:4.9, brand:'Sony'     },
  { id:6,  name:'AirPods Pro 2',     category:'Audio',     price:24999,  rating:4.7, brand:'Apple'    },
  { id:7,  name:'iPad Pro 12.9',     category:'Tablets',   price:109999, rating:4.6, brand:'Apple'    },
  { id:8,  name:'Surface Pro 9',     category:'Tablets',   price:119999, rating:4.3, brand:'Microsoft'},
  { id:9,  name:'LG 4K Monitor',     category:'Monitors',  price:49999,  rating:4.4, brand:'LG'       },
  { id:10, name:"Samsung 32\" 4K",   category:'Monitors',  price:39999,  rating:4.2, brand:'Samsung'  },
  { id:11, name:'Logitech MX Keys',  category:'Keyboards', price:9999,   rating:4.6, brand:'Logitech' },
  { id:12, name:'Keychron K2',       category:'Keyboards', price:7999,   rating:4.5, brand:'Keychron' },
];

@Component({
  selector: 'app-p03-search-with-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p03-search-with-filters.component.html',
  styleUrls: ['./p03-search-with-filters.component.scss']
})
export class P03SearchWithFiltersComponent implements OnDestroy {
  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  categories = [...new Set(PRODUCTS.map(p => p.category))];
  maxPriceLimit = Math.max(...PRODUCTS.map(p => p.price));

  search = '';
  debouncedSearch = '';
  selectedCategories: string[] = [];
  maxPrice = this.maxPriceLimit;
  minRating = 0;
  sortBy: 'name' | 'price' | 'rating' = 'name';
  sortDir: 'asc' | 'desc' = 'asc';

  constructor() {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(val => { this.debouncedSearch = val; });
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }

  onSearchChange(val: string): void { this.search = val; this.searchSubject.next(val); }

  toggleCategory(cat: string): void {
    this.selectedCategories = this.selectedCategories.includes(cat)
      ? this.selectedCategories.filter(c => c !== cat)
      : [...this.selectedCategories, cat];
  }

  setSort(field: 'name' | 'price' | 'rating'): void {
    if (this.sortBy === field) this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    else { this.sortBy = field; this.sortDir = 'asc'; }
  }

  clearAll(): void {
    this.search = ''; this.debouncedSearch = '';
    this.selectedCategories = []; this.maxPrice = this.maxPriceLimit;
    this.minRating = 0; this.sortBy = 'name'; this.sortDir = 'asc';
  }

  get hasFilters(): boolean {
    return !!(this.search || this.selectedCategories.length || this.maxPrice < this.maxPriceLimit || this.minRating > 0);
  }

  get results(): Product[] {
    let list = PRODUCTS.filter(p => {
      if (this.debouncedSearch && !p.name.toLowerCase().includes(this.debouncedSearch.toLowerCase())) return false;
      if (this.selectedCategories.length && !this.selectedCategories.includes(p.category)) return false;
      if (p.price > this.maxPrice) return false;
      if (p.rating < this.minRating) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      let diff = 0;
      if (this.sortBy === 'price')  diff = a.price  - b.price;
      if (this.sortBy === 'rating') diff = a.rating - b.rating;
      if (this.sortBy === 'name')   diff = a.name.localeCompare(b.name);
      return this.sortDir === 'asc' ? diff : -diff;
    });
    return list;
  }
}
