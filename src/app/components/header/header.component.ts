import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Output() uploadClick = new EventEmitter<void>();

  searchQ = '';
  showNotif = signal(false);

  notifs = [
    { icon:'share', msg:'Sarah shared "Product Roadmap" with you', time:'2m ago', read:false },
    { icon:'comment', msg:'New comment on Q4 Financial Report', time:'1h ago', read:false },
    { icon:'cloud_done', msg:'Upload complete: Brand Guidelines.pdf', time:'3h ago', read:true },
    { icon:'person_add', msg:'Alex joined your workspace', time:'Yesterday', read:true },
  ];

  get unread() { return this.notifs.filter(n => !n.read).length; }

  markAllRead() { this.notifs = this.notifs.map(n => ({...n, read:true})); }
}
