import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'percentOf',
})
export class PercentOfPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
