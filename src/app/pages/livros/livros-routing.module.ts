import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ListaLivros} from './lista-livros/lista-livros';

const routes: Routes = [
  {
    path: '',
    component: ListaLivros
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LivrosRoutingModule {
}
