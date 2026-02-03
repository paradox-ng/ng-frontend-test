import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailDialogComponent } from './detail-dialog.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideAnimations } from '@angular/platform-browser/animations';
import { Pet } from '../../models/pet.model';

describe('DetailDialogComponent', () => {
  let component: DetailDialogComponent;
  let fixture: ComponentFixture<DetailDialogComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<DetailDialogComponent>>;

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
    mockDialogRef = jasmine.createSpyObj(['close']);
    await TestBed.configureTestingModule({
      imports: [DetailDialogComponent],
      providers: [
        provideAnimations(),
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: { pet: mockPet } }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(DetailDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should inject dialog data', () => {
    expect(component.dialogData).toEqual({ pet: mockPet });
    expect(component.dialogData.pet.name).toBe(mockPet.name);
  });

  it('should have access to dialog reference', () => {
    expect(component.detailDialogRef).toBe(mockDialogRef);
  });

  it('should display pet name', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain(mockPet.name);
  });
});
