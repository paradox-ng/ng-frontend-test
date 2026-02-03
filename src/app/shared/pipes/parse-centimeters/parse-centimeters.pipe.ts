import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'parseCentimeters'
})
export class ParseCentimetersPipe implements PipeTransform {

  transform(centimeters: number): string {
    if (!centimeters) {
      return '? cm';
    }
    return centimeters >= 100 ? (centimeters / 100).toFixed(1).toString() + ' m' : centimeters.toString() + ' cm';
  }

}
