import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalize'
})
export class CapitalizePipe implements PipeTransform {

  transform(stringToCapitalize: string | null | undefined): string {
    if (!stringToCapitalize) return '';
    return stringToCapitalize.charAt(0).toUpperCase() + stringToCapitalize.slice(1);
  }

}
