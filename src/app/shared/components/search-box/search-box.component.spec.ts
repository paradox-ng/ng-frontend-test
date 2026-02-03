import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchBoxComponent } from './search-box.component';
import { FormsModule } from '@angular/forms';

describe('SearchBoxComponent', () => {
  let component: SearchBoxComponent;
  let fixture: ComponentFixture<SearchBoxComponent>;
  const mockPetName = 'Jade';
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBoxComponent, FormsModule]
    }).compileComponents();
    fixture = TestBed.createComponent(SearchBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty search query', () => {
    expect(component.searchQuery).toBe('');
  });

  it('should emit search query and search event', () => {
    const searchQueryChangeSpy = spyOn(component.searchQueryChange, 'emit');
    const searchPetsSpy = spyOn(component.searchPets, 'emit');
    component.searchQuery = mockPetName;
    component.searchPetsEmitter();
    expect(searchQueryChangeSpy).toHaveBeenCalledWith(mockPetName);
    expect(searchPetsSpy).toHaveBeenCalled();
  });

  it('should update search query through input', () => {
    component.searchQuery = mockPetName;
    fixture.detectChanges();
    expect(component.searchQuery).toBe(mockPetName);
  });
});
