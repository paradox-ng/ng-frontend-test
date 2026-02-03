import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PetsState } from './home.reducer';

export const selectPetsState = (state: { store: PetsState }) =>
  state.store;

export const selectPets = createSelector(
  selectPetsState,
  (state) => state.pets
);

export const selectUnsortedPets = createSelector(
  selectPetsState,
  (state) => state.unsortedPets
);

export const selectTotalPages = createSelector(
  selectPetsState,
  (state) => state.totalPages
);

export const selectCurrentPage = createSelector(
  selectPetsState,
  (state) => state.currentPage
);

export const selectPetsLoading = createSelector(
    selectPetsState,
    (state) => state.loading
  );

export const selectLoading = createSelector(
    selectPetsLoading,
    (petsLoading) => petsLoading
  );