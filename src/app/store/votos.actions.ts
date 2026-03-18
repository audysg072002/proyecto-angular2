import { createAction, props } from '@ngrx/store';

export interface ItemVoto {
  id: number;
  nombre: string;
  votos: number;
}

// Action para agregar un elemento al listado
export const agregarItem = createAction(
  '[Votos] Agregar Item',
  props<{ nombre: string }>()
);

// Action para borrar un elemento del listado
export const borrarItem = createAction(
  '[Votos] Borrar Item',
  props<{ id: number }>()
);

// Action para voto a favor
export const votarFavor = createAction(
  '[Votos] Votar Favor',
  props<{ id: number }>()
);

// Action para voto negativo
export const votarNegativo = createAction(
  '[Votos] Votar Negativo',
  props<{ id: number }>()
);
