import { ParseCentimetersPipe } from './parse-centimeters.pipe';

describe('ParseCentimetersPipe', () => {
  let pipe: ParseCentimetersPipe;
  beforeEach(() => {
    pipe = new ParseCentimetersPipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should convert centimeters to meters when >= 100', () => {
    const result = pipe.transform(150);
    expect(result).toBe('1.5 m');
  });

  it('should keep centimeters when < 100', () => {
    const result = pipe.transform(50);
    expect(result).toBe('50 cm');
  });

  it('should handle exact 100 centimeters', () => {
    const result = pipe.transform(100);
    expect(result).toBe('1.0 m');
  });

  it('should return "? cm" for 0', () => {
    const result = pipe.transform(0);
    expect(result).toBe('? cm');
  });

  it('should handle 99 centimeters', () => {
    const result = pipe.transform(99);
    expect(result).toBe('99 cm');
  });

  it('should format meters with one decimal place', () => {
    const result = pipe.transform(123);
    expect(result).toBe('1.2 m');
  });
});
