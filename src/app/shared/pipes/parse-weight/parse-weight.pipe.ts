import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'parseWeight'
})
export class ParseWeightPipe implements PipeTransform {

  transform(weight: number): string {
    if (!weight) {
      return '? g';
    }
    return weight >= 1000 ? (weight / 1000).toFixed(2).toString() + ' kg' : weight.toString() + ' g' ;
  }

}
