import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
  OnDestroy,
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Pet } from '../../models/pet.model';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';
import { selectLoading } from '../../../home/home.selectors';
import { CommonModule } from '@angular/common';
import { fadeInAnim } from '../../animations';
import { DetailDialogComponent } from '../detail-dialog/detail-dialog.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { KIND_DOG, KIND_CAT } from '../../contstants/constants.helper';
import { PetsState } from '../../../home/home.reducer';
import { ParseWeightPipe } from '../../pipes/parse-weight/parse-weight.pipe';
import { ParseCentimetersPipe } from '../../pipes/parse-centimeters/parse-centimeters.pipe';
import { TranslatePipe } from "../../pipes/translate/translate.pipe";

@Component({
  selector: 'app-pet-card',
  imports: [CommonModule, MatCardModule, MatButtonModule, ParseWeightPipe, ParseCentimetersPipe, TranslatePipe],
  templateUrl: './pet-card.component.html',
  styleUrl: './pet-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [fadeInAnim],
})
export class PetCardComponent implements OnDestroy {
  readonly KIND_DOG = KIND_DOG;
  readonly KIND_CAT = KIND_CAT;
  @Input() pet!: Pet;
  isLoading$: Observable<boolean>;
  isLoadingSubscription!: Subscription;
  readonly detailDialog = inject(MatDialog);
  detailDialogRef!: MatDialogRef<DetailDialogComponent>;

  constructor(
    private store: Store<{
      store: PetsState;
    }>
  ) {
    this.isLoading$ = this.store.select(selectLoading);
  }

  openDetailDialog() {
    this.isLoadingSubscription = this.isLoading$.subscribe((isLoading) => {
      if (!isLoading) {
        this.detailDialogRef = this.detailDialog.open(DetailDialogComponent, {
          maxWidth: '648px',
          enterAnimationDuration: '200ms',
          exitAnimationDuration: '150ms',
          data: { pet: this.pet },
        });

        this.detailDialogRef.afterClosed().subscribe(() => {
          if (this.isLoadingSubscription) {
            this.isLoadingSubscription.unsubscribe();
          }
        });
      }
    });
  }

  ngOnDestroy() {
    if (this.isLoadingSubscription) {
      this.isLoadingSubscription.unsubscribe();
    }
  }
}
