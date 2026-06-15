import {
  Component, EventEmitter, HostListener, Input, OnChanges, Output, SimpleChanges, inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { DrawerTab } from '../small-cards/small-cards.component';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface GridRow {
  rowNumber: number;
  date: string;
  time?: string;   // excess & hourly only
  amount: string;
}

// ── Mock grid data ─────────────────────────────────────────────────────────────

const EXCESS_ROWS: GridRow[] = [
  { rowNumber: 1, date: '1403/01/01', time: '08:02 - 16:15', amount: '00:30' },
  { rowNumber: 2, date: '1403/01/03', time: '09:00 - 17:30', amount: '00:30' },
  { rowNumber: 3, date: '1403/01/07', time: '08:00 - 16:30', amount: '00:30' },
  { rowNumber: 4, date: '1403/01/08', time: '07:58 - 16:10', amount: '00:12' },
  { rowNumber: 5, date: '1403/01/11', time: '08:00 - 16:30', amount: '00:30' },
];

const HOURLY_ROWS: GridRow[] = [
  { rowNumber: 1, date: '1403/01/02', time: '08:10 - 16:00', amount: '00:10' },
  { rowNumber: 2, date: '1403/01/08', time: '07:58 - 15:45', amount: '00:15' },
  { rowNumber: 3, date: '1403/01/10', time: '08:00 - 15:45', amount: '00:15' },
];

const DAILY_ROWS: GridRow[] = [
  { rowNumber: 1, date: '1403/01/05', amount: '1 Day' },
  { rowNumber: 2, date: '1403/01/06', amount: '1 Day' },
];

// ── Options ────────────────────────────────────────────────────────────────────

const EXCESS_OPTIONS = [
  { value: '1', label: 'Overtime Authorized' },
  { value: '2', label: 'Shift Extension' },
  { value: '3', label: 'Emergency Overtime' },
];

const HOURLY_OPTIONS = [
  { value: '1', label: 'Medical Appointment' },
  { value: '2', label: 'Personal Errand' },
  { value: '3', label: 'Early Departure' },
];

const DAILY_OPTIONS = [
  { value: '1', label: 'Unpaid Leave' },
  { value: '2', label: 'Annual Leave' },
  { value: '3', label: 'Sick Leave' },
];

const TITLES: Record<DrawerTab, string> = {
  'excess-attendance':     'Excess Attendance',
  'hourly-work-deduction': 'Hourly Work Deduction',
  'daily-work-deduction':  'Daily Work Deduction',
};

// ── Component ──────────────────────────────────────────────────────────────────

@Component({
  selector: 'app-link-permission-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NzModalModule,
    NzTableModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
    NzGridModule,
    NzIconModule,
    NzCheckboxModule,
    NzDividerModule,
  ],
  templateUrl: './link-permission-modal.component.html',
  styleUrl: './link-permission-modal.component.scss',
})
export class LinkPermissionModalComponent implements OnChanges {
  @Input() visible = false;
  @Input() type: DrawerTab | null = null;
  @Input() applicantName = '';
  @Output() closed = new EventEmitter<void>();

  private fb = inject(FormBuilder);

  isMobile = window.innerWidth < 768;
  showGridOnMobile = false;

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 768;
  }

  get modalWidth(): string | number {
    return this.isMobile ? '95vw' : 1020;
  }

  toggleGrid(): void {
    this.showGridOnMobile = !this.showGridOnMobile;
  }

  // ── Grid state ────────────────────────────────────────────────────────────

  rows: GridRow[] = [];
  selectedKeys = new Set<number>();

  get hasTimeColumn(): boolean {
    return this.type !== 'daily-work-deduction';
  }

  get title(): string {
    return this.type ? TITLES[this.type] : '';
  }

  get permissionOptions() {
    if (this.type === 'excess-attendance')     return EXCESS_OPTIONS;
    if (this.type === 'hourly-work-deduction') return HOURLY_OPTIONS;
    return DAILY_OPTIONS;
  }

  isChecked(row: GridRow): boolean {
    return this.selectedKeys.has(row.rowNumber);
  }

  get allChecked(): boolean {
    return this.rows.length > 0 && this.rows.every(r => this.selectedKeys.has(r.rowNumber));
  }

  get indeterminate(): boolean {
    const count = this.rows.filter(r => this.selectedKeys.has(r.rowNumber)).length;
    return count > 0 && count < this.rows.length;
  }

  toggleRow(row: GridRow): void {
    if (this.selectedKeys.has(row.rowNumber)) {
      this.selectedKeys.delete(row.rowNumber);
    } else {
      this.selectedKeys.add(row.rowNumber);
    }
    this.selectedKeys = new Set(this.selectedKeys); // trigger change detection
  }

  toggleAll(checked: boolean): void {
    if (checked) {
      this.rows.forEach(r => this.selectedKeys.add(r.rowNumber));
    } else {
      this.selectedKeys.clear();
    }
    this.selectedKeys = new Set(this.selectedKeys);
  }

  // ── Form ──────────────────────────────────────────────────────────────────

  form = this.fb.group({
    permissionType: [null as string | null, Validators.required],
    description:    [''],
  });

  // ── Lifecycle ─────────────────────────────────────────────────────────────

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && this.visible) {
      this.form.reset();
      this.selectedKeys = new Set();
      this.showGridOnMobile = false;

      if (this.type === 'excess-attendance')     this.rows = [...EXCESS_ROWS];
      else if (this.type === 'hourly-work-deduction') this.rows = [...HOURLY_ROWS];
      else                                            this.rows = [...DAILY_ROWS];
    }
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  close(): void {
    this.closed.emit();
  }

  submit(): void {
    if (this.selectedKeys.size === 0) {
      // mark no selection — the template shows the hint
      return;
    }

    if (this.form.invalid) {
      Object.values(this.form.controls).forEach(c => {
        c.markAsDirty();
        c.updateValueAndValidity({ onlySelf: true });
      });
      return;
    }

    const selectedRows = this.rows.filter(r => this.selectedKeys.has(r.rowNumber));
    console.log(`[LinkPermission] ${this.type}`, {
      form: this.form.value,
      rows: selectedRows,
    });
    this.close();
  }
}
