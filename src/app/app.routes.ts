import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

// React equivalent: createBrowserRouter([{ path: '*', element: <MainLayout />, children: [...] }])
export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        // React equivalent: <Navigate to="/operation" replace />
        redirectTo: 'operation',
        pathMatch: 'full',
      },
      {
        path: 'operation',
        loadComponent: () =>
          import('./pages/operation/operation.component').then(
            (m) => m.OperationComponent
          ),
      },
      {
        path: 'dailyOperation',
        loadComponent: () =>
          import('./pages/daily-operation/daily-operation.component').then(
            (m) => m.DailyOperationComponent
          ),
      },
      {
        path: 'monthlyOperation',
        loadComponent: () =>
          import('./pages/monthly-operation/monthly-operation.component').then(
            (m) => m.MonthlyOperationComponent
          ),
      },
      {
        path: 'todayStatus',
        loadComponent: () =>
          import('./pages/today-status/today-status.component').then(
            (m) => m.TodayStatusComponent
          ),
      },
      {
        path: 'cartable',
        loadComponent: () =>
          import('./pages/cartable/cartable.component').then(
            (m) => m.CartableComponent
          ),
      },
      {
        path: 'error',
        loadComponent: () =>
          import('./pages/error/error.component').then(
            (m) => m.ErrorComponent
          ),
      },
      {
        path: '**',
        loadComponent: () =>
          import('./pages/error/error.component').then(
            (m) => m.ErrorComponent
          ),
      },
    ],
  },
];
