import {ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Botao} from "../../../componentes/botao/botao";
import {CaixaDialogo} from "../../../componentes/caixa-dialogo/caixa-dialogo";
import {InputCampo} from "../../../componentes/input-campo/input-campo";
import {Autor} from '../../../shared/domain/autor';
import {AutorService} from '../../../services/autor.service';

@Component({
  selector: 'cad-autores',
  imports: [
    Botao,
    CaixaDialogo,
    InputCampo
  ],
  templateUrl: './cad-autores.html',
  styleUrl: './cad-autores.css',
})
export class CadAutores implements OnInit {
  @Input() exibir = false;
  @Output() exibirChange = new EventEmitter<boolean>();
  @Output() aoSalvar = new EventEmitter<void>();
  autor = new Autor();
  @Input() codigoAutor: number | undefined;

  constructor(
    private autorService: AutorService,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit(): void {
  }

  onShow() {
    if (this.codigoAutor)
      this.carregarAutor(this.codigoAutor);

  }

  onHide() {
    this.limparAutor();
    this.exibir = false;
  }

  carregarAutor(codigo: number): void {
    this.autorService.buscarPorCodigo(codigo).subscribe(autor => {
      this.autor = autor;
      this.cdr.detectChanges();
    });
  }

  salvar(): void {
    const codigo = this.codigoAutor || this.autor.idAutor;
    if (codigo) {
      this.autorService.atualizar(codigo, this.autor).subscribe(resp => {
        if (resp) {
          this.limparAutor();
          this.aoSalvar.emit();
          this.cancelar();
        }
      });
    } else {
      this.autorService.criar(this.autor).subscribe(resp => {
        if (resp) {
          this.limparAutor();
          this.aoSalvar.emit();
          this.cancelar();
        }
      });
    }
  }

  private limparAutor(): void {
    this.autor = new Autor();
  }

  cancelar(): void {
    this.exibirChange.emit(false)
  }
}
