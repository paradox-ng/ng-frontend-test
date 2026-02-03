import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { PetsState } from '../../../home/home.reducer';
import { Store } from '@ngrx/store';
import { selectLoading } from '../../../home/home.selectors';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { fadeInAnim } from '../../animations';

@Component({
  selector: 'app-loading-spinner',
  imports: [CommonModule, MatProgressSpinnerModule],
  templateUrl: './loading-spinner.component.html',
  styleUrl: './loading-spinner.component.scss',
  animations: [fadeInAnim],
})
export class LoadingSpinnerComponent {
  loading$: Observable<boolean>;

  constructor(private store: Store<{ store: PetsState }>) {
    this.loading$ = this.store.select(selectLoading);
  }
}
