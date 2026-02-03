import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { PetsState } from './home.reducer';
import { loadPets, sortPets, changePage, resetPets } from './home.actions';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Pet } from '../shared/models/pet.model';
import { provideAnimations } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { PetCardComponent } from '../shared/components/pet-card/pet-card.component';
import { SearchBoxComponent } from '../shared/components/search-box/search-box.component';
import { SortingButtonsComponent } from '../shared/components/sorting-buttons/sorting-buttons.component';
import { PaginationButtonsComponent } from '../shared/components/pagination-buttons/pagination-buttons.component';
import { PetOfTheDayComponent } from '../shared/components/pet-of-the-day/pet-of-the-day.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let store: MockStore<PetsState>;
  let breakpointObserver: BreakpointObserver;

  const mockPets: Pet[] = [
    {
      id: '1',
      name: 'Jade',
      kind: 'dog',
      weight: 2741,
      height: 20,
      length: 35,
      photo_url: 'https://cdn2.thedogapi.com/images/rJH9KQoEX.gif',
      description: 'Bacon ipsum dolor amet ham pork belly cupim rump salami'
    },
    {
      id: '2',
      name: 'Stinky',
      kind: 'cat',
      weight: 6712,
      height: 25,
      length: 52,
      photo_url: 'https://cdn2.thecatapi.com/images/2lt.jpg',
      description: 'I shall purr myself to sleep pee in the shoe scratch at fleas',
      number_of_lives: 5
    },
  ];

  const initialState = {
    pets: mockPets,
    currentPage: 1,
    totalPages: 2,
    loading: false
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HomeComponent,
        PetCardComponent,
        SearchBoxComponent,
        SortingButtonsComponent,
        PaginationButtonsComponent,
        PetOfTheDayComponent
      ],
      providers: [
        provideMockStore({ initialState }),
        provideAnimations(),
        {
          provide: BreakpointObserver,
          useValue: {
            observe: () => of({ matches: false })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    breakpointObserver = TestBed.inject(BreakpointObserver);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize observables from store', () => {
    expect(component.pets$).toBeDefined();
    expect(component.currentPage$).toBeDefined();
    expect(component.totalPages$).toBeDefined();
  });

  it('should dispatch loadPets action on init', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    component.ngOnInit();
    expect(dispatchSpy).toHaveBeenCalledWith(loadPets());
  });

  it('should sort pets and clear search', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    const sortOrder = 'by_name_asc';
    component.sortPets(sortOrder);
    expect(dispatchSpy).toHaveBeenCalledWith(sortPets({ sortOrder }));
    expect(component.searchQuery).toBe('');
  });

  it('should search pets by name', fakeAsync(() => {
    component.searchQuery = 'Jade';
    component.searchPets();
    tick();
    component.filteredPets$.subscribe(filteredPets => {
      expect(filteredPets.length).toBe(1);
      expect(filteredPets[0].name).toBe('Jade');
    });
  }));

  it('should clear search', () => {
    component.searchQuery = 'test';
    component.clearSearch();
    expect(component.searchQuery).toBe('');
  });

  it('should dispatch resetPets action', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    component.resetPets();
    expect(dispatchSpy).toHaveBeenCalledWith(resetPets());
  });

  it('should handle next page navigation', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    spyOn(store, 'select').and.returnValue(of(1));
    component.nextPage();
    expect(dispatchSpy).toHaveBeenCalledWith(changePage({ page: 2 }));
  });

  it('should handle previous page navigation', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    spyOn(store, 'select').and.returnValue(of(2));
    component.previousPage();
    expect(dispatchSpy).toHaveBeenCalledWith(changePage({ page: 1 }));
  });
});
