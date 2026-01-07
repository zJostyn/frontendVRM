import { Routes } from '@angular/router';
import { AuthGuard } from '../guards/auth.guard';

export const dashboardsRoutes: Routes = [
    {
        path: 'dashboard',
        children: [
            {
                path: 'admin',
                data: { title: 'Dashboard de Administrador' },
                loadComponent: () =>
                    import('../components/dashboards/admin-dashboard/admin-dashboard.page')
                        .then(m => m.AdminDashboardPage),
                canActivate: [AuthGuard]
            },
            {
                path: 'mecanico',
                data: { title: 'Dashboard de Mecanico' },
                loadComponent: () =>
                    import('../components/dashboards/mechanic-dashboard/mechanic-dashboard.page')
                        .then(m => m.MechanicDashboardPage),
                canActivate: [AuthGuard]
            },
            {
                path: 'cliente',
                data: { title: 'Dashboard de Cliente' },
                loadComponent: () =>
                    import('../components/dashboards/client-dashboard/client-dashboard.page')
                        .then(m => m.ClientDashboardPage),
                canActivate: [AuthGuard],
            },
            {
                path: 'cliente/perfil',
                data: { title: 'Perfil del Cliente' },
                loadComponent: () =>
                    import('../components/dashboards/client-dashboard/client-profile/client-profile.page')
                        .then(m => m.ClientProfilePage),
                canActivate: [AuthGuard]
            }
        ]
    },
];
