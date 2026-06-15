import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { IDailyOperationRow } from '../my-operation.interfaces';

@Component({
  selector: 'app-daily-operation-table',
  standalone: true,
  imports: [CommonModule, NzTableModule, NzEmptyModule],
  templateUrl: './daily-operation-table.component.html',
  styleUrl: './daily-operation-table.component.scss',
})
export class DailyOperationTableComponent implements OnChanges {
  @Input() items: IDailyOperationRow[] = [];
  @Input() loading = false;
  @Input() totalCount = 0;
  @Input() pageSize = 10;

  @Output() rowSelected = new EventEmitter<IDailyOperationRow>();

  selectedRowId: number | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items']) {
      if (this.items.length === 0) {
        this.selectedRowId = null;
      } else if (this.selectedRowId === null) {
        this.selectRow(this.items[0]);
      }
    }
  }

  onRowClick(row: IDailyOperationRow): void {
    this.selectRow(row);
  }

  private selectRow(row: IDailyOperationRow): void {
    this.selectedRowId = row.id;
    this.rowSelected.emit(row);
  }

  isIncomplete(val: string): boolean {
    return Number(val) !== 0;
  }
}
