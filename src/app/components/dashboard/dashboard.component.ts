import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DocumentService, Document } from '../../services/document.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  docService = inject(DocumentService);

  get stats() { return this.docService.stats(); }
  get recent() { return this.docService.getRecent(); }

  statCards = [
    { label:'Total Files',  icon:'folder',  color:'#6c63ff', bg:'rgba(108,99,255,.12)', getValue: () => this.docService.stats().total.toString() },
    { label:'Shared Files', icon:'group',   color:'#22d3a0', bg:'rgba(34,211,160,.12)', getValue: () => this.docService.stats().shared.toString() },
    { label:'Starred',      icon:'star',    color:'#fbbf24', bg:'rgba(251,191,36,.12)',  getValue: () => this.docService.stats().starred.toString() },
    { label:'Storage Used', icon:'cloud',   color:'#38bdf8', bg:'rgba(56,189,248,.12)',  getValue: () => this.docService.stats().totalSize },
  ];

  typeIcons: Record<string, { icon: string; color: string; bg: string }> = {
    pdf: { icon:'picture_as_pdf', color:'#f87171', bg:'rgba(248,113,113,.12)' },
    doc: { icon:'description',    color:'#60a5fa', bg:'rgba(96,165,250,.12)'  },
    xls: { icon:'table_chart',    color:'#34d399', bg:'rgba(52,211,153,.12)'  },
    ppt: { icon:'slideshow',      color:'#fb923c', bg:'rgba(251,146,60,.12)'  },
    img: { icon:'image',          color:'#f472b6', bg:'rgba(244,114,182,.12)' },
    txt: { icon:'article',        color:'#94a3b8', bg:'rgba(148,163,184,.12)' },
    zip: { icon:'folder_zip',     color:'#fbbf24', bg:'rgba(251,191,36,.12)'  },
  };

  fileTypes = [
    { label:'PDF Documents',   pct:33, color:'#f87171' },
    { label:'Word Files',      pct:25, color:'#60a5fa' },
    { label:'Spreadsheets',    pct:17, color:'#34d399' },
    { label:'Presentations',   pct:8,  color:'#fb923c' },
    { label:'Images & Media',  pct:8,  color:'#f472b6' },
    { label:'Archives',        pct:9,  color:'#fbbf24' },
  ];

  getTypeInfo(type: string) {
    return this.typeIcons[type] ?? { icon:'insert_drive_file', color:'#8892a4', bg:'rgba(136,146,164,.1)' };
  }

  toggleStar(doc: Document, e: Event) {
    e.stopPropagation();
    this.docService.toggleStar(doc.id);
  }
}
