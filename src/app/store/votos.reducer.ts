import { createReducer, on } from '@ngrx/store';
import { ItemVoto, agregarItem, borrarItem, votarFavor, votarNegativo } from './votos.actions';

export interface VotosState {
  items: ItemVoto[];
  nextId: number;
}

export const initialState: VotosState = {
  items: [
    { id: 1, nombre: 'Angular', votos: 0 },
    { id: 2, nombre: 'React', votos: 0 },
    { id: 3, nombre: 'Vue', votos: 0 }
  ],
  nextId: 4
};

export const votosReducer = createReducer(
  initialState,

  // Reducer para agregar un item
  on(agregarItem, (state, { nombre }) => ({
    ...state,
    items: [...state.items, { id: state.nextId, nombre, votos: 0 }],
    nextId: state.nextId + 1
  })),

  // Reducer para borrar un item
  on(borrarItem, (state, { id }) => ({
    ...state,
    items: state.items.filter(item => item.id !== id)
  })),

  // Reducer para voto a favor
  on(votarFavor, (state, { id }) => ({
    ...state,
    items: state.items.map(item =>
      item.id === id ? { ...item, votos: item.votos + 1 } : item
    )
  })),

  // Reducer para voto negativo
  on(votarNegativo, (state, { id }) => ({
    ...state,
    items: state.items.map(item =>
      item.id === id ? { ...item, votos: item.votos - 1 } : item
    )
  }))
);
