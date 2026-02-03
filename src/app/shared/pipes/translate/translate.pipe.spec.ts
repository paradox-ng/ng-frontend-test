import { TranslatePipe } from './translate.pipe';
import { TranslationService } from '../../services/translation.service';

describe('TranslatePipe', () => {
  let pipe: TranslatePipe;
  let mockTranslationService: jasmine.SpyObj<TranslationService>;
  beforeEach(() => {
    mockTranslationService = jasmine.createSpyObj('TranslationService', ['getTranslation']);
    pipe = new TranslatePipe(mockTranslationService);
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should call translation service with key', () => {
    const key = 'COMMON.BUTTONS.SAVE';
    const expectedTranslation = 'Save';
    mockTranslationService.getTranslation.and.returnValue(expectedTranslation);
    const result = pipe.transform(key);
    expect(mockTranslationService.getTranslation).toHaveBeenCalledWith(key, undefined);
    expect(result).toBe(expectedTranslation);
  });
});
