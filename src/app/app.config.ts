import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { petsReducer } from './home/home.reducer';
import { provideEffects } from '@ngrx/effects';
import { PetsEffects } from './home/home.effects';
import { provideHttpClient } from '@angular/common/http';
import { PetsService } from './shared/services/pets.service';
import { provideAnimations } from '@angular/platform-browser/animations';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(),
    provideStore({ store: petsReducer }),
    provideEffects([PetsEffects]),
    provideStoreDevtools({
      maxAge: 10,
      logOnly: false,
    }),
    PetsService,
  ],
};