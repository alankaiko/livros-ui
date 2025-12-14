import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';

const routes: Routes = [
  {
    path: 'livros',
    loadChildren: () => import('./livros/livros-routing.module').then(m => m.LivrosRoutingModule)
  },
  {
    path: 'autores',
    loadChildren: () => import('./autores/autores-routing.module').then(m => m.AutoresRoutingModule)
  },
  {
    path: 'assuntos',
    loadChildren: () => import('./assuntos/assuntos-routing.module').then(m => m.AssuntosRoutingModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule {
}
