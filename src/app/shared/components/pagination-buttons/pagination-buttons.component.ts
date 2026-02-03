import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { PetsState } from '../../../home/home.reducer';
import {
  NEXT_PAGE_VALUE,
  PREVIOUS_PAGE_VALUE,
  PaginationDirectionOptions
} from '../../contstants/constants.helper';
import { TranslatePipe } from "../../pipes/translate/translate.pipe";


@Component({
  selector: 'app-pagination-buttons',
  imports: [CommonModule, MatButtonModule, MatIconModule, TranslatePipe],
  templateUrl: './pagination-buttons.component.html',
  styleUrl: './pagination-buttons.component.scss',
})
export class PaginationButtonsComponent {
  NEXT_PAGE_VALUE = NEXT_PAGE_VALUE;
  PREVIOUS_PAGE_VALUE = PREVIOUS_PAGE_VALUE;
  @Input() currentPage: number;
  @Output() pageChange = new EventEmitter<PaginationDirectionOptions>();
  totalPages$: Observable<number>;

  constructor(private store: Store<{ store: PetsState; }>) {
    this.currentPage = 1;
    this.totalPages$ = this.store.select(
      (state) => state.store.totalPages
    );
  }

  pageChangedEmitter(
    direction: PaginationDirectionOptions
  ) {
    this.pageChange.emit(direction);
  }
}
