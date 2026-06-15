import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzTimePickerModule } from 'ng-zorro-antd/time-picker';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';

type TabKey =
  | 'attendance-request'
  | 'excess-attendance'
  | 'hourly-work-deduction'
  | 'daily-work-deduction';
const TABS: TabKey[] = [
  'attendance-request',
  'excess-attendance',
  'hourly-work-deduction',
  'daily-work-deduction',
];

const GOING_KIND_OPTIONS = [
  { value: '0', label: 'Normal' },
  { value: '1', label: 'Mission' },
  { value: '2', label: 'Overtime' },
];

const ATTENDANCE_TYPE_OPTIONS = [
  { value: '0', label: 'Entry' },
  { value: '1', label: 'Exit' },
  { value: '2', label: 'Entry/Exit' },
];

const PERMISSION_OPTIONS = [
  { value: '1', label: 'Overtime Authorized' },
  { value: '2', label: 'Shift Extension' },
  { value: '3', label: 'Emergency Overtime' },
];

const HOURLY_DEDUCTION_OPTIONS = [
  { value: '1', label: 'Medical Appointment' },
  { value: '2', label: 'Personal Errand' },
  { value: '3', label: 'Early Departure' },
];

const DAILY_DEDUCTION_OPTIONS = [
  { value: '1', label: 'Unpaid Leave' },
  { value: '2', label: 'Annual Leave' },
  { value: '3', label: 'Sick Leave' },
];

@Component({
  selector: 'app-request-permission-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzModalModule,
    NzTabsModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzDatePickerModule,
    NzTimePickerModule,
    NzButtonModule,
    NzGridModule,
    NzIconModule,
  ],
  templateUrl: './request-permission-drawer.component.html',
  styleUrl: './request-permission-drawer.component.scss',
})
export class RequestPermissionModalComponent implements OnChanges {
  @Input() visible = false;
  @Input() applicantName = '';
  @Output() closed = new EventEmitter<void>();

  currentTabIndex = 0;
  isMobile = window.innerWidth < 768;

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 768;
  }

  get modalWidth(): string | number {
    return this.isMobile ? '95vw' : 680;
  }

  readonly goingKindOptions = GOING_KIND_OPTIONS;
  readonly attendanceTypeOptions = ATTENDANCE_TYPE_OPTIONS;
  readonly permissionOptions = PERMISSION_OPTIONS;
  readonly hourlyDeductionOptions = HOURLY_DEDUCTION_OPTIONS;
  readonly dailyDeductionOptions = DAILY_DEDUCTION_OPTIONS;

  private fb = inject(FormBuilder);

  attendanceForm = this.fb.group({
    date: [null as Date | null, Validators.required],
    hour: [null as Date | null, Validators.required],
    typeOfOperation: [null as string | null],
    attendanceType: [null as string | null],
    description: [''],
  });

  excessForm = this.fb.group({
    date: [null as Date | null, Validators.required],
    permissionType: [null as string | null, Validators.required],
    fromHour: [null as Date | null, Validators.required],
    toHour: [null as Date | null, Validators.required],
    description: [''],
  });

  hourlyForm = this.fb.group({
    date: [null as Date | null, Validators.required],
    permissionType: [null as string | null, Validators.required],
    fromHour: [null as Date | null, Validators.required],
    toHour: [null as Date | null, Validators.required],
    description: [''],
  });

  dailyForm = this.fb.group({
    permissionType: [null as string | null, Validators.required],
    fromDate: [null as Date | null, Validators.required],
    toDate: [null as Date | null, Validators.required],
    description: [''],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && this.visible) {
      this.currentTabIndex = 0;
      this.attendanceForm.reset();
      this.excessForm.reset();
      this.hourlyForm.reset();
      this.dailyForm.reset();
    }
  }

  close(): void {
    this.closed.emit();
  }

  submit(): void {
    const forms = [this.attendanceForm, this.excessForm, this.hourlyForm, this.dailyForm];
    const form = forms[this.currentTabIndex];
    if (!form) return;

    if (form.invalid) {
      Object.values(form.controls).forEach((c) => {
        c.markAsDirty();
        c.updateValueAndValidity({ onlySelf: true });
      });
      return;
    }

    console.log(`[RequestPermission] ${TABS[this.currentTabIndex]}:`, form.value);
    this.close();
  }
}
