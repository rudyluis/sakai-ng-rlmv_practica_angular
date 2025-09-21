import { Component, EventEmitter, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-mi-componente06-hijo',
  standalone: true,
  imports: [ButtonModule],
  template: `
     <div style="background: #beeeff; padding: 20px;">
      <h3>Componente Hijo</h3>
      <p-button 
        label="Saludar al Padre" 
        icon="pi pi-smile" 
        styleClass="p-button-success mr-2" 
        (onClick)="enviarSaludo()">
      </p-button>
      
      <p-button 
        label="Despedirse" 
        icon="pi pi-times" 
        styleClass="p-button-danger" 
        (onClick)="enviarDespedida()">
      </p-button>
    </div>
  `,
  styleUrl: './mi-componente06-hijo.css',
})
export class MiComponente06Hijo {
  @Output() saludo = new EventEmitter<string>();
  @Output() despedida = new EventEmitter<string>();

  enviarSaludo() {
    this.saludo.emit('Hola desde tu hijo!');
  }

  enviarDespedida() {
    this.despedida.emit('Chau!');
  }
}
