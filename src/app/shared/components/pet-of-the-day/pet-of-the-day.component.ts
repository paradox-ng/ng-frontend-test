import { Component, inject, Input } from '@angular/core';
import { TranslatePipe } from "../../pipes/translate/translate.pipe";
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Pet } from '../../models/pet.model';
import { DetailDialogComponent } from '../detail-dialog/detail-dialog.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { PetsState } from '../../../home/home.reducer';
import { selectUnsortedPets } from '../../../home/home.selectors';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-pet-of-the-day',
  imports: [TranslatePipe, MatButtonModule, MatIconModule],
  templateUrl: './pet-of-the-day.component.html',
  styleUrl: './pet-of-the-day.component.scss'
})
export class PetOfTheDayComponent {
  pets$: Observable<Pet[]>;

  constructor(private store: Store<{store: PetsState;}>) {
    this.pets$ = this.store.select(selectUnsortedPets);
  }

  readonly detailDialog = inject(MatDialog);
  detailDialogRef!: MatDialogRef<DetailDialogComponent>;

  checkAndOpenPetOfTheDayDialog() {
    this.openPetOfTheDayDetailDialog(this.getPetOfTheDay());
  }

  openPetOfTheDayDetailDialog(petOfTheDay: Pet | null) {
    if (petOfTheDay) {
      this.detailDialogRef = this.detailDialog.open(DetailDialogComponent, {
        maxWidth: '648px',
        enterAnimationDuration: '200ms',
        exitAnimationDuration: '150ms',
        data: { pet: petOfTheDay },
      });
    }
  }

  getPetOfTheDay(): Pet | null {
    let unsortedPets: Pet[] = [];
    const subscription = this.pets$.subscribe(pets => {
      unsortedPets = pets;
    });
    subscription.unsubscribe();
    if (!unsortedPets || unsortedPets.length === 0) return null;
    /* 
    Use today's date and divide it (in miliseconds since 1/1/1970) by the total number of miliseconds in a day.
    This gets us the total number of days since 1/1/1970. 
    With this we have a simple number that goes up by 1 every day and doesn't change during the day.
    Get a pet Id by using the remainder of dividing this number with the total number of pets.
    It's simple but limited approach as it goes up by 1 every day in a consecutive way.
    */
    const today = new Date();
    const totalMilisecondsInADay = 86400000;
    const daysSinceUnixStartTimestamp = Math.floor(today.getTime() / totalMilisecondsInADay);
    const petOfTheDayPetId = daysSinceUnixStartTimestamp % unsortedPets.length;
    return unsortedPets[petOfTheDayPetId];
  }
}
