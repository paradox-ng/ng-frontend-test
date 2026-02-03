import { Component } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from '@angular/material/tooltip';
import { AVAILABLE_LANGUAGES } from '../../contstants/constants.helper';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-language-selector',
  imports: [CommonModule, MatMenuModule, MatIconModule, MatTooltipModule, MatButtonModule],
  templateUrl: './language-selector.component.html',
  styleUrl: './language-selector.component.scss'
})
export class LanguageSelectorComponent {
  readonly AVAILABLE_LANGUAGES = AVAILABLE_LANGUAGES;
  selectedLanguage: string;

  constructor(private translationService: TranslationService) {
    this.selectedLanguage = this.translationService.checkSelectedLanguage();
  }

  changeLanguage(language: string) {
    this.translationService.setLanguage(language);
    this.selectedLanguage = language;
  }

  getLanguageNameTranslation(languageTranslationKey: string) {
    return this.translationService.getTranslation('COMMON.LANGUAGES.'+languageTranslationKey);
  }

}
