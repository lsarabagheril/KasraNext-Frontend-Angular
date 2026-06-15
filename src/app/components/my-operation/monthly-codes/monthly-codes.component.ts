import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { IUserOperationSummaryItem } from '../my-operation.interfaces';

@Component({
  selector: 'app-monthly-codes',
  standalone: true,
  imports: [CommonModule, NzCardModule, NzIconModule, NzSpinModule],
  templateUrl: './monthly-codes.component.html',
  styleUrl: './monthly-codes.component.scss',
})
export class MonthlyCodesComponent {
  @Input() items: IUserOperationSummaryItem[] = [];
  @Input() loading = false;
}
