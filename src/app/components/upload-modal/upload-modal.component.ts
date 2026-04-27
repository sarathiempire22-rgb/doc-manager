import { Component, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocumentService, Document, DocType } from '../../services/document.service';

@Component({
  selector: 'app-upload-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './upload-modal.component.html',
  styleUrl: './upload-modal.component.scss'
})
export class UploadModalComponent {
  @Output() close = new EventEmitter<void>();
  docService = inject(DocumentService);

  dragging = signal(false);
  uploading = signal(false);
  uploaded = signal(false);
  progress = signal(0);

  fileName = '';
  category = 'Finance';
  tags = '';

  categories = ['Finance','Product','HR','Legal','Marketing','IT','Media','Notes'];

  onDragOver(e: DragEvent) { e.preventDefault(); this.dragging.set(true); }
  onDragLeave() { this.dragging.set(false); }
  onDrop(e: DragEvent) {
    e.preventDefault();
    this.dragging.set(false);
    const file = e.dataTransfer?.files[0];
    if (file) this.startUpload(file.name);
  }

  onFileInput(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) this.startUpload(file.name);
  }

  startUpload(name: string) {
    this.fileName = name;
    this.uploading.set(true);
    this.progress.set(0);
    const iv = setInterval(() => {
      this.progress.update(p => {
        if (p >= 100) { clearInterval(iv); this.uploading.set(false); this.uploaded.set(true); return 100; }
        return p + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);
  }

  submit() {
    if (!this.uploaded()) return;
    const ext = this.fileName.split('.').pop()?.toLowerCase() as DocType;
    const validTypes: DocType[] = ['pdf','doc','xls','ppt','img','txt','zip'];
    const type: DocType = validTypes.includes(ext) ? ext : 'txt';
    const tagList = this.tags.split(',').map(t => t.trim()).filter(Boolean);
    this.docService.addDocument({
      id: Date.now().toString(),
      name: this.fileName,
      type,
      size: '1.2 MB',
      sizeBytes: 1258291,
      modified: 'Just now',
      modifiedDate: new Date(),
      owner: 'You',
      category: this.category,
      starred: false,
      shared: false,
      tags: tagList.length ? tagList : [this.category.toLowerCase()],
      status: 'active',
    });
    this.close.emit();
  }

  reset() { this.fileName = ''; this.uploading.set(false); this.uploaded.set(false); this.progress.set(0); }
}
