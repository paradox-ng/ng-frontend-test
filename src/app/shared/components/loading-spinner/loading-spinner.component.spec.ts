import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoadingSpinnerComponent } from './loading-spinner.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { PetsState } from '../../../home/home.reducer';
import { selectLoading } from '../../../home/home.selectors';
import { provideAnimations } from '@angular/platform-browser/animations';

describe('LoadingSpinnerComponent', () => {
  let component: LoadingSpinnerComponent;
  let fixture: ComponentFixture<LoadingSpinnerComponent>;
  let store: MockStore<PetsState>;

  const initialState = {
    loading: true
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadingSpinnerComponent],
      providers: [
        provideMockStore({
          initialState,
          selectors: [
            { selector: selectLoading, value: true }
          ]
        }),
        provideAnimations()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoadingSpinnerComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize loading$ observable', () => {
    expect(component.loading$).toBeDefined();
  });

  it('should show spinner when loading is true', () => {
    component.loading$.subscribe(isLoading => {
      expect(isLoading).toBeTrue();
    });
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('mat-spinner')).toBeTruthy();
  });

  it('should hide spinner when loading is false', () => {
    store.overrideSelector(selectLoading, false);
    store.refreshState();
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('mat-spinner')).toBeFalsy();
  });
});
