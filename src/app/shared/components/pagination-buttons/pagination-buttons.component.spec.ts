import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginationButtonsComponent } from './pagination-buttons.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { PetsState } from '../../../home/home.reducer';
import { NEXT_PAGE_VALUE, PREVIOUS_PAGE_VALUE } from '../../contstants/constants.helper';
import { EventEmitter } from '@angular/core';

describe('PaginationButtonsComponent', () => {
  let component: PaginationButtonsComponent;
  let fixture: ComponentFixture<PaginationButtonsComponent>;
  let store: MockStore<PetsState>;

  const initialState = {
    totalPages: 3
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationButtonsComponent],
      providers: [
        provideMockStore({ initialState })
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PaginationButtonsComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have pagination constants', () => {
    expect(component.NEXT_PAGE_VALUE).toBe(NEXT_PAGE_VALUE);
    expect(component.PREVIOUS_PAGE_VALUE).toBe(PREVIOUS_PAGE_VALUE);
  });

  it('should have pageChange EventEmitter', () => {
    expect(component.pageChange).toBeInstanceOf(EventEmitter);
  });

  it('should get total pages from store', () => {
    component.totalPages$.subscribe(totalPages => {
      expect(totalPages).toBe(3);
    });
  });

  it('should emit next page direction', () => {
    const emitSpy = spyOn(component.pageChange, 'emit');
    component.pageChangedEmitter(NEXT_PAGE_VALUE);
    expect(emitSpy).toHaveBeenCalledWith(NEXT_PAGE_VALUE);
  });

  it('should emit previous page direction', () => {
    const emitSpy = spyOn(component.pageChange, 'emit');
    component.pageChangedEmitter(PREVIOUS_PAGE_VALUE);
    expect(emitSpy).toHaveBeenCalledWith(PREVIOUS_PAGE_VALUE);
  });
});
