import { Pet } from "../models/pet.model";

// API
export const PET_API_BASE_URL: string = 'https://my-json-server.typicode.com/Feverup/fever_pets_data';

// LOCALIZATION CONFIG
export const AVAILABLE_LANGUAGES = {'ENGLISH': 'en', 'SPANISH': 'es', 'CATALAN': 'cat'};
export const DEFAULT_LANGUAGE = AVAILABLE_LANGUAGES.ENGLISH;

// PLACEHOLDER
export const DESCRIPTION_PLACEHOLDER: string = 'No description provided'
export const PET_IMAGE_PLACEHOLDER_URL: string =
  'assets/images/pet_image_placeholder.webp';

// HELPER CONSTANTS
export const PAGINATION_DEFAULT_ELEMENTS_PER_PAGE: number = 8;
export const NEXT_PAGE_VALUE: string = 'next';
export const PREVIOUS_PAGE_VALUE: string = 'previous';
export const KIND_DOG: string = 'dog';
export const KIND_CAT: string = 'cat';
export const HEALTH_INDICATOR_VERY_HEALTHY: string = 'very_healthy';
export const HEALTH_INDICATOR_HEALTHY: string = 'healthy';
export const HEALTH_INDICATOR_UNHEALTHY: string = 'unhealthy';
export const NONE_SORTING: string = 'by_none';
export const WEIGHT_ASC_SORTING: string = 'by_wght_asc';
export const WEIGHT_DESC_SORTING: string = 'by_wght_desc';
export const HEIGHT_ASC_SORTING: string = 'by_hght_asc';
export const HEIGHT_DESC_SORTING: string = 'by_hght_desc';
export const LENGTH_ASC_SORTING: string = 'by_lngth_asc';
export const LENGTH_DESC_SORTING: string = 'by_lngth_desc';
export const NAME_ASC_SORTING: string = 'by_name_asc';
export const NAME_DESC_SORTING: string = 'by_name_desc';
export const KIND_DOG_SORTING: string = 'by_dog';
export const KIND_CAT_SORTING: string = 'by_cat';

// TYPES
export type PetSortOptions = 
  typeof NONE_SORTING | 
  typeof HEIGHT_ASC_SORTING | 
  typeof HEIGHT_DESC_SORTING | 
  typeof WEIGHT_ASC_SORTING | 
  typeof WEIGHT_DESC_SORTING | 
  typeof LENGTH_ASC_SORTING | 
  typeof LENGTH_DESC_SORTING | 
  typeof NAME_ASC_SORTING | 
  typeof NAME_DESC_SORTING | 
  typeof KIND_DOG_SORTING | 
  typeof KIND_CAT_SORTING;

export type PetSortByWeightOptions =
  typeof WEIGHT_ASC_SORTING | 
  typeof WEIGHT_DESC_SORTING;

export type PetSortByHeightOptions =
  typeof HEIGHT_ASC_SORTING | 
  typeof HEIGHT_DESC_SORTING;

export type PetSortByLengthOptions =
  typeof LENGTH_ASC_SORTING |
  typeof LENGTH_DESC_SORTING;

export type PetSortByNameOptions =
  typeof NAME_ASC_SORTING |
  typeof NAME_DESC_SORTING;

export type PetSortByKindOptions =
  typeof KIND_DOG_SORTING |
  typeof KIND_CAT_SORTING;

export type PaginationDirectionOptions =
  typeof NEXT_PAGE_VALUE | 
  typeof PREVIOUS_PAGE_VALUE;


// HELPER FUNCTIONS
export function getPetHealthStatus (pet: Pet): 
  typeof HEALTH_INDICATOR_VERY_HEALTHY | 
  typeof HEALTH_INDICATOR_HEALTHY | 
  typeof HEALTH_INDICATOR_UNHEALTHY {
    if (pet.kind === KIND_CAT && pet.number_of_lives && pet.number_of_lives <= 1) {
      return HEALTH_INDICATOR_UNHEALTHY;
    }
    const healthCalculation = pet.weight / (pet.height * pet.length);
    if (healthCalculation < 2 || healthCalculation > 5) return HEALTH_INDICATOR_UNHEALTHY;
    else if (healthCalculation >= 3 || healthCalculation <= 5) return HEALTH_INDICATOR_HEALTHY;
    else if (healthCalculation >= 2 || healthCalculation <= 3) return HEALTH_INDICATOR_VERY_HEALTHY;
    return '';
  }

