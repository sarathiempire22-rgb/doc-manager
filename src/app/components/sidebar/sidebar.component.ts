import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DocumentService } from '../../services/document.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() uploadClick = new EventEmitter<void>();

  docService = inject(DocumentService);

  nav = [
    { label:'Dashboard',     icon:'dashboard',    route:'/dashboard' },
    { label:'All Documents', icon:'folder_open',  route:'/documents' },
    { label:'Starred',       icon:'star',         route:'/starred' },
    { label:'Shared',        icon:'group',        route:'/shared' },
    { label:'Archived',      icon:'inventory',    route:'/archived' },
  ];
}
