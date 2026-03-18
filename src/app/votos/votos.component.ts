import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ItemVoto, agregarItem, borrarItem, votarFavor, votarNegativo } from '../store/votos.actions';
import { selectItems } from '../store/votos.selectors';

@Component({
  selector: 'app-votos',
  templateUrl: './votos.component.html',
  styleUrls: ['./votos.component.css']
})
export class VotosComponent implements OnInit {

  items$!: Observable<ItemVoto[]>;

  constructor(private store: Store) {}

  ngOnInit(): void {
    // Selecciona los items del store Redux
    this.items$ = this.store.select(selectItems);
  }

  // Recibe el evento @Output del componente hijo formulario
  onNuevoItem(nombre: string): void {
    this.store.dispatch(agregarItem({ nombre }));
  }

  // Despacha action de voto a favor
  votar(id: number): void {
    this.store.dispatch(votarFavor({ id }));
  }

  // Despacha action de voto negativo
  votarNeg(id: number): void {
    this.store.dispatch(votarNegativo({ id }));
  }

  // Despacha action de borrar
  borrar(id: number): void {
    this.store.dispatch(borrarItem({ id }));
  }
}
