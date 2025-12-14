import {ChangeDetectorRef, Component, EventEmitter, Input, Output} from '@angular/core';
import {CaixaDialogo} from '../../../componentes/caixa-dialogo/caixa-dialogo';
import {InputCampo} from '../../../componentes/input-campo/input-campo';
import {Botao} from '../../../componentes/botao/botao';
import {Assunto} from '../../../shared/domain/assunto';
import {AssuntoService} from '../../../services/assunto.service';

@Component({
  selector: 'cad-assuntos',
  imports: [
    CaixaDialogo,
    InputCampo,
    Botao
  ],
  templateUrl: './cad-assuntos.html',
  styleUrl: './cad-assuntos.css',
})
export class CadAssuntos {
  @Input() exibir = false;
  @Output() exibirChange = new EventEmitter<boolean>();
  @Output() aoSalvar = new EventEmitter<void>();
  assunto = new Assunto();
  @Input() codigoAssunto: number | undefined;

  constructor(
    private assuntoService: AssuntoService,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit(): void {
  }

  onShow() {
    if (this.codigoAssunto)
      this.carregarAssunto(this.codigoAssunto);

  }

  onHide() {
    this.limparAssunto();
    this.exibir = false;
  }

  carregarAssunto(codigo: number): void {
    this.assuntoService.buscarPorCodigo(codigo).subscribe(assunto => {
      this.assunto = assunto;
      this.cdr.detectChanges();
    });
  }

  salvar(): void {
    const codigo = this.codigoAssunto || this.assunto.idAssunto;
    if (codigo) {
      this.assuntoService.atualizar(codigo, this.assunto).subscribe(resp => {
        if (resp) {
          this.limparAssunto();
          this.aoSalvar.emit();
          this.cancelar();
        }
      });
    } else {
      this.assuntoService.criar(this.assunto).subscribe(resp => {
        if (resp) {
          this.limparAssunto();
          this.aoSalvar.emit();
          this.cancelar();
        }
      });
    }
  }

  private limparAssunto(): void {
    this.assunto = new Assunto();
  }

  cancelar(): void {
    this.exibirChange.emit(false)
  }
}
