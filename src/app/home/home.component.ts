import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { BehaviorSubject, combineLatest, map, Observable, take } from 'rxjs';
import { Pet } from '../shared/models/pet.model';
import { Store } from '@ngrx/store';
import {
  changePage,
  loadPets,
  resetPets,
  sortPets,
} from './home.actions';
import { PetsState } from './home.reducer';
import { selectCurrentPage, selectPets, selectTotalPages } from './home.selectors';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import {
  NEXT_PAGE_VALUE,
  PREVIOUS_PAGE_VALUE,
  PaginationDirectionOptions,
  PetSortOptions,
} from '../shared/contstants/constants.helper';
import { MatGridListModule } from '@angular/material/grid-list';
import { PetCardComponent } from '../shared/components/pet-card/pet-card.component';
import { SearchBoxComponent } from '../shared/components/search-box/search-box.component';
import { SortingButtonsComponent } from '../shared/components/sorting-buttons/sorting-buttons.component';
import { PaginationButtonsComponent } from '../shared/components/pagination-buttons/pagination-buttons.component';
import { TranslatePipe } from "../shared/pipes/translate/translate.pipe";
import { PetOfTheDayComponent } from "../shared/components/pet-of-the-day/pet-of-the-day.component";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  imports: [
    AsyncPipe,
    CommonModule,
    PetCardComponent,
    SearchBoxComponent,
    SortingButtonsComponent,
    PaginationButtonsComponent,
    MatGridListModule,
    TranslatePipe,
    PetOfTheDayComponent
],
})
export class HomeComponent implements OnInit {
  pets$: Observable<Pet[]>;
  filteredPets$: Observable<Pet[]>;
  currentPage$: Observable<number>;
  totalPages$: Observable<number>;

  private searchQuerySubject = new BehaviorSubject<string>('');
  searchQuery = '';

  private gridColsBreakpointObserver = inject(BreakpointObserver);
  gridColsHeader$ = this.gridColsBreakpointObserver
  .observe([
    Breakpoints.Handset,
    Breakpoints.HandsetLandscape,
  ])
  .pipe(
    map(({ matches }) => {
      return matches ? 3 : 1;
    })
  );
  gridCols$ = this.gridColsBreakpointObserver
  .observe([
    Breakpoints.Handset,
    Breakpoints.HandsetLandscape,
  ])
  .pipe(
    map(({ matches }) => {
      return matches ? 2 : 1;
    })
  );

  constructor(private store: Store<{ store: PetsState; }>) {
    this.pets$ = this.store.select(selectPets);
    this.currentPage$ = this.store.select(selectCurrentPage);
    this.totalPages$ = this.store.select(selectTotalPages);

    this.filteredPets$ = combineLatest([
      this.pets$,
      this.searchQuerySubject.asObservable(),
    ]).pipe(
      map(([pets, searchQuery]) =>
        pets.filter((pet) =>
          pet.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    );
  }

  ngOnInit() {
    this.loadPets();
  }

  loadPets() {
    this.store.dispatch(loadPets());
  }

  sortPets(sortOrder: PetSortOptions) {
    this.clearSearch();
    this.store.dispatch(sortPets({ sortOrder }));
  }

  nextPage() {
    combineLatest([this.currentPage$, this.totalPages$]).pipe(take(1))
      .subscribe(([currentPage, totalPages]) => {
        if (currentPage < totalPages) {
          this.store.dispatch(changePage({ page: currentPage + 1 }));
          this.clearSearch();
        }
      });
  }

  previousPage() {
    this.currentPage$.pipe(take(1))
      .subscribe(currentPage => {
        if (currentPage > 1) {
          this.store.dispatch(changePage({ page: currentPage - 1 }));
          this.clearSearch();
        }
      });
  }

  pageChanged(direction: PaginationDirectionOptions) {
    if (direction === NEXT_PAGE_VALUE) this.nextPage();
    else if (direction === PREVIOUS_PAGE_VALUE) this.previousPage();
  }

  resetPets() {
    this.store.dispatch(resetPets());
  }

  searchPets() {
    this.searchQuerySubject.next(this.searchQuery);
  }

  clearSearch() {
    this.searchQuery = '';
    this.searchQuerySubject.next('');
  }
}
