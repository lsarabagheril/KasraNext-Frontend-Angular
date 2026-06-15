import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { IUserOperationSummaryItem } from '../my-operation.interfaces';

export type DrawerTab = 'excess-attendance' | 'hourly-work-deduction' | 'daily-work-deduction';

// Maps both API codes and English display names → drawer tab key
const CARD_TO_TAB: Record<string, DrawerTab> = {
  'over':                   'excess-attendance',
  'excess attendance':      'excess-attendance',
  'kasrsat':                'hourly-work-deduction',
  'hourly deduction':       'hourly-work-deduction',
  'kasrroz':                'daily-work-deduction',
  'daily deduction':        'daily-work-deduction',
};

@Component({
  selector: 'app-small-cards',
  standalone: true,
  imports: [CommonModule, NzCardModule, NzGridModule, NzSpinModule],
  templateUrl: './small-cards.component.html',
  styleUrl: './small-cards.component.scss',
})
export class SmallCardsComponent {
  @Input() items: IUserOperationSummaryItem[] = [];
  @Input() loading = false;
  @Output() cardClicked = new EventEmitter<DrawerTab>();

  getDrawerTab(item: IUserOperationSummaryItem): DrawerTab | null {
    if (!item.hasCredit) return null;
    return CARD_TO_TAB[item.codeNameEn.toLowerCase()] ?? null;
  }

  onCardClick(item: IUserOperationSummaryItem): void {
    const tab = this.getDrawerTab(item);
    if (tab) this.cardClicked.emit(tab);
  }
}
