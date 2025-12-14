import {Routes} from '@angular/router';
import {Layout} from './shared/themes/layout/layout';
import {Inicio} from './pages/inicio/inicio';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        component: Inicio
      },
      {
        path: 'pages',
        loadChildren: () => import('./pages/pages-routing.module').then(m => m.PagesRoutingModule)
      }
    ]
  }
];
