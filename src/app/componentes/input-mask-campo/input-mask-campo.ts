import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {InputMask} from 'primeng/inputmask';

@Component({
  selector: 'input-mask-campo',
  imports: [
    FormsModule,
    InputMask
  ],
  templateUrl: './input-mask-campo.html',
  styleUrl: './input-mask-campo.css',
})
export class InputMaskCampo {
  @Input() labelText: string = '';
  @Input() placeholder: string = '';
  @Input() valor: any = '';
  @Output() valorChange = new EventEmitter<any>();
  @Input() readonly: boolean = false;
  @Input() disabled: boolean = false;
  @Input() mask: string = '';
  @Input() slotChar: string = '_';
  @Input() autoClear: boolean = true;

  onValueChange(value: any) {
    this.valor = value;
    this.valorChange.emit(value);
  }
}
