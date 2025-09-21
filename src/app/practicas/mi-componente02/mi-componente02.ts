import { Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-mi-componente02',
  imports: [],
  templateUrl: './mi-componente02.html',
  styleUrl: './mi-componente02.css'
})
export class MiComponente02 implements OnChanges, OnInit , DoCheck, OnDestroy{
  public titulo;
  public nombre:String;
  public edad: Number;
  public esCasado: Boolean;
  public fechaNac: Date;
  public comodin:any;
  public frutas: Array<String>;
  constructor() {
    this.titulo = 'Mi Componente 02';
    this.nombre = 'Rudy';
    this.edad = 25;
    this.esCasado = true;
    this.fechaNac = new Date();
    this.comodin = 100;
    this.frutas = ['Manzana', 'Naranja', 'Limón'];
  } 

  // otras funciones del ciclo de vida
  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges', changes);
    //monitorear cambios complejos en las propiedades @Input
  }
  ngOnInit(): void {
    console.log('ngOnInit');
    //obtener datos de un servicio o API
  }
  ngDoCheck(): void {
    console.log('ngDoCheck');
    //operaciones que quiero monitorear sencillas
  }
  ngOnDestroy(): void {
    console.log('ngOnDestroy');
    //limpiar recursos
  }
}
