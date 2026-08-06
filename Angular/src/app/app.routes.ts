import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'p01', pathMatch: 'full' },
  { path: 'p01', loadComponent: () => import('./problems/p01-infinite-scroll-grid/p01-infinite-scroll-grid.component').then(m => m.P01InfiniteScrollGridComponent) },
  { path: 'p02', loadComponent: () => import('./problems/p02-board-with-dnd/p02-board-with-dnd.component').then(m => m.P02BoardWithDndComponent) },
  { path: 'p03', loadComponent: () => import('./problems/p03-search-with-filters/p03-search-with-filters.component').then(m => m.P03SearchWithFiltersComponent) },
  { path: 'p04', loadComponent: () => import('./problems/p04-form-builder/p04-form-builder.component').then(m => m.P04FormBuilderComponent) },
  { path: 'p05', loadComponent: () => import('./problems/p05-real-time-dashboard/p05-real-time-dashboard.component').then(m => m.P05RealTimeDashboardComponent) },
  { path: 'p06', loadComponent: () => import('./problems/p06-accessible-modal/p06-accessible-modal.component').then(m => m.P06AccessibleModalComponent) },
  { path: 'p07', loadComponent: () => import('./problems/p07-file-uploader/p07-file-uploader.component').then(m => m.P07FileUploaderComponent) },
  { path: 'p08', loadComponent: () => import('./problems/p08-data-grid-editable/p08-data-grid-editable.component').then(m => m.P08DataGridEditableComponent) },
  { path: 'p09', loadComponent: () => import('./problems/p09-notification-center/p09-notification-center.component').then(m => m.P09NotificationCenterComponent) },
  { path: 'p10', loadComponent: () => import('./problems/p10-timer-stopwatch/p10-timer-stopwatch.component').then(m => m.P10TimerStopwatchComponent) },
  { path: 'p11', loadComponent: () => import('./problems/p11-memory-game/p11-memory-game.component').then(m => m.P11MemoryGameComponent) },
  { path: 'p12', loadComponent: () => import('./problems/p12-workflow-builder/p12-workflow-builder.component').then(m => m.P12WorkflowBuilderComponent) },
  { path: 'p13', loadComponent: () => import('./problems/p13-expense-tracker/p13-expense-tracker.component').then(m => m.P13ExpenseTrackerComponent) },
  { path: 'p14', loadComponent: () => import('./problems/p14-approval-workflow/p14-approval-workflow.component').then(m => m.P14ApprovalWorkflowComponent) },
  { path: 'p15', loadComponent: () => import('./problems/p15-stock-watchlist/p15-stock-watchlist.component').then(m => m.P15StockWatchlistComponent) },
  { path: 'p16', loadComponent: () => import('./problems/p16-support-ticket-system/p16-support-ticket-system.component').then(m => m.P16SupportTicketSystemComponent) },
  { path: 'p17', loadComponent: () => import('./problems/p17-rich-text-editor/p17-rich-text-editor.component').then(m => m.P17RichTextEditorComponent) },
];
