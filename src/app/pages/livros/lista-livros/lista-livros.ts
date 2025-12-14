import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {LivroService} from '../../../services/livro.service';
import {Botao} from '../../../componentes/botao/botao';
import {Tabela} from '../../../componentes/tabela/tabela';
import {ColunasTabela} from '../../../componentes/tabela/ColunasTabela';
import {Livro} from '../../../shared/domain/livro';
import {CadLivros} from '../cad-livros/cad-livros';
import {LazyLoadEvent, MessageService} from 'primeng/api';
import {LivroDTO} from '../../../shared/dto/livro-dto';
import {ConfirmationUtils} from '../../../shared/utils/confirmation-utils';
import {RelatoriosService} from '../../../services/relatorios.service';
import {Autor} from '../../../shared/domain/autor';

@Component({
  selector: 'app-lista-livros',
  imports: [
    Botao,
    Tabela,
    CadLivros
  ],
  templateUrl: './lista-livros.html',
  styleUrl: './lista-livros.css',
})
export class ListaLivros implements OnInit {
  livros: any[] = [];
  colunaLivros: ColunasTabela[];
  filtro: LivroDTO;
  displayCadastrar: boolean;
  totalRegistros: number = 0;
  itensPorPagina: number = 5;
  codigoLivro: number | undefined;

  constructor(private livroService: LivroService,
              private relatoriosService: RelatoriosService,
              private confirmationUtils: ConfirmationUtils,
              private messageService: MessageService,
              private cdr: ChangeDetectorRef) {
    this.filtro = new LivroDTO();
    this.filtro.itensPorPagina = this.itensPorPagina;
    this.filtro.campoOrdenacao = 'idLivro';
    this.filtro.direcaoOrdenacao = 'ASC';
  }

  ngOnInit(): void {
    this.iniciarColunas();
  }

  private iniciarColunas() {
    this.colunaLivros = [
      {field: 'idLivro', titulo: 'Código', width: '10%'},
      {field: 'titulo', titulo: 'Título', width: '20%'},
      {field: 'edicao', titulo: 'Edição', width: '10%'},
      {field: 'anoPublicacao', titulo: 'Ano', width: '10%'},
      {
        field: 'autores',
        titulo: 'Autor',
        transformer: (autores) => this.configurarAutores(autores)
      },

    ];
  }

  configurarAutores(autores: Autor[]) {
    return autores?.map((autor) => autor.nome).join(', ');
  }

  mudarPagina(event?: LazyLoadEvent) {
    if (event) {
      this.filtro.pagina = event.first! / event.rows!;
      this.filtro.itensPorPagina = event.rows!;
    } else {
      this.filtro.itensPorPagina = this.itensPorPagina;
    }

    this.carregarLivros();
  }

  carregarLivros() {
    this.livroService.consultarPaginado(this.filtro).subscribe({
      next: (response) => {
        console.log(response);
        this.livros = response.content;
        this.totalRegistros = response.totalElements;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: erro.error?.message || 'Erro ao carregar livros'
        });
      }
    });
  }

  cadastrar() {
    this.codigoLivro = undefined;
    this.displayCadastrar = true;
    this.cdr.detectChanges();
  }

  alterar(codigo: number) {
    this.codigoLivro = codigo;
    this.displayCadastrar = true;
    this.cdr.detectChanges();
  }

  excluir(livro: Livro) {
    this.confirmationUtils.mostrarConfirmacao(
      'Deseja Excluir este registro? ' + livro.titulo,
      () => {
        this.livroService.excluir(livro.idLivro).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Sucesso',
              detail: 'Livro excluído com sucesso'
            });
            this.carregarLivros();
          },
          error: (erro) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Erro',
              detail: erro.error?.message || 'Erro ao excluir livro'
            });
          }
        });
      }
    );
  }

  emitirPdf() {
    this.relatoriosService.emitirPdf().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `relatorio-livros-${new Date().getTime()}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: 'Relatório gerado com sucesso'
        });
      },
      error: (erro) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: erro.error?.message || 'Erro ao gerar relatório'
        });
      }
    });
  }
}
