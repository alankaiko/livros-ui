import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ListaAutores} from './lista-autores/lista-autores';

const routes: Routes = [
  {
    path: '',
    component: ListaAutores
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AutoresRoutingModule {
}
