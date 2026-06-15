import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { IDailyOperationRow } from '../my-operation.interfaces';

export interface IDailyCodeDisplayItem {
  label: string;
  value: string;
  type: 'normal' | 'positive' | 'warning';
}

@Component({
  selector: 'app-daily-codes',
  standalone: true,
  imports: [CommonModule, NzCardModule, NzIconModule],
  templateUrl: './daily-codes.component.html',
  styleUrl: './daily-codes.component.scss',
})
export class DailyCodesComponent {
  @Input() selectedRow: IDailyOperationRow | null = null;

  get codeItems(): IDailyCodeDisplayItem[] {
    const r = this.selectedRow;
    if (!r) return [];
    return [
      {
        label: 'Traffic',
        value: r.inOutComplete,
        type: 'normal',
      },
      {
        label: 'Working Hours',
        value: r.workingHours,
        type: 'normal',
      },
      {
        label: 'Total Attendance',
        value: r.present,
        type: 'normal',
      },
      {
        label: 'Overtime',
        value: r.overtime,
        type: r.overtime !== '00:00' ? 'positive' : 'normal',
      },
      {
        label: 'Short Attendance',
        value: r.shortage,
        type: r.shortageflag === '1' ? 'warning' : 'normal',
      },
      {
        label: 'Missing Punch',
        value: r.incompleteAtt,
        type: Number(r.incompleteAtt) !== 0 ? 'warning' : 'normal',
      },
    ];
  }
}
