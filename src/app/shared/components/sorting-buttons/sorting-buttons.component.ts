import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import {
  NONE_SORTING,
  HEIGHT_ASC_SORTING,
  HEIGHT_DESC_SORTING,
  KIND_CAT_SORTING,
  KIND_DOG_SORTING,
  LENGTH_ASC_SORTING,
  LENGTH_DESC_SORTING,
  NAME_ASC_SORTING,
  NAME_DESC_SORTING,
  WEIGHT_ASC_SORTING,
  WEIGHT_DESC_SORTING,
} from '../../contstants/constants.helper';
import { TranslatePipe } from "../../pipes/translate/translate.pipe";

@Component({
  selector: 'app-sorting-buttons',
  imports: [CommonModule, MatMenuModule, MatButtonModule, TranslatePipe],
  templateUrl: './sorting-buttons.component.html',
  styleUrl: './sorting-buttons.component.scss',
})
export class SortingButtonsComponent {
  readonly NONE_SORTING = NONE_SORTING;
  readonly WEIGHT_ASC_SORTING = WEIGHT_ASC_SORTING;
  readonly WEIGHT_DESC_SORTING = WEIGHT_DESC_SORTING;
  readonly HEIGHT_ASC_SORTING = HEIGHT_ASC_SORTING;
  readonly HEIGHT_DESC_SORTING = HEIGHT_DESC_SORTING;
  readonly LENGTH_ASC_SORTING = LENGTH_ASC_SORTING;
  readonly LENGTH_DESC_SORTING = LENGTH_DESC_SORTING;
  readonly NAME_ASC_SORTING = NAME_ASC_SORTING;
  readonly NAME_DESC_SORTING = NAME_DESC_SORTING;
  readonly KIND_DOG_SORTING = KIND_DOG_SORTING;
  readonly KIND_CAT_SORTING = KIND_CAT_SORTING;
  @Output() sortPets = new EventEmitter<string>();

  sortPetsEmitter(sortOrder: string) {
    this.sortPets.emit(sortOrder);
  }
}
