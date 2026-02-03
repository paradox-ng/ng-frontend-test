import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { AVAILABLE_LANGUAGES, DEFAULT_LANGUAGE } from '../contstants/constants.helper';

export interface Translations {
  [key: string]: string | Translations;
}

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private selectedLanguage: string = DEFAULT_LANGUAGE;
  private loadedTranslations: Translations = {};
  private translationsSubject = new BehaviorSubject<Translations>({});
  public translations$ = this.translationsSubject.asObservable();

  constructor(private http: HttpClient) {
    const savedLanguage = localStorage.getItem('savedLanguage');
    this.loadTranslations(savedLanguage ?? DEFAULT_LANGUAGE);
  }

  private loadTranslations(language: string): void {
    this.http.get<Translations>(`/assets/localization/${language}.json`).subscribe(translations => {
      this.loadedTranslations = translations;
      this.selectedLanguage = language;
      this.translationsSubject.next(translations);
      localStorage.setItem('savedLanguage', language);
      document.documentElement.lang = language;
    });
  }

  getTranslation(key: string, params?: { [key: string]: string | number }): string {
    const keys = key.split('.');
    let value: any = this.loadedTranslations;
    
    for (const key of keys) {
      value = value?.[key];
      if (value === undefined) return keys.toString().replaceAll(',', '.');
    }
    let translation = typeof value === 'string' ? value : key;
    if (params) {
      Object.keys(params).forEach(param => {
        translation = translation.replace(`{{${param}}}`, String(params[param]));
      });
    }
    
    return translation;
  }

  setLanguage(language: string): void {
    if (Object.values(AVAILABLE_LANGUAGES).includes(language)) {
      this.loadTranslations(language);
    }
    /*
    This timeout ensures there's enough time to save the desired language to localStorage 
    before reloading the page, as in some cases it was being reloaded before saving it.
    */
    setTimeout(() => {
      window.location.reload();
    }, 100);
  }

  checkSelectedLanguage(): string {
    return this.selectedLanguage;
  }
}