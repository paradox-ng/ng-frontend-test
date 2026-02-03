import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetOfTheDayComponent } from './pet-of-the-day.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { PetsState } from '../../../home/home.reducer';
import { MatDialog } from '@angular/material/dialog';
import { DetailDialogComponent } from '../detail-dialog/detail-dialog.component';
import { selectUnsortedPets } from '../../../home/home.selectors';
import { Pet } from '../../models/pet.model';

describe('PetOfTheDayComponent', () => {
  let component: PetOfTheDayComponent;
  let fixture: ComponentFixture<PetOfTheDayComponent>;
  let store: MockStore<PetsState>;
  let mockDialog: jasmine.SpyObj<MatDialog>;

  const mockPets: Pet[] = [
    {
      id: '1',
      name: 'Jade',
      kind: 'dog',
      weight: 2741,
      height: 20,
      length: 35,
      photo_url: 'https://cdn2.thedogapi.com/images/rJH9KQoEX.gif',
      description: 'Test description'
    },
    {
      id: '2',
      name: 'Stinky',
      kind: 'cat',
      weight: 6712,
      height: 25,
      length: 52,
      photo_url: 'https://cdn2.thecatapi.com/images/2lt.jpg',
      description: 'Another description',
      number_of_lives: 5
    }
  ];

  beforeEach(async () => {
    mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    await TestBed.configureTestingModule({
      imports: [PetOfTheDayComponent],
      providers: [
        provideMockStore({
          selectors: [
            { selector: selectUnsortedPets, value: mockPets }
          ]
        }),
        { provide: MatDialog, useValue: mockDialog }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(PetOfTheDayComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize pets$ observable', () => {
    expect(component.pets$).toBeDefined();
  });

  it('should get pets from store', () => {
    component.pets$.subscribe(pets => {
      expect(pets).toEqual(mockPets);
      expect(pets.length).toBe(2);
    });
  });

  it('should open dialog with pet of the day', () => {
    const mockPetOfTheDay = mockPets[0];
    spyOn(component, 'getPetOfTheDay').and.returnValue(mockPetOfTheDay);
    component.checkAndOpenPetOfTheDayDialog();
    expect(mockDialog.open).toHaveBeenCalledWith(DetailDialogComponent, {
      maxWidth: '648px',
      enterAnimationDuration: '200ms',
      exitAnimationDuration: '150ms',
      data: { pet: mockPetOfTheDay }
    });
  });

  it('should not open dialog when no pet of the day', () => {
    spyOn(component, 'getPetOfTheDay').and.returnValue(null);
    component.checkAndOpenPetOfTheDayDialog();
    expect(mockDialog.open).not.toHaveBeenCalled();
  });

  it('should calculate pet of the day based on date', () => {
    const petOfTheDay = component.getPetOfTheDay();
    expect(petOfTheDay).toBeDefined();
  });

  it('should return null when no pets available', () => {
    store.overrideSelector(selectUnsortedPets, []);
    store.refreshState();
    const petOfTheDay = component.getPetOfTheDay();
    expect(petOfTheDay).toBeNull();
  });
});
