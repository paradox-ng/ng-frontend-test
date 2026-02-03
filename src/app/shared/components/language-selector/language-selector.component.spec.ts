import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageSelectorComponent } from './language-selector.component';
import { TranslationService } from '../../services/translation.service';
import { AVAILABLE_LANGUAGES } from '../../contstants/constants.helper';

describe('LanguageSelectorComponent', () => {
  let component: LanguageSelectorComponent;
  let fixture: ComponentFixture<LanguageSelectorComponent>;
  let mockTranslationService: jasmine.SpyObj<TranslationService>;

  beforeEach(async () => {
    mockTranslationService = jasmine.createSpyObj('TranslationService', [
      'checkSelectedLanguage',
      'setLanguage',
      'getTranslation'
    ]);
    mockTranslationService.checkSelectedLanguage.and.returnValue('en');
    mockTranslationService.getTranslation.and.returnValue('English');
    await TestBed.configureTestingModule({
      imports: [LanguageSelectorComponent],
      providers: [
        { provide: TranslationService, useValue: mockTranslationService }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(LanguageSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with selected language', () => {
    expect(component.selectedLanguage).toBe('en');
    expect(mockTranslationService.checkSelectedLanguage).toHaveBeenCalled();
  });

  it('should change language', () => {
    const language = 'es';
    component.changeLanguage(language);
    expect(mockTranslationService.setLanguage).toHaveBeenCalledWith(language);
    expect(component.selectedLanguage).toBe(language);
  });

  it('should get language name translation', () => {
    const translationKey = 'ENGLISH';
    const result = component.getLanguageNameTranslation(translationKey);
    expect(result).toBe('English');
    expect(mockTranslationService.getTranslation).toHaveBeenCalledWith('COMMON.LANGUAGES.' + translationKey);
  });
});
