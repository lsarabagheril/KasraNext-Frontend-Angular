import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { IPermissionsStatusItem } from '../my-operation.interfaces';

const COLOR_MAP: Record<string, { bg: string; text: string }> = {
  '1': { bg: '#e6f4ff', text: '#1677ff' },
  '2': { bg: '#fffbe6', text: '#faad14' },
  '3': { bg: '#f6ffed', text: '#52c41a' },
  '4': { bg: '#fff2f0', text: '#ff4d4f' },
};

@Component({
  selector: 'app-permissions-status',
  standalone: true,
  imports: [CommonModule, NzCardModule, NzGridModule, NzIconModule, NzSpinModule],
  templateUrl: './permissions-status.component.html',
  styleUrl: './permissions-status.component.scss',
})
export class PermissionsStatusComponent {
  @Input() credits: IPermissionsStatusItem[] = [];
  @Input() loading = false;

  colors(code: string) {
    return COLOR_MAP[code] ?? COLOR_MAP['1'];
  }
}
