import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DocumentsComponent } from './components/documents/documents.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'documents', component: DocumentsComponent, data: { filter: 'all' } },
  { path: 'starred', component: DocumentsComponent, data: { filter: 'starred' } },
  { path: 'shared', component: DocumentsComponent, data: { filter: 'shared' } },
  { path: 'archived', component: DocumentsComponent, data: { filter: 'archived' } },
  { path: '**', redirectTo: 'dashboard' }
];
