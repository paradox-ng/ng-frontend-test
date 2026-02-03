import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { PetsService } from '../shared/services/pets.service';
import {
  loadPets,
  loadPetsFailure,
  loadPetsSuccess
} from './home.actions';

@Injectable()
export class PetsEffects {
  private actions$ = inject(Actions);
  private petsService = inject(PetsService);

  loadPets$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadPets),
      mergeMap(() =>
        this.petsService.getPets().pipe(
          map(( pets ) =>
            loadPetsSuccess({ pets })
          ),
          catchError(() => of(loadPetsFailure()))
        )
      )
    )
  );
}
