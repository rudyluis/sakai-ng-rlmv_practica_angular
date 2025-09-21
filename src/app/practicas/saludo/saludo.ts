import { Component, OnDestroy, OnInit } from '@angular/core';
@Component({
  selector: 'app-saludo',
  imports: [],
  //templateUrl: './saludo.html',
  //styleUrl: './saludo.css'
  template: `
    <div>
      <h2>Componente Saludo</h2>
    </div>
    <h1>Hola Mundo</h1>
  `,
  styles: [`
    h1 {
      color: red;
    }
    h2 {
      color: blue;
    }
    div {
      background: yellow;
    }
  `]
})
export class Saludo implements OnInit, OnDestroy {
  constructor() {
    console.log('Componente Saludo > constructor()');
  }

  ngOnInit(): void {
    console.log('Componente Saludo > ngOnInit()');
  }

  ngOnDestroy(): void {
    console.log('Componente Saludo > ngOnDestroy()');
  }
}
