import {ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {CaixaDialogo} from '../../../componentes/caixa-dialogo/caixa-dialogo';
import {InputCampo} from '../../../componentes/input-campo/input-campo';
import {Botao} from '../../../componentes/botao/botao';
import {LivroService} from '../../../services/livro.service';
import {Livro} from '../../../shared/domain/livro';
import {AutorService} from '../../../services/autor.service';
import {AssuntoService} from '../../../services/assunto.service';
import {Autor} from '../../../shared/domain/autor';
import {Assunto} from '../../../shared/domain/assunto';
import {MultiSelectCampo} from '../../../componentes/multi-select-campo/multi-select-campo';
import {InputMaskCampo} from '../../../componentes/input-mask-campo/input-mask-campo';
import {MessageService} from 'primeng/api';

@Component({
  selector: 'cad-livros',
  imports: [
    CaixaDialogo,
    InputCampo,
    Botao,
    MultiSelectCampo,
    InputMaskCampo
  ],
  templateUrl: './cad-livros.html',
  styleUrl: './cad-livros.css',
})
export class CadLivros implements OnInit {
  @Input() exibir = false;
  @Output() exibirChange = new EventEmitter<boolean>();
  @Output() aoSalvar = new EventEmitter<void>();
  livro = new Livro();
  @Input() codigoLivro: number | undefined;

  autoresDisponiveis: Autor[] = [];
  assuntosDisponiveis: Assunto[] = [];
  autoresSelecionados: number[] = [];
  assuntosSelecionados: number[] = [];

  constructor(
    private livroService: LivroService,
    private autorService: AutorService,
    private assuntoService: AssuntoService,
    private cdr: ChangeDetectorRef,
    private messageService: MessageService
  ) {
  }

  ngOnInit(): void {
    this.carregarAutores();
    this.carregarAssuntos();
  }

  onShow() {
    if (this.codigoLivro)
      this.carregarLivro(this.codigoLivro);

  }

  onHide() {
    this.limparLivro();
    this.exibir = false;
  }

  carregarAutores(): void {
    this.autorService.listar().subscribe({
      next: (autores) => {
        this.autoresDisponiveis = autores;
      },
      error: (erro) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: erro.error?.message || 'Erro ao carregar autores'
        });
      }
    });
  }

  carregarAssuntos(): void {
    this.assuntoService.listar().subscribe({
      next: (assuntos) => {
        this.assuntosDisponiveis = assuntos;
      },
      error: (erro) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: erro.error?.message || 'Erro ao carregar assuntos'
        });
      }
    });
  }

  carregarLivro(codigo: number): void {
    this.livroService.buscarPorCodigo(codigo).subscribe({
      next: (livro) => {
        this.livro = livro;
        this.autoresSelecionados = livro.autores?.map(a => a.idAutor) || [];
        this.assuntosSelecionados = livro.assuntos?.map(a => a.idAssunto) || [];
        this.cdr.detectChanges();
      },
      error: (erro) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: erro.error?.message || 'Erro ao carregar livro'
        });
      }
    });
  }

  salvar(): void {
    this.livro.autoresIds = this.autoresSelecionados;
    this.livro.assuntosIds = this.assuntosSelecionados;

    const codigo = this.codigoLivro || this.livro.idLivro;
    if (codigo) {
      this.livroService.atualizar(codigo, this.livro).subscribe({
        next: (resp) => {
          if (resp) {
            this.messageService.add({
              severity: 'success',
              summary: 'Sucesso',
              detail: 'Livro atualizado com sucesso'
            });
            this.limparLivro();
            this.aoSalvar.emit();
            this.cancelar();
          }
        },
        error: (erro) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Erro',
            detail: erro.error?.message || 'Erro ao atualizar livro'
          });
        }
      });
    } else {
      this.livroService.criar(this.livro).subscribe({
        next: (resp) => {
          if (resp) {
            this.messageService.add({
              severity: 'success',
              summary: 'Sucesso',
              detail: 'Livro criado com sucesso'
            });
            this.limparLivro();
            this.aoSalvar.emit();
            this.cancelar();
          }
        },
        error: (erro) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Erro',
            detail: erro.error?.message || 'Erro ao criar livro'
          });
        }
      });
    }
  }

  private limparLivro(): void {
    this.livro = new Livro();
    this.autoresSelecionados = [];
    this.assuntosSelecionados = [];
  }

  cancelar(): void {
    this.exibirChange.emit(false)
  }
}
