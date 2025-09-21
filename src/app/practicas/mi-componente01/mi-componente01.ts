import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mi-componente01',
  imports: [FormsModule],
  templateUrl: './mi-componente01.html',
  styleUrl: './mi-componente01.css'
})
export class MiComponente01 {
  public titulo = 'Mi Componente 01';
  public nombre='Rudy';  
  public deshabilitar = true;
  public inputMessage='';
  public inputNombre='';
  constructor() {
    console.log('MiComponente01 constructor');

    setTimeout(() => {
      this.deshabilitar = false;
    }, 5000);
  }

   clickSaludar():void {
      console.log(`Hola ${this.nombre}`);
    }

    eventoInput(event:Event):void {
      const inputEvent = event as InputEvent;
      console.log(`Entro input...`, inputEvent.data);
      this.inputMessage+=inputEvent.data; 
    }

}
