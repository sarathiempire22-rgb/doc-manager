# DocVault – Document Management System

A modern Angular 19 Document Management System UI.

## ✅ Prerequisites
- **Node.js** v18+ (https://nodejs.org)
- **Angular CLI** v19: `npm install -g @angular/cli`

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
ng serve

# 3. Open browser
# Navigate to http://localhost:4200
```

## 📁 Project Structure
```
src/app/
  components/
    sidebar/         – Collapsible navigation sidebar
    header/          – Top bar with search & notifications
    dashboard/       – Overview with stats, recent files, activity
    documents/       – File list/grid with preview panel
    upload-modal/    – Drag & drop file upload
  services/
    document.service.ts  – Data management with Angular Signals
```

## 🎨 Features
- Dark-themed UI with accent colors
- Dashboard with stat cards, recent files, activity feed
- Documents page with list/grid toggle + side preview panel
- Collapsible sidebar with categories & storage indicator
- Drag & drop upload modal with progress simulation
- Star, delete, and filter documents
- Responsive layout

## 🔧 Angular Version Note
This project uses Angular **19**. It uses all modern Angular features
(standalone components, Signals, `@if`/`@for` control flow) which are
identical in Angular 21. To upgrade to 21, run:
```bash
ng update @angular/core@21 @angular/cli@21
```
