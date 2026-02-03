import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HealthIndicatorComponent } from './health-indicator.component';
import { Pet } from '../../models/pet.model';
import {
  HEALTH_INDICATOR_HEALTHY,
  HEALTH_INDICATOR_VERY_HEALTHY,
  HEALTH_INDICATOR_UNHEALTHY,
  getPetHealthStatus
} from '../../contstants/constants.helper';

describe('HealthIndicatorComponent', () => {
  let component: HealthIndicatorComponent;
  let fixture: ComponentFixture<HealthIndicatorComponent>;

  const createMockPet = (kind: string, weight: number, height: number, length: number, lives?: number): Pet => ({
    id: '1',
    name: 'Test',
    kind,
    weight,
    height,
    length,
    photo_url: '',
    description: '',
    number_of_lives: lives
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HealthIndicatorComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(HealthIndicatorComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with health status', () => {
    const mockPet = createMockPet('cat', 3000, 20, 40, 5);
    component.pet = mockPet;
    fixture.detectChanges();
    expect(component.health).toBeDefined();
    expect(typeof component.health).toBe('string');
  });

  it('should have health constants', () => {
    expect(component.HEALTH_INDICATOR_HEALTHY).toBe(HEALTH_INDICATOR_HEALTHY);
    expect(component.HEALTH_INDICATOR_VERY_HEALTHY).toBe(HEALTH_INDICATOR_VERY_HEALTHY);
    expect(component.HEALTH_INDICATOR_UNHEALTHY).toBe(HEALTH_INDICATOR_UNHEALTHY);
  });

  it('should set health status based on pet data', () => {
    const mockPet = createMockPet('dog', 2741, 20, 35);
    component.pet = mockPet;
    fixture.detectChanges();
    component.ngOnInit();
    const expectedHealth = getPetHealthStatus(mockPet);
    expect(component.health).toBe(expectedHealth);
  });

  it('should show unhealthy for cat with 1 life', () => {
    const mockPet = createMockPet('cat', 3000, 20, 40, 1);
    component.pet = mockPet;
    fixture.detectChanges();
    component.ngOnInit();
    expect(component.health).toBe(HEALTH_INDICATOR_UNHEALTHY);
  });
});
