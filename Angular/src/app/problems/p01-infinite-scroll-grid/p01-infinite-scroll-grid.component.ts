/**
 * P01 — Infinite Scroll Photo Grid
 * Asked at: Meta, Google, Flipkart
 */
import {
  Component, OnInit, OnDestroy, AfterViewInit,
  ViewChild, ElementRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Photo } from '../../models/shared.models';

@Component({
  selector: 'app-p01-infinite-scroll-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './p01-infinite-scroll-grid.component.html',
  styleUrls: ['./p01-infinite-scroll-grid.component.scss']
})
export class P01InfiniteScrollGridComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('sentinel') sentinelRef!: ElementRef;

  photos: Photo[] = [];
  page = 1;
  loading = false;
  error: string | null = null;
  hasMore = true;
  skeletons = Array(6).fill(0);

  private observer!: IntersectionObserver;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchPhotos(1);
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !this.loading && this.hasMore) {
          this.page++;
          this.fetchPhotos(this.page);
        }
      },
      { threshold: 0.5 }
    );
    if (this.sentinelRef?.nativeElement) {
      this.observer.observe(this.sentinelRef.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  fetchPhotos(pageNum: number): void {
    if (this.loading || !this.hasMore) return;
    this.loading = true;
    this.error = null;

    this.http
      .get<Photo[]>(`https://picsum.photos/v2/list?page=${pageNum}&limit=12`)
      .subscribe({
        next: (data) => {
          if (data.length < 12) this.hasMore = false;
          this.photos = [...this.photos, ...data];
          this.loading = false;
        },
        error: (err) => {
          this.error = err.message || 'Failed to fetch photos';
          this.loading = false;
        }
      });
  }

  retry(): void {
    this.fetchPhotos(this.page);
  }

  getImgUrl(id: number): string {
    return `https://picsum.photos/id/${id}/300/200`;
  }
}
