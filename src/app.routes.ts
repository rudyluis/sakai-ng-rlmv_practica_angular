import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Documentation } from './app/pages/documentation/documentation';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';
import { MiComponente01 } from './app/practicas/mi-componente01/mi-componente01';
import { MiComponente02 } from "./app/practicas/mi-componente02/mi-componente02";
import { MiComponente03 } from "./app/practicas/mi-componente03/mi-componente03";
import { MiComponente04 } from "./app/practicas/mi-componente04/mi-componente04";
import { MiComponente05 } from "./app/practicas/mi-componente05/mi-componente05";
import { MiComponente06 } from "./app/practicas/mi-componente06/mi-componente06";
import { MiComponente07 } from "./app/practicas/mi-componente07/mi-componente07";
import { MiComponente08 } from "./app/practicas/mi-componente08/mi-componente08";
import { MiComponente09 } from "./app/practicas/mi-componente09/mi-componente09";
import { MiComponente10 } from "./app/practicas/mi-componente10/mi-componente10";
import { MiComponente11 } from "./app/practicas/mi-componente11/mi-componente11";
import { Saludo } from '@/practicas/saludo/saludo';
export const appRoutes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            { path: '', component: Dashboard },
            { path: 'uikit', loadChildren: () => import('./app/pages/uikit/uikit.routes') },
            { path: 'documentation', component: Documentation },
            { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') },

            // 👉 Tus rutas personalizadas
            { path: 'mis-componentes/componente1', component: MiComponente01 },
            { path: 'mis-componentes/componente2', component: MiComponente02 },
            { path: 'mis-componentes/componente3', component: MiComponente03 },
            { path: 'mis-componentes/componente4', component: MiComponente04 },
            { path: 'mis-componentes/componente5', component: MiComponente05 },
            { path: 'mis-componentes/componente6', component: MiComponente06 },
            { path: 'mis-componentes/componente7', component: MiComponente07 },
            { path: 'mis-componentes/componente8', component: MiComponente08 },
            //{ path: 'mis-componentes/componente9', component: MiComponente09 },
            { path: 'mis-componentes/micomponente9/:param_nombre/:param_edad', component: MiComponente09 },
            
            { path: 'mis-componentes/componente10', component: MiComponente10 },
            { path: 'mis-componentes/componente11', component: MiComponente11 },
            { path: 'mis-componentes/saludo', component: Saludo }
        ]
    },
    { path: 'landing', component: Landing },
    { path: 'notfound', component: Notfound },
    { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' }
];
