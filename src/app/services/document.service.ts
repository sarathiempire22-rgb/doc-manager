import { Injectable, signal, computed } from '@angular/core';

export type DocType = 'pdf' | 'doc' | 'xls' | 'img' | 'txt' | 'ppt' | 'zip';
export type DocStatus = 'active' | 'archived' | 'draft';

export interface Document {
  id: string;
  name: string;
  type: DocType;
  size: string;
  sizeBytes: number;
  modified: string;
  modifiedDate: Date;
  owner: string;
  category: string;
  starred: boolean;
  shared: boolean;
  tags: string[];
  status: DocStatus;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
}

@Injectable({ providedIn: 'root' })
export class DocumentService {
  private _documents = signal<Document[]>([
    { id:'1', name:'Q4 Financial Report 2024.pdf', type:'pdf', size:'2.4 MB', sizeBytes:2516582, modified:'2 hours ago', modifiedDate:new Date('2025-04-20'), owner:'You', category:'Finance', starred:true, shared:true, tags:['finance','quarterly'], status:'active' },
    { id:'2', name:'Product Roadmap H1 2025.ppt', type:'ppt', size:'8.1 MB', sizeBytes:8493465, modified:'Yesterday', modifiedDate:new Date('2025-04-19'), owner:'Sarah K.', category:'Product', starred:false, shared:true, tags:['roadmap','product'], status:'active' },
    { id:'3', name:'Employee Handbook v3.2.doc', type:'doc', size:'1.2 MB', sizeBytes:1258291, modified:'3 days ago', modifiedDate:new Date('2025-04-17'), owner:'HR Dept', category:'HR', starred:true, shared:false, tags:['hr','policy'], status:'active' },
    { id:'4', name:'Budget Tracker 2025.xls', type:'xls', size:'512 KB', sizeBytes:524288, modified:'1 week ago', modifiedDate:new Date('2025-04-14'), owner:'You', category:'Finance', starred:false, shared:true, tags:['budget','finance'], status:'active' },
    { id:'5', name:'Brand Guidelines.pdf', type:'pdf', size:'15.6 MB', sizeBytes:16357785, modified:'2 weeks ago', modifiedDate:new Date('2025-04-07'), owner:'Design', category:'Marketing', starred:true, shared:true, tags:['brand','design'], status:'active' },
    { id:'6', name:'Client Contract – Acme Corp.doc', type:'doc', size:'340 KB', sizeBytes:348160, modified:'3 weeks ago', modifiedDate:new Date('2025-04-01'), owner:'Legal', category:'Legal', starred:false, shared:false, tags:['contract','legal'], status:'active' },
    { id:'7', name:'Team Offsite Photo 2025.img', type:'img', size:'4.7 MB', sizeBytes:4927488, modified:'Last month', modifiedDate:new Date('2025-03-22'), owner:'You', category:'Media', starred:false, shared:true, tags:['photo','team'], status:'active' },
    { id:'8', name:'Server Backup April.zip', type:'zip', size:'220 MB', sizeBytes:230686720, modified:'Last month', modifiedDate:new Date('2025-03-15'), owner:'IT Dept', category:'IT', starred:false, shared:false, tags:['backup','it'], status:'archived' },
    { id:'9', name:'Meeting Notes – Strategy.txt', type:'txt', size:'28 KB', sizeBytes:28672, modified:'5 days ago', modifiedDate:new Date('2025-04-16'), owner:'You', category:'Notes', starred:false, shared:false, tags:['notes','strategy'], status:'draft' },
    { id:'10', name:'UX Research Report.pdf', type:'pdf', size:'6.3 MB', sizeBytes:6606029, modified:'1 week ago', modifiedDate:new Date('2025-04-14'), owner:'Design', category:'Product', starred:true, shared:true, tags:['ux','research'], status:'active' },
    { id:'11', name:'Vendor Agreement 2025.doc', type:'doc', size:'210 KB', sizeBytes:215040, modified:'10 days ago', modifiedDate:new Date('2025-04-12'), owner:'Legal', category:'Legal', starred:false, shared:false, tags:['vendor','legal'], status:'active' },
    { id:'12', name:'Marketing Analytics Q1.xls', type:'xls', size:'3.1 MB', sizeBytes:3250585, modified:'2 weeks ago', modifiedDate:new Date('2025-04-08'), owner:'Marketing', category:'Marketing', starred:false, shared:true, tags:['analytics','marketing'], status:'active' },
  ]);

  readonly documents = this._documents.asReadonly();

  readonly categories = computed<Category[]>(() => {
    const docs = this._documents();
    return [
      { id:'all', name:'All Documents', icon:'folder_open', count:docs.length, color:'#6c63ff' },
      { id:'Finance', name:'Finance', icon:'account_balance', count:docs.filter(d=>d.category==='Finance').length, color:'#10b981' },
      { id:'Product', name:'Product', icon:'inventory_2', count:docs.filter(d=>d.category==='Product').length, color:'#3b82f6' },
      { id:'HR', name:'Human Resources', icon:'people', count:docs.filter(d=>d.category==='HR').length, color:'#f59e0b' },
      { id:'Legal', name:'Legal', icon:'gavel', count:docs.filter(d=>d.category==='Legal').length, color:'#ef4444' },
      { id:'Marketing', name:'Marketing', icon:'campaign', count:docs.filter(d=>d.category==='Marketing').length, color:'#8b5cf6' },
      { id:'IT', name:'IT & Systems', icon:'computer', count:docs.filter(d=>d.category==='IT').length, color:'#06b6d4' },
      { id:'Media', name:'Media', icon:'photo_library', count:docs.filter(d=>d.category==='Media').length, color:'#ec4899' },
      { id:'Notes', name:'Notes', icon:'notes', count:docs.filter(d=>d.category==='Notes').length, color:'#84cc16' },
    ];
  });

  readonly stats = computed(() => {
    const docs = this._documents();
    const totalBytes = docs.reduce((s, d) => s + d.sizeBytes, 0);
    return {
      total: docs.length,
      shared: docs.filter(d => d.shared).length,
      starred: docs.filter(d => d.starred).length,
      totalSize: this.fmtBytes(totalBytes),
      usedPercent: Math.round((totalBytes / (5 * 1024 * 1024 * 1024)) * 100),
    };
  });

  getFiltered(filter: string): Document[] {
    const docs = this._documents();
    switch (filter) {
      case 'starred': return docs.filter(d => d.starred);
      case 'shared':  return docs.filter(d => d.shared);
      case 'archived': return docs.filter(d => d.status === 'archived');
      default: return docs;
    }
  }

  getRecent(): Document[] {
    return [...this._documents()].sort((a,b) => b.modifiedDate.getTime() - a.modifiedDate.getTime()).slice(0, 6);
  }

  toggleStar(id: string) {
    this._documents.update(docs => docs.map(d => d.id === id ? {...d, starred: !d.starred} : d));
  }

  deleteDocument(id: string) {
    this._documents.update(docs => docs.filter(d => d.id !== id));
  }

  addDocument(doc: Document) {
    this._documents.update(docs => [doc, ...docs]);
  }

  private fmtBytes(b: number): string {
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b/1024).toFixed(1) + ' KB';
    if (b < 1073741824) return (b/1048576).toFixed(1) + ' MB';
    return (b/1073741824).toFixed(1) + ' GB';
  }
}
