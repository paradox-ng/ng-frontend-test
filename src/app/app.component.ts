import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { LoadingSpinnerComponent } from './shared/components/loading-spinner/loading-spinner.component';
import { fadeInAnim } from './shared/animations';
import { MatToolbarModule } from '@angular/material/toolbar';
import { LanguageSelectorComponent } from "./shared/components/language-selector/language-selector.component";

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    LoadingSpinnerComponent,
    MatToolbarModule,
    LanguageSelectorComponent
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [fadeInAnim]
})
export class AppComponent {
  title = 'ng-frontend-pets';
}
