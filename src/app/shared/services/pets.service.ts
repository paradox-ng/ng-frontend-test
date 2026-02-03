import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, switchMap } from 'rxjs';
import { Pet } from '../models/pet.model';
import {
  PET_IMAGE_PLACEHOLDER_URL,
  DESCRIPTION_PLACEHOLDER,
  PET_API_BASE_URL,
} from '../contstants/constants.helper';

@Injectable({
  providedIn: 'root',
})
export class PetsService {
  constructor(private http: HttpClient) {}

  getPets(): Observable<Pet[]> {
    return this.http.get<Pet[]>(PET_API_BASE_URL + `/pets`).pipe(
      switchMap((response: Pet[]) => {
        const pets: Pet[] = response.map((pet: Pet) => {
          return {
            id: pet.id,
            name: pet.name,
            kind: pet.kind,
            weight: pet.weight,
            height: pet.height,
            length: pet.length,
            photo_url: pet.photo_url ? this.checkAndFixImageUrl(pet.photo_url) : PET_IMAGE_PLACEHOLDER_URL,
            description: pet.description ?? DESCRIPTION_PLACEHOLDER,
            number_of_lives: pet.number_of_lives,
          };
        });
        return of(pets);
      })
    );
  }

  checkAndFixImageUrl(imageUrl: string): string {
  /* 
  One of the pictures of the /pets endpoint returns an image with a ".jp" instead of ".jpg".
  The image exists but it simply has the wrong extension.
  I made this simple function to fix it.
  */
    return imageUrl.toLowerCase().endsWith('.jp') ? imageUrl.slice(0, -3) + '.jpg' : imageUrl;
  }
}
