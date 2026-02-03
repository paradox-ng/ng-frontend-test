import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SortingButtonsComponent } from './sorting-buttons.component';
import {
  NONE_SORTING,
  WEIGHT_ASC_SORTING,
  WEIGHT_DESC_SORTING,
  HEIGHT_ASC_SORTING,
  HEIGHT_DESC_SORTING,
  LENGTH_ASC_SORTING,
  LENGTH_DESC_SORTING,
  NAME_ASC_SORTING,
  NAME_DESC_SORTING,
  KIND_DOG_SORTING,
  KIND_CAT_SORTING
} from '../../contstants/constants.helper';

describe('SortingButtonsComponent', () => {
  let component: SortingButtonsComponent;
  let fixture: ComponentFixture<SortingButtonsComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SortingButtonsComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(SortingButtonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have all sorting constants', () => {
    expect(component.NONE_SORTING).toBe(NONE_SORTING);
    expect(component.WEIGHT_ASC_SORTING).toBe(WEIGHT_ASC_SORTING);
    expect(component.WEIGHT_DESC_SORTING).toBe(WEIGHT_DESC_SORTING);
    expect(component.HEIGHT_ASC_SORTING).toBe(HEIGHT_ASC_SORTING);
    expect(component.HEIGHT_DESC_SORTING).toBe(HEIGHT_DESC_SORTING);
    expect(component.LENGTH_ASC_SORTING).toBe(LENGTH_ASC_SORTING);
    expect(component.LENGTH_DESC_SORTING).toBe(LENGTH_DESC_SORTING);
    expect(component.NAME_ASC_SORTING).toBe(NAME_ASC_SORTING);
    expect(component.NAME_DESC_SORTING).toBe(NAME_DESC_SORTING);
    expect(component.KIND_DOG_SORTING).toBe(KIND_DOG_SORTING);
    expect(component.KIND_CAT_SORTING).toBe(KIND_CAT_SORTING);
  });

  it('should emit sort order', () => {
    const emitSpy = spyOn(component.sortPets, 'emit');
    const sortOrder = NAME_ASC_SORTING;
    component.sortPetsEmitter(sortOrder);
    expect(emitSpy).toHaveBeenCalledWith(sortOrder);
  });

  it('should emit different sort orders', () => {
    const emitSpy = spyOn(component.sortPets, 'emit');
    component.sortPetsEmitter(WEIGHT_ASC_SORTING);
    expect(emitSpy).toHaveBeenCalledWith(WEIGHT_ASC_SORTING);
    component.sortPetsEmitter(NAME_DESC_SORTING);
    expect(emitSpy).toHaveBeenCalledWith(NAME_DESC_SORTING);
  });
});
