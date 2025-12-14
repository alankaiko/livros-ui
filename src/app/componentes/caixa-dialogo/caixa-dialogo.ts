import {Component, ContentChild, EventEmitter, Input, OnInit, Output, TemplateRef} from '@angular/core';
import {Dialog} from 'primeng/dialog';
import {PrimeTemplate} from 'primeng/api';
import {NgTemplateOutlet} from '@angular/common';

@Component({
  selector: 'caixa-dialogo',
  imports: [
    Dialog,
    PrimeTemplate,
    NgTemplateOutlet
  ],
  templateUrl: './caixa-dialogo.html',
  styleUrl: './caixa-dialogo.css',
})
export class CaixaDialogo implements OnInit {
  @Input() exibir = false;
  @Output() exibirChange = new EventEmitter<boolean>();
  @Input() style: { [key: string]: string; } = {};
  @Output() onShow = new EventEmitter<any>();
  @Input() modal: boolean = false;
  @ContentChild('topo') topo!: TemplateRef<any>;
  @ContentChild('corpo') corpo!: TemplateRef<any>;
  @ContentChild('rodape') rodape!: TemplateRef<any>;

  ngOnInit(): void {

  }

  onHide() {
    this.exibir = false;
    this.exibirChange.emit(false);
  }

}
