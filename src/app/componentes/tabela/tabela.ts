import {Component, ContentChild, EventEmitter, Input, OnInit, Output, TemplateRef} from '@angular/core';
import {TableModule} from 'primeng/table';
import {CommonModule} from '@angular/common';
import {ColunasTabela} from './ColunasTabela';
import {InputTextModule} from 'primeng/inputtext';
import {ButtonModule} from 'primeng/button';

@Component({
  selector: 'tabela',
  imports: [
    CommonModule,
    TableModule,
    InputTextModule,
    ButtonModule
  ],
  templateUrl: './tabela.html',
  styleUrl: './tabela.css',
})
export class Tabela implements OnInit {
  @Input() entidades: any[] = [];
  @Input() colunas: ColunasTabela[] = [];
  @Input() dataKey!: string;
  @Input() rowHover: any;
  @Input() lazy: any;
  @Input() showCurrentPageReport: any;
  @Input() paginator: any;
  @Input() rows: number = 12;
  @Input() totalRecords!: number;
  @Input() selectionMode: any;
  @Input() styleClass: string = '';
  @Input() classLinha: string = '';
  @Input() globalFilterFields!: string[];
  @Input() exportHeader!: string;
  @Input() responsiveLayout!: string;
  @Output() onLazyLoad: EventEmitter<any> = new EventEmitter<any>();

  @ContentChild('pesquisar') pesquisarRef!: TemplateRef<any>;
  @ContentChild('acoes') acoesRef!: TemplateRef<any>;
  @ContentChild('ver') verRef!: TemplateRef<any>;

  private _selectionSelecionado!: any;
  @Output() selectionChange: EventEmitter<any> = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit(): void {
  }

  get selection(): any {
    return this._selectionSelecionado;
  }

  @Input() set selection(value: any) {
    if (this._selectionSelecionado === value)
      return;

    this._selectionSelecionado = value;
    this.selectionChange.emit(this._selectionSelecionado);
  }

  getValorDoCampo(value: any, coluna: ColunasTabela): any {
    const result = this.getNestedValue(value, coluna.field);
    if (coluna.transformer != null)
      return coluna.transformer(result, value);

    return result;
  }

  private getNestedValue(obj: any, path: string | undefined): any {
    if (!path) return '';
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }


}
