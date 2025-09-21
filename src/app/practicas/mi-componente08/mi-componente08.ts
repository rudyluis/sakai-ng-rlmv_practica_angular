import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-mi-componente08',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonModule],
  template: `
    <div class="p-4">
      <h2>Mi Componente 08 - Navegación</h2>
      <p>Ejemplos de navegación con <b>Router</b>:</p>

      <div class="flex flex-column gap-3">
        <!-- RouterLink directo -->
        <a pButton 
           label="Ir a Componente 01 (Declarativo)" 
           icon="pi pi-arrow-right" 
           routerLink="/mis-componentes/componente1">
        </a>

        <!-- Router.navigate -->
        <button pButton 
                label="Ir a Componente 01 (Programático)" 
                icon="pi pi-send" 
                class="p-button-success"
                (click)="navigateToComponente01()">
        </button>

        <button pButton 
                label="Ir a Componente 02 (navigateByUrl)" 
                icon="pi pi-external-link" 
                class="p-button-info"
                (click)="navigateToComponente02()">
        </button>

        <button pButton 
                label="Ir a Componente 09 (Path Params)" 
                icon="pi pi-users" 
                class="p-button-warning"
                (click)="redirectToComponente09()">
        </button>

        <button pButton 
                label="Ir a Componente 10 (Query Params)" 
                icon="pi pi-sliders-h" 
                class="p-button-help"
                (click)="redirectToComponente10()">
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./mi-componente08.css'],
})
export class MiComponente08 {
  private readonly _router = inject(Router);

  navigateToComponente01(): void {
    this._router.navigate(['/mis-componentes/componente1']);
  }

  navigateToComponente02(): void {
    this._router.navigateByUrl('/mis-componentes/componente2');
  }

  redirectToComponente09(): void {
    // PATH PARAMS
    this._router.navigate(['/mis-componentes/componente9', 'Rudy', 20]);
  }

  redirectToComponente10(): void {
    // QUERY PARAMS
    this._router.navigate(['/mis-componentes/componente10'], {
      queryParams: { param_nombre: 'Luis', param_edad: 25 },
    });
  }
}
