import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MultiSelect} from 'primeng/multiselect';

@Component({
  selector: 'multi-select-campo',
  imports: [
    FormsModule,
    MultiSelect
  ],
  templateUrl: './multi-select-campo.html',
  styleUrl: './multi-select-campo.css',
})
export class MultiSelectCampo {
  @Input() labelText: string = '';
  @Input() placeholder: string = 'Selecione';
  @Input() options: any[] = [];
  @Input() valor: any[] = [];
  @Output() valorChange = new EventEmitter<any[]>();
  @Input() optionLabel: string = 'label';
  @Input() optionValue: string = 'value';
  @Input() disabled: boolean = false;
  @Input() display: string = 'chip';

  onValueChange(value: any[]) {
    this.valor = value;
    this.valorChange.emit(value);
  }
}
