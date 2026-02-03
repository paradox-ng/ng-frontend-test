import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { LoadingSpinnerComponent } from './shared/components/loading-spinner/loading-spinner.component';
import { LanguageSelectorComponent } from './shared/components/language-selector/language-selector.component';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent,
        LoadingSpinnerComponent,
        LanguageSelectorComponent
      ],
      providers: [
        provideAnimations(),
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should render toolbar', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('mat-toolbar')).toBeTruthy();
  });

  it('should contain language selector', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('app-language-selector')).toBeTruthy();
  });

  it('should contain loading spinner', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('app-loading-spinner')).toBeTruthy();
  });
});
