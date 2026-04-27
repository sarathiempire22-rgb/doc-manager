import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { DocumentService, Document } from '../../services/document.service';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss'
})
export class DocumentsComponent implements OnInit {
  docService = inject(DocumentService);
  route = inject(ActivatedRoute);

  filter = signal<string>('all');
  viewMode = signal<'grid' | 'list'>('list');
  searchQ = signal('');
  sortBy = signal<'name' | 'date' | 'size'>('date');
  selectedId = signal<string | null>(null);

  typeIcons: Record<string, { icon: string; color: string; bg: string }> = {
    pdf: { icon:'picture_as_pdf', color:'#f87171', bg:'rgba(248,113,113,.12)' },
    doc: { icon:'description',    color:'#60a5fa', bg:'rgba(96,165,250,.12)' },
    xls: { icon:'table_chart',    color:'#34d399', bg:'rgba(52,211,153,.12)' },
    ppt: { icon:'slideshow',      color:'#fb923c', bg:'rgba(251,146,60,.12)' },
    img: { icon:'image',          color:'#f472b6', bg:'rgba(244,114,182,.12)' },
    txt: { icon:'article',        color:'#94a3b8', bg:'rgba(148,163,184,.12)' },
    zip: { icon:'folder_zip',     color:'#fbbf24', bg:'rgba(251,191,36,.12)' },
  };

  ngOnInit() {
    this.route.data.subscribe(data => {
      this.filter.set(data['filter'] ?? 'all');
    });
  }

  get filteredDocs(): Document[] {
    let docs = this.docService.getFiltered(this.filter());
    const q = this.searchQ().toLowerCase();
    if (q) docs = docs.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.tags.some(t => t.includes(q)) ||
      d.owner.toLowerCase().includes(q)
    );
    const sb = this.sortBy();
    docs = [...docs].sort((a, b) => {
      if (sb === 'name') return a.name.localeCompare(b.name);
      if (sb === 'size') return b.sizeBytes - a.sizeBytes;
      return b.modifiedDate.getTime() - a.modifiedDate.getTime();
    });
    return docs;
  }

  get pageTitle(): string {
    const map: Record<string, string> = {
      all:'All Documents', starred:'Starred', shared:'Shared with Me', archived:'Archived'
    };
    return map[this.filter()] ?? 'Documents';
  }

  getTypeInfo(type: string) {
    return this.typeIcons[type] ?? { icon:'insert_drive_file', color:'#8892a4', bg:'var(--bg-hover)' };
  }

  toggleStar(doc: Document, e: Event) {
    e.stopPropagation();
    this.docService.toggleStar(doc.id);
  }

  deleteDoc(doc: Document, e: Event) {
    e.stopPropagation();
    this.docService.deleteDocument(doc.id);
    if (this.selectedId() === doc.id) this.selectedId.set(null);
  }

  selectDoc(id: string) {
    this.selectedId.set(this.selectedId() === id ? null : id);
  }

  get selectedDoc(): Document | undefined {
    return this.docService.documents().find(d => d.id === this.selectedId());
  }
}
