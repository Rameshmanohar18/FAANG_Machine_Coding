/**
 * P07 — File Uploader with Progress
 * Asked at: Dropbox, Google Drive, ServiceNow
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FileItem {
  id: number; name: string; size: number; mimeType: string;
  preview: string | null; error: string | null;
  progress: number; status: 'pending'|'uploading'|'done'|'error'|'cancelled';
}

const ALLOWED = ['image/jpeg','image/png','image/gif','image/webp','application/pdf'];
const MAX_SIZE = 5 * 1024 * 1024;

@Component({
  selector: 'app-p07-file-uploader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './p07-file-uploader.component.html',
  styleUrls: ['./p07-file-uploader.component.scss']
})
export class P07FileUploaderComponent {
  files: FileItem[] = [];
  dragging = false;
  private nextId = 1;
  private timers: Record<number, any> = {};

  statusColors: Record<string, string> = {
    pending:'var(--t3)', uploading:'var(--info)', done:'var(--ok)', error:'var(--err)', cancelled:'var(--warn)'
  };

  onDragOver(e: DragEvent): void { e.preventDefault(); this.dragging = true; }
  onDragLeave(): void { this.dragging = false; }

  onDrop(e: DragEvent): void {
    e.preventDefault(); this.dragging = false;
    if (e.dataTransfer?.files) this.processFiles(e.dataTransfer.files);
  }

  onFileSelect(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files) this.processFiles(input.files);
  }

  processFiles(rawFiles: FileList): void {
    const newFiles: FileItem[] = Array.from(rawFiles).map(file => {
      let error: string | null = null;
      if (!ALLOWED.includes(file.type)) error = 'File type not allowed';
      else if (file.size > MAX_SIZE) error = 'File exceeds 5MB limit';
      const id = this.nextId++;
      const preview = file.type.startsWith('image/') ? URL.createObjectURL(file) : null;
      return { id, name:file.name, size:file.size, mimeType:file.type, preview, error, progress:0, status: error ? 'error' : 'pending' };
    });
    this.files = [...this.files, ...newFiles];
    newFiles.filter(f => !f.error).forEach(f => {
      let progress = 0;
      this.timers[f.id] = setInterval(() => {
        progress += Math.random() * 15 + 5;
        if (progress >= 100) {
          clearInterval(this.timers[f.id]);
          this.files = this.files.map(x => x.id === f.id ? { ...x, progress:100, status:'done' } : x);
        } else {
          this.files = this.files.map(x => x.id === f.id ? { ...x, progress, status:'uploading' } : x);
        }
      }, 200);
    });
  }

  cancel(id: number): void {
    clearInterval(this.timers[id]);
    this.files = this.files.map(f => f.id === id ? { ...f, status:'cancelled', progress:0 } : f);
  }

  remove(id: number): void {
    clearInterval(this.timers[id]);
    const f = this.files.find(x => x.id === id);
    if (f?.preview) URL.revokeObjectURL(f.preview);
    this.files = this.files.filter(x => x.id !== id);
  }

  formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes/1024).toFixed(1)} KB`;
    return `${(bytes/1048576).toFixed(1)} MB`;
  }
}
