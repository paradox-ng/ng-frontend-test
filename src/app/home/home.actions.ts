import { createAction, props } from '@ngrx/store';
import { Pet } from '../shared/models/pet.model';
import { PetSortOptions } from '../shared/contstants/constants.helper';

export const loadPets = createAction('[Pets] Load Pets');

export const loadPetsSuccess = createAction(
  '[Pets] Load Pets Success',
  props<{ pets: Pet[] }>()
);

export const loadPetsFailure = createAction(
  '[Pets] Load Pets Failed'
);

export const sortPets = createAction(
  '[Pets] Sort Pets',
  props<{ sortOrder: PetSortOptions }>()
);

export const changePage = createAction(
  '[Pets] Change Page',
  props<{ page: number }>()
);

export const resetPets = createAction('[Pets] Reset Pets');
