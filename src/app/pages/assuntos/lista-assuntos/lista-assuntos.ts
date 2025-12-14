import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Botao} from "../../../componentes/botao/botao";
import {Tabela} from "../../../componentes/tabela/tabela";
import {ColunasTabela} from '../../../componentes/tabela/ColunasTabela';
import {ConfirmationUtils} from '../../../shared/utils/confirmation-utils';
import {LazyLoadEvent} from 'primeng/api';
import {AssuntoDTO} from '../../../shared/dto/assunto-dto';
import {AssuntoService} from '../../../services/assunto.service';
import {Assunto} from '../../../shared/domain/assunto';
import {CadAssuntos} from '../cad-assuntos/cad-assuntos';

@Component({
  selector: 'app-lista-assuntos',
  imports: [
    Botao,
    Tabela,
    CadAssuntos
  ],
  templateUrl: './lista-assuntos.html',
  styleUrl: './lista-assuntos.css',
})
export class ListaAssuntos implements OnInit {
  assuntos: any[] = [];
  colunaAssuntos: ColunasTabela[];
  filtro: AssuntoDTO;
  displayCadastrar: boolean;
  totalRegistros: number = 0;
  itensPorPagina: number = 5;
  codigoAssunto: number | undefined;

  constructor(private assuntoService: AssuntoService,
              private confirmationUtils: ConfirmationUtils,
              private cdr: ChangeDetectorRef) {
    this.filtro = new AssuntoDTO();
    this.filtro.itensPorPagina = this.itensPorPagina;
    this.filtro.campoOrdenacao = 'idAssunto';
    this.filtro.direcaoOrdenacao = 'ASC';
  }

  ngOnInit(): void {
    this.iniciarColunas();
  }

  private iniciarColunas() {
    this.colunaAssuntos = [
      {field: 'idAssunto', titulo: 'Código', width: '10%'},
      {field: 'descricao', titulo: 'Descrição', width: '20%'}
    ];
  }

  mudarPagina(event?: LazyLoadEvent) {
    if (event) {
      this.filtro.pagina = event.first! / event.rows!;
      this.filtro.itensPorPagina = event.rows!;
    } else {
      this.filtro.itensPorPagina = this.itensPorPagina;
    }

    this.carregarAssuntos();
  }

  carregarAssuntos() {
    this.assuntoService.consultarPaginado(this.filtro).subscribe((response) => {
      this.assuntos = response.content;
      this.totalRegistros = response.totalElements;
      this.cdr.detectChanges();
    });
  }

  cadastrar() {
    this.codigoAssunto = undefined;
    this.displayCadastrar = true;
    this.cdr.detectChanges();
  }

  alterar(codigo: number) {
    this.codigoAssunto = codigo;
    this.displayCadastrar = true;
    this.cdr.detectChanges();
  }

  excluir(assunto: Assunto) {
    this.confirmationUtils.mostrarConfirmacao(
      'Deseja Excluir este registro? ' + assunto.descricao,
      () => {
        this.assuntoService.excluir(assunto.idAssunto).subscribe(() => this.carregarAssuntos());
      }
    );
  }
}
