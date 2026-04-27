import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { HeaderComponent } from './components/header/header.component';
import { UploadModalComponent } from './components/upload-modal/upload-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, SidebarComponent, HeaderComponent, UploadModalComponent],
  template: `
    <div class="app-shell" [class.sidebar-collapsed]="collapsed()">
      <app-sidebar
        [collapsed]="collapsed()"
        (toggleSidebar)="collapsed.set(!collapsed())"
        (uploadClick)="showUpload.set(true)">
      </app-sidebar>
      <div class="main-area">
        <app-header (uploadClick)="showUpload.set(true)"></app-header>
        <main class="page-content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
    @if (showUpload()) {
      <app-upload-modal (close)="showUpload.set(false)"></app-upload-modal>
    }
  `,
  styles: [`
    .app-shell {
      display: flex;
      height: 100vh;
      overflow: hidden;
      background: var(--bg-primary);
    }
    .main-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      min-width: 0;
    }
    .page-content {
      flex: 1;
      overflow-y: auto;
      padding: 28px 32px;
      &::-webkit-scrollbar { width: 6px; }
      &::-webkit-scrollbar-track { background: transparent; }
      &::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
    }
  `]
})
export class AppComponent {
  collapsed = signal(false);
  showUpload = signal(false);
}
