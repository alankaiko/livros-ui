import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Button} from 'primeng/button';

@Component({
  selector: 'botao',
  imports: [
    Button
  ],
  templateUrl: './botao.html',
  styleUrl: './botao.css',
})
export class Botao {
  @Input() label: string = '';
  @Input() disabled: boolean = false;
  @Input() severity: 'success';
  @Input() text: boolean = false;
  @Output() onClick = new EventEmitter<Event>();

  handleClick(event: Event) {
    this.onClick.emit(event);
  }
}
