import { Component, HostListener, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { DailyOperationTableComponent } from '../daily-operation-table/daily-operation-table.component';
import { DailyCodesComponent } from '../daily-codes/daily-codes.component';
import { IDailyOperationRow } from '../my-operation.interfaces';

@Component({
  selector: 'app-daily-operation-package',
  standalone: true,
  imports: [
    CommonModule,
    NzGridModule,
    NzDrawerModule,
    DailyOperationTableComponent,
    DailyCodesComponent,
  ],
  templateUrl: './daily-operation-package.component.html',
  styleUrl: './daily-operation-package.component.scss',
})
export class DailyOperationPackageComponent implements OnChanges {
  @Input() items: IDailyOperationRow[] = [];
  @Input() loading = false;
  @Input() totalCount = 0;
  @Input() pageSize = 10;

  selectedRow: IDailyOperationRow | null = null;
  drawerVisible = false;
  isMobile = window.innerWidth < 768;

  private isFirstSelection = true;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items'] && this.items.length === 0) {
      this.selectedRow = null;
      this.isFirstSelection = true;
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 768;
  }

  onRowSelected(row: IDailyOperationRow): void {
    this.selectedRow = row;
    if (this.isMobile && !this.isFirstSelection) {
      this.drawerVisible = true;
    }
    this.isFirstSelection = false;
  }

  closeDrawer(): void {
    this.drawerVisible = false;
  }
}
