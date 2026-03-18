import { createSelector, createFeatureSelector } from '@ngrx/store';
import { VotosState } from './votos.reducer';

export const selectVotosState = createFeatureSelector<VotosState>('votos');

export const selectItems = createSelector(
  selectVotosState,
  (state: VotosState) => state.items
);
