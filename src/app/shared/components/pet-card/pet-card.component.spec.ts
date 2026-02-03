import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetCardComponent } from './pet-card.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { PetsState } from '../../../home/home.reducer';
import { MatDialog } from '@angular/material/dialog';
import { DetailDialogComponent } from '../detail-dialog/detail-dialog.component';
import { provideAnimations } from '@angular/platform-browser/animations';
import { Pet } from '../../models/pet.model';
import { selectLoading } from '../../../home/home.selectors';

describe('PetCardComponent', () => {
  let component: PetCardComponent;
  let fixture: ComponentFixture<PetCardComponent>;
  let store: MockStore<PetsState>;
  let mockDialog: jasmine.SpyObj<MatDialog>;

  const mockPet: Pet = {
    id: '1',
    name: 'Jade',
    kind: 'dog',
    weight: 2741,
    height: 20,
    length: 35,
    photo_url: 'https://cdn2.thedogapi.com/images/rJH9KQoEX.gif',
    description: 'Test description'
  };

  beforeEach(async () => {
    mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    await TestBed.configureTestingModule({
      imports: [PetCardComponent],
      providers: [
        provideMockStore({
          selectors: [
            { selector: selectLoading, value: false }
          ]
        }),
        provideAnimations(),
        { provide: MatDialog, useValue: mockDialog }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(PetCardComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    component.pet = mockPet;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have pet constants', () => {
    expect(component.KIND_DOG).toBe('dog');
    expect(component.KIND_CAT).toBe('cat');
  });

  it('should accept pet input', () => {
    expect(component.pet).toEqual(mockPet);
    expect(component.pet.name).toBe(mockPet.name);
  });

  it('should initialize isLoading$', () => {
    expect(component.isLoading$).toBeDefined();
  });

  it('should open detail dialog when not loading', () => {
    component.openDetailDialog();
    expect(mockDialog.open).toHaveBeenCalledWith(DetailDialogComponent, {
      maxWidth: '648px',
      enterAnimationDuration: '200ms',
      exitAnimationDuration: '150ms',
      data: { pet: mockPet }
    });
  });

  it('should not open dialog when loading', () => {
    store.overrideSelector(selectLoading, true);
    store.refreshState();
    component.openDetailDialog();
    expect(mockDialog.open).not.toHaveBeenCalled();
  });

  it('should clean up subscriptions on destroy', () => {
    component.ngOnDestroy();
    expect(component.isLoadingSubscription).toBeUndefined();
  });
});
