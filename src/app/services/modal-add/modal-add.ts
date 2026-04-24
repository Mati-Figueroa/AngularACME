import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-modal-add',
  standalone: true,
  templateUrl: './modal-add.html',
  styleUrl: './modal-add.css'
})
export class ModalAdd {
  @Output() close = new EventEmitter<void>();

  ocultarModal() {
    this.close.emit();
  }
}