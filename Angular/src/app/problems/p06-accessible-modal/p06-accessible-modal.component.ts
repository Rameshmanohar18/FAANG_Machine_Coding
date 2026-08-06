/**
 * P06 — Accessible Modal (WCAG 2.1 AA)
 * Asked at: Google, Meta, Microsoft
 */
import { Component, ElementRef, ViewChild, AfterViewChecked, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

@Component({
  selector: 'app-p06-accessible-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p06-accessible-modal.component.html',
  styleUrls: ['./p06-accessible-modal.component.scss']
})
export class P06AccessibleModalComponent implements AfterViewChecked {
  @ViewChild('modal1Ref') modal1Ref?: ElementRef;
  @ViewChild('modal2Ref') modal2Ref?: ElementRef;
  @ViewChild('btn1') btn1Ref?: ElementRef;
  @ViewChild('btn2') btn2Ref?: ElementRef;

  modal1Open = false;
  modal2Open = false;
  name = '';
  private prevFocus: HTMLElement | null = null;

  features = [
    'role="dialog" + aria-modal="true"',
    'aria-labelledby + aria-describedby',
    'Focus trap (Tab/Shift+Tab cycles inside)',
    'Escape key closes modal',
    'Focus returns to trigger on close',
    'Body scroll locked when open',
    'Backdrop click closes modal',
  ];

  openModal1(): void { this.prevFocus = document.activeElement as HTMLElement; this.modal1Open = true; document.body.style.overflow = 'hidden'; }
  openModal2(): void { this.prevFocus = document.activeElement as HTMLElement; this.modal2Open = true; document.body.style.overflow = 'hidden'; }

  closeModal1(): void { this.modal1Open = false; this.restoreFocus(); }
  closeModal2(): void { this.modal2Open = false; this.restoreFocus(); }

  private restoreFocus(): void {
    document.body.style.overflow = '';
    setTimeout(() => this.prevFocus?.focus(), 0);
  }

  ngAfterViewChecked(): void {
    if (this.modal1Open && this.modal1Ref) this.focusFirst(this.modal1Ref.nativeElement);
    if (this.modal2Open && this.modal2Ref) this.focusFirst(this.modal2Ref.nativeElement);
  }

  private focusFirst(container: HTMLElement): void {
    const el = container.querySelector<HTMLElement>(FOCUSABLE);
    if (el && document.activeElement !== el) el.focus();
  }

  trapFocus(e: KeyboardEvent, modalRef: ElementRef, closeFn: () => void): void {
    if (e.key === 'Escape') { closeFn(); return; }
    if (e.key !== 'Tab') return;
    const all = Array.from(modalRef.nativeElement.querySelectorAll<HTMLElement>(FOCUSABLE));
    const first = all[0], last = all[all.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
}
