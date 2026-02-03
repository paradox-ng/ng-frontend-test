import { ParseWeightPipe } from './parse-weight.pipe';

describe('ParseWeightPipe', () => {
  let pipe: ParseWeightPipe;
  beforeEach(() => {
    pipe = new ParseWeightPipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should convert grams to kilograms when >= 1000', () => {
    const result = pipe.transform(1500);
    expect(result).toBe('1.50 kg');
  });

  it('should keep grams when < 1000', () => {
    const result = pipe.transform(500);
    expect(result).toBe('500 g');
  });

  it('should handle exact 1000 grams', () => {
    const result = pipe.transform(1000);
    expect(result).toBe('1.00 kg');
  });

  it('should return "? g" for 0', () => {
    const result = pipe.transform(0);
    expect(result).toBe('? g');
  });

  it('should format kilograms with two decimal places', () => {
    const result = pipe.transform(1234);
    expect(result).toBe('1.23 kg');
  });

  it('should handle 999 grams', () => {
    const result = pipe.transform(999);
    expect(result).toBe('999 g');
  });
});