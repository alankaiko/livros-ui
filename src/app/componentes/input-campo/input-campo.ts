import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {InputText} from 'primeng/inputtext';

@Component({
  selector: 'input-campo',
  imports: [
    FormsModule,
    InputText
  ],
  templateUrl: './input-campo.html',
  styleUrl: './input-campo.css',
})
export class InputCampo {
  @Input() labelText: string = '';
  @Input() placeholder: string = '';
  @Input() valor: any = '';
  @Output() valorChange = new EventEmitter<any>();
  @Input() readonly: boolean = false;
  @Input() disabled: boolean = false;
  @Input() type: string = 'text';

  onValueChange(value: any) {
    this.valor = value;
    this.valorChange.emit(value);
  }
}
