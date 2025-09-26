import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate'
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit: number = 100, completeWords: boolean = false, ellipsis: string = '...'): string {
    if (!value) return '';

    if (completeWords) {
      let words = value.split(' ');
      let truncated = words.slice(0, limit).join(' ');
      return truncated + (words.length > limit ? ellipsis : '');
    } else {
      return value.length > limit ? value.substring(0, limit) + ellipsis : value;
    }
  }
}
