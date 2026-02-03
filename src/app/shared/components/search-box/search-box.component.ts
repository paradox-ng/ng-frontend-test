import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TranslatePipe } from "../../pipes/translate/translate.pipe";

@Component({
  selector: 'app-search-box',
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, TranslatePipe],
  templateUrl: './search-box.component.html',
  styleUrl: './search-box.component.scss',
})
export class SearchBoxComponent {
  @Input() searchQuery: string;
  @Output() searchQueryChange = new EventEmitter<string>();
  @Output() searchPets = new EventEmitter<void>();

  constructor() {
    this.searchQuery = '';
  }

  searchPetsEmitter() {
    this.searchQueryChange.emit(this.searchQuery);
    this.searchPets.emit();
  }
}
