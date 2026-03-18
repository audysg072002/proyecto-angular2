import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

// Validación personalizada y parametrizable: mínimo de caracteres configurable
export function minimoCaracteres(minimo: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value && control.value.trim().length < minimo) {
      return { minimoCaracteres: { requerido: minimo, actual: control.value.trim().length } };
    }
    return null;
  };
}

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent implements OnInit {

  // @Output con EventEmitter — emite el nombre al componente padre
  @Output() nuevoItem = new EventEmitter<string>();

  formulario!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // FormBuilder configura el FormGroup con 2 campos y validaciones
    this.formulario = this.fb.group({
      nombre: [
        '',
        [
          Validators.required,
          minimoCaracteres(3)  // validación personalizada y parametrizable
        ]
      ],
      descripcion: [
        '',
        [Validators.required]
      ]
    });
  }

  // Vincula controles del formGroup a inputs en el HTML
  get nombre() { return this.formulario.get('nombre'); }
  get descripcion() { return this.formulario.get('descripcion'); }

  enviar(): void {
    if (this.formulario.valid) {
      // Emite el evento al componente padre con EventEmitter
      this.nuevoItem.emit(this.formulario.value.nombre);
      this.formulario.reset();
    } else {
      this.formulario.markAllAsTouched();
    }
  }
}
