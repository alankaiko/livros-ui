import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Botao} from "../../../componentes/botao/botao";
import {Tabela} from "../../../componentes/tabela/tabela";
import {ColunasTabela} from '../../../componentes/tabela/ColunasTabela';
import {ConfirmationUtils} from '../../../shared/utils/confirmation-utils';
import {LazyLoadEvent} from 'primeng/api';
import {AutorDTO} from '../../../shared/dto/autor-dto';
import {AutorService} from '../../../services/autor.service';
import {Autor} from '../../../shared/domain/autor';
import {CadAutores} from '../cad-autores/cad-autores';

@Component({
  selector: 'app-lista-autores',
  imports: [
    Botao,
    Tabela,
    CadAutores
  ],
  templateUrl: './lista-autores.html',
  styleUrl: './lista-autores.css',
})
export class ListaAutores implements OnInit {
  autores: any[] = [];
  colunaAutores: ColunasTabela[];
  filtro: AutorDTO;
  displayCadastrar: boolean;
  totalRegistros: number = 0;
  itensPorPagina: number = 5;
  codigoAutor: number | undefined;

  constructor(private autorService: AutorService,
              private confirmationUtils: ConfirmationUtils,
              private cdr: ChangeDetectorRef) {
    this.filtro = new AutorDTO();
    this.filtro.itensPorPagina = this.itensPorPagina;
    this.filtro.campoOrdenacao = 'idAutor';
    this.filtro.direcaoOrdenacao = 'ASC';
  }

  ngOnInit(): void {
    this.iniciarColunas();
  }

  private iniciarColunas() {
    this.colunaAutores = [
      {field: 'idAutor', titulo: 'Código', width: '10%'},
      {field: 'nome', titulo: 'Nome', width: '20%'}
    ];
  }

  mudarPagina(event?: LazyLoadEvent) {
    if (event) {
      this.filtro.pagina = event.first! / event.rows!;
      this.filtro.itensPorPagina = event.rows!;
    } else {
      this.filtro.itensPorPagina = this.itensPorPagina;
    }

    this.carregarAutores();
  }

  carregarAutores() {
    this.autorService.consultarPaginado(this.filtro).subscribe((response) => {
      this.autores = response.content;
      this.totalRegistros = response.totalElements;
      this.cdr.detectChanges();
    });
  }

  cadastrar() {
    this.codigoAutor = undefined;
    this.displayCadastrar = true;
    this.cdr.detectChanges();
  }

  alterar(codigo: number) {
    this.codigoAutor = codigo;
    this.displayCadastrar = true;
    this.cdr.detectChanges();
  }

  excluir(autor: Autor) {
    this.confirmationUtils.mostrarConfirmacao(
      'Deseja Excluir este registro? ' + autor.nome,
      () => {
        this.autorService.excluir(autor.idAutor).subscribe(() => this.carregarAutores());
      }
    );
  }
}
