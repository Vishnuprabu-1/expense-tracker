import { DecimalPipe, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { NgClass } from '@angular/common';
import { ExpenseSummary } from '../../interfaces/expense-summary';

@Component({
  selector: 'app-number-cards',
  templateUrl: './number-cards.component.html',
  imports: [MatCardContent, MatCard, MatIcon, NgClass, NgIf, DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./number-cards.component.scss'],
})
export class NumberCardsComponent {
  @Input() data?: ExpenseSummary;

  // Checks if the value is a number
  isNumber(value: number | string): boolean {
    return !isNaN(Number(value));
  }
}
