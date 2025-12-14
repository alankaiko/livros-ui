import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ListaAssuntos} from './lista-assuntos/lista-assuntos';

const routes: Routes = [
  {
    path: '',
    component: ListaAssuntos
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AssuntosRoutingModule {
}
