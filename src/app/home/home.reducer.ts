import { createReducer, on } from '@ngrx/store';
import { Pet } from '../shared/models/pet.model';
import {
  loadPetsSuccess,
  resetPets,
  loadPetsFailure,
  loadPets,
  sortPets,
  changePage,
} from './home.actions';
import {
  NONE_SORTING,
  HEIGHT_ASC_SORTING,
  HEIGHT_DESC_SORTING,
  KIND_CAT_SORTING,
  KIND_DOG_SORTING,
  LENGTH_ASC_SORTING,
  LENGTH_DESC_SORTING,
  NAME_ASC_SORTING,
  NAME_DESC_SORTING,
  WEIGHT_ASC_SORTING,
  WEIGHT_DESC_SORTING,
  PetSortOptions,
  PetSortByWeightOptions,
  PetSortByHeightOptions,
  PetSortByKindOptions,
  PetSortByLengthOptions,
  PetSortByNameOptions,
  KIND_CAT,
  KIND_DOG,
  PAGINATION_DEFAULT_ELEMENTS_PER_PAGE
} from '../shared/contstants/constants.helper';

export interface PetsState {
  pets: Pet[];
  totalPages: number;
  currentPage: number;
  loading: boolean;
  unsortedPets: Pet[];
  sortOrder: PetSortOptions
}

export const initialPetsState: PetsState = {
  pets: [],
  totalPages: 1,
  currentPage: 1,
  loading: false,
  unsortedPets: [],
  sortOrder: NONE_SORTING,
};

export const petsReducer = createReducer(
  initialPetsState,
  on(loadPets, (state) => ({
    ...state,
    loading: true,
  })),

  on(loadPetsSuccess, (state, { pets }) => {
    const paginatedPets = pets.slice(0, PAGINATION_DEFAULT_ELEMENTS_PER_PAGE);
    return {
      ...state,
      pets: paginatedPets,
      totalPages: Math.ceil(pets.length / PAGINATION_DEFAULT_ELEMENTS_PER_PAGE),
      currentPage: 1,
      loading: false,
      unsortedPets: pets,
    };
  }),

  on(loadPetsFailure, (state) => ({
    ...state,         
    loading: false,
  })),

  on(resetPets, (state) => ({
    ...state,
    ...initialPetsState,
  })),

  on(changePage, (state, { page }) => {
    const validatedLastPage = Math.min(page, state.totalPages);
    const pageFirstElementIndex = (validatedLastPage - 1) * PAGINATION_DEFAULT_ELEMENTS_PER_PAGE;
    const pageLastElementIndex = pageFirstElementIndex + PAGINATION_DEFAULT_ELEMENTS_PER_PAGE;
    let paginatedPets: Pet[] = [];
    if (state.sortOrder === NONE_SORTING) {
      paginatedPets = [...state.unsortedPets].slice(pageFirstElementIndex, pageLastElementIndex);
    } else {
      paginatedPets = petsSortingControl([...state.unsortedPets], state.sortOrder).slice(pageFirstElementIndex, pageLastElementIndex);
    }
    return {
      ...state,
      currentPage: validatedLastPage,
      pets: paginatedPets,
    };
  }),

  on(sortPets, (state, { sortOrder }) => {
    const sortedPets = petsSortingControl([...state.unsortedPets], sortOrder);
    const totalPages = Math.ceil(sortedPets.length / PAGINATION_DEFAULT_ELEMENTS_PER_PAGE);
    const pageFirstElementIndex = 0;
    const pageLastElementIndex = PAGINATION_DEFAULT_ELEMENTS_PER_PAGE;
    const paginatedSortedPets = sortedPets.slice(pageFirstElementIndex, pageLastElementIndex);
    return {
      ...state,
      pets: paginatedSortedPets,
      totalPages,
      currentPage: 1,
      sortOrder,
    };
  })
);

const petsSortingControl = (pets: Pet[], sortOrder: PetSortOptions): Pet[] => {
  const sortedPets = [...pets];
  switch (sortOrder) {
    case NONE_SORTING:
      return sortedPets;

    case WEIGHT_ASC_SORTING:
      return sortedPets.sort((a, b) => sortByWeight(WEIGHT_ASC_SORTING, a, b));

    case WEIGHT_DESC_SORTING:
      return sortedPets.sort((a, b) => sortByWeight(WEIGHT_DESC_SORTING, a, b));

    case HEIGHT_ASC_SORTING:
      return sortedPets.sort((a, b) => sortByHeight(HEIGHT_ASC_SORTING, a, b));

    case HEIGHT_DESC_SORTING:
      return sortedPets.sort((a, b) => sortByHeight(HEIGHT_DESC_SORTING, a, b));

    case LENGTH_ASC_SORTING:
      return sortedPets.sort((a, b) => sortByLength(LENGTH_ASC_SORTING, a, b));

    case LENGTH_DESC_SORTING:
      return sortedPets.sort((a, b) => sortByLength(LENGTH_DESC_SORTING, a, b));

    case NAME_ASC_SORTING:
      return sortedPets.sort((a, b) => sortByName(NAME_ASC_SORTING, a, b));

    case NAME_DESC_SORTING:
      return sortedPets.sort((a, b) => sortByName(NAME_DESC_SORTING, a, b));

    case KIND_CAT_SORTING:
      return sortedPets.sort((a, b) => sortByKind(KIND_CAT_SORTING, a, b));

    case KIND_DOG_SORTING:
      return sortedPets.sort((a, b) => sortByKind(KIND_DOG_SORTING, a, b));
    default:
      return sortedPets;
  }
}

const sortByWeight = (
  sortOption: PetSortByWeightOptions, a: Pet, b: Pet): number => {
  if (sortOption === WEIGHT_ASC_SORTING) {
    return a.weight - b.weight;
  } else {
    return b.weight - a.weight;
  }
};

const sortByHeight = (
  sortOption: PetSortByHeightOptions, a: Pet, b: Pet): number => {
  if (sortOption === HEIGHT_ASC_SORTING) {
    return a.height - b.height;
  } else {
    return b.height - a.height;
  }
};

const sortByLength = (
  sortOption: PetSortByLengthOptions, a: Pet, b: Pet): number => {
  if (sortOption === LENGTH_ASC_SORTING) {
    return a.length - b.length;
  } else {
    return b.length - a.length;
  }
};

const sortByName = (
  sortOption: PetSortByNameOptions, a: Pet, b: Pet): number => {
  const namePetA = a.name.toLowerCase();
  const namePetB = b.name.toLowerCase();
  if (sortOption === NAME_ASC_SORTING) {
    return namePetA.localeCompare(namePetB);
  } else {
    return namePetB.localeCompare(namePetA);
  }
};

const sortByKind = (
  sortOption: PetSortByKindOptions, a: Pet, b: Pet): number => {
  if (sortOption === KIND_CAT_SORTING) {
    if (a.kind === KIND_CAT && b.kind !== KIND_CAT) return -1;
    if (a.kind !== KIND_CAT && b.kind === KIND_CAT) return 1;
    return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  } else {
    if (a.kind === KIND_DOG && b.kind !== KIND_DOG) return -1;
    if (a.kind !== KIND_DOG && b.kind === KIND_DOG) return 1;
    return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  }
};
