import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  titulo = 'Bienvenido al Proyecto Angular 2';
  descripcion = 'Aplicación con Redux, Formularios Reactivos y Rutas';
}
