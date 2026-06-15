import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { ICardexStatusItem } from '../my-operation.interfaces';

@Component({
  selector: 'app-cardex-status',
  standalone: true,
  imports: [CommonModule, NzCardModule, NzGridModule, NzIconModule, NzSpinModule],
  templateUrl: './cardex-status.component.html',
  styleUrl: './cardex-status.component.scss',
})
export class CardexStatusComponent {
  @Input() cardex: ICardexStatusItem = { start: '-', added: '-', reduce: '-', result: '-' };
  @Input() loading = false;
}
