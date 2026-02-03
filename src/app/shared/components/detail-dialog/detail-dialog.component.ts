import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { Pet } from '../../models/pet.model';
import { ParseWeightPipe } from "../../pipes/parse-weight/parse-weight.pipe";
import { ParseCentimetersPipe } from "../../pipes/parse-centimeters/parse-centimeters.pipe";
import { KIND_CAT } from '../../contstants/constants.helper';
import { HealthIndicatorComponent } from "../health-indicator/health-indicator.component";
import { CapitalizePipe } from "../../pipes/capitalize/capitalize.pipe";
import { TranslatePipe } from "../../pipes/translate/translate.pipe";

interface DetailDialogData {
  pet: Pet;
}

@Component({
  selector: 'app-detail-dialog',
  imports: [
    CommonModule,
    MatButtonModule,
    MatDialogModule,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatListModule,
    ParseWeightPipe,
    ParseCentimetersPipe,
    HealthIndicatorComponent,
    CapitalizePipe,
    TranslatePipe
],
  templateUrl: './detail-dialog.component.html',
  styleUrl: './detail-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailDialogComponent {
  readonly KIND_CAT = KIND_CAT;
  readonly detailDialogRef = inject(MatDialogRef<DetailDialogComponent>);
  readonly dialogData = inject<DetailDialogData>(MAT_DIALOG_DATA);
}
