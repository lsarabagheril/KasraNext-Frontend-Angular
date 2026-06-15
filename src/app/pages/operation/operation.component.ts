import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { FormsModule } from '@angular/forms';
import {
  SmallCardsComponent,
  DrawerTab,
} from '../../components/my-operation/small-cards/small-cards.component';
import { PermissionsStatusComponent } from '../../components/my-operation/permissions-status/permissions-status.component';
import { MonthlyCodesComponent } from '../../components/my-operation/monthly-codes/monthly-codes.component';
import { CardexStatusComponent } from '../../components/my-operation/cardex-status/cardex-status.component';
import { DailyOperationPackageComponent } from '../../components/my-operation/daily-operation-package/daily-operation-package.component';
import { RequestPermissionModalComponent } from '../../components/my-operation/request-permission-drawer/request-permission-drawer.component';
import { LinkPermissionModalComponent } from '../../components/my-operation/link-permission-modal/link-permission-modal.component';

import {
  ICardexStatusItem,
  IDailyOperationRow,
  IPermissionsStatusItem,
  IPersonInfo,
  IUserOperationSummaryItem,
} from '../../components/my-operation/my-operation.interfaces';

@Component({
  selector: 'app-operation',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzGridModule,
    NzCardModule,
    NzButtonModule,
    NzSelectModule,
    NzIconModule,
    NzCheckboxModule,
    SmallCardsComponent,
    PermissionsStatusComponent,
    MonthlyCodesComponent,
    CardexStatusComponent,
    DailyOperationPackageComponent,
    RequestPermissionModalComponent,
    LinkPermissionModalComponent,
  ],
  templateUrl: './operation.component.html',
  styleUrl: './operation.component.scss',
})
export class OperationComponent {
  // ── Person header ─────────────────────────────────────────────
  personInfo: IPersonInfo = { fName: 'Ali', lName: 'Mohammadi', roleTitle: 'Software Engineer' };

  selectedPerson: string | null = null;

  // ── Request Permission modal (button — 4 tabs) ─────────────────
  permissionModalVisible = false;

  onRequestPermission(): void {
    this.permissionModalVisible = true;
  }

  onPermissionModalClosed(): void {
    this.permissionModalVisible = false;
  }

  // ── Link Permission modal (card clicks — one form each) ────────
  linkModalType: DrawerTab | null = null;
  linkModalVisible = false;

  onCardClicked(tab: DrawerTab): void {
    this.linkModalType = tab;
    this.linkModalVisible = true;
  }

  onLinkModalClosed(): void {
    this.linkModalVisible = false;
    this.linkModalType = null;
  }
  selectedPeriod: string | null = null;
  requirePermission = false;

  personOptions = [
    { value: '1', label: 'Ali Mohammadi' },
    { value: '2', label: 'Sara Hosseini' },
    { value: '3', label: 'Reza Karimi' },
  ];
  periodOptions = [
    { value: '1403-01', label: '1403 / Month 1' },
    { value: '1403-02', label: '1403 / Month 2' },
    { value: '1403-03', label: '1403 / Month 3' },
  ];

  // ── SmallCards (summary stats) ─────────────────────────────────
  smallCards: IUserOperationSummaryItem[] = [
    { codeNameFa: 'اضافه کاری', codeNameEn: 'Excess Attendance', value: '02:30', hasCredit: true },
    {
      codeNameFa: 'کسر کار ساعتی',
      codeNameEn: 'Hourly Deduction',
      value: '00:00',
      hasCredit: false,
    },
    {
      codeNameFa: 'کسر کار روزانه',
      codeNameEn: 'Daily Deduction',
      value: '00:00',
      hasCredit: false,
    },
    { codeNameFa: 'مرخصی', codeNameEn: 'Leave', value: '01:00', hasCredit: false },
    { codeNameFa: 'ماموریت', codeNameEn: 'Mission', value: '00:00', hasCredit: false },
    { codeNameFa: 'غیبت', codeNameEn: 'Absence', value: '00:00', hasCredit: false },
  ];

  // ── Permissions Status ─────────────────────────────────────────
  permissionsCredits: IPermissionsStatusItem[] = [
    {
      code: '1',
      codeNameFa: 'مرخصی استحقاقی',
      codeNameEn: 'Annual Leave',
      value: '12 Days',
      hasCredit: false,
      flag: 1,
    },
    {
      code: '2',
      codeNameFa: 'مرخصی استعلاجی',
      codeNameEn: 'Sick Leave',
      value: '3 Days',
      hasCredit: false,
      flag: 2,
    },
    {
      code: '3',
      codeNameFa: 'بدون حقوق',
      codeNameEn: 'Unpaid Leave',
      value: '0 Days',
      hasCredit: false,
      flag: 3,
    },
    {
      code: '4',
      codeNameFa: 'ماموریت',
      codeNameEn: 'Mission',
      value: '2 Days',
      hasCredit: false,
      flag: 4,
    },
  ];

  // ── Monthly Codes ──────────────────────────────────────────────
  monthlyCodes: IUserOperationSummaryItem[] = [
    { codeNameFa: 'کارکرد ناخالص', codeNameEn: 'Gross Work', value: '160:00', hasCredit: false },
    { codeNameFa: 'اضافه کار', codeNameEn: 'Overtime', value: '10:30', hasCredit: false },
    { codeNameFa: 'غیبت', codeNameEn: 'Absence', value: '00:00', hasCredit: false },
    { codeNameFa: 'مرخصی', codeNameEn: 'Leave', value: '08:00', hasCredit: false },
    { codeNameFa: 'کسر کار', codeNameEn: 'Work Deduction', value: '00:00', hasCredit: false },
    { codeNameFa: 'کارکرد خالص', codeNameEn: 'Net Work', value: '170:30', hasCredit: false },
  ];

  // ── Cardex Status ──────────────────────────────────────────────
  cardex: ICardexStatusItem = { start: '15:30', added: '10:30', reduce: '05:00', result: '+20:30' };

  // ── Daily Operation table ──────────────────────────────────────
  dailyOps: IDailyOperationRow[] = [
    {
      id: 1,
      datestr: '1403/01/01',
      inOutComplete: '08:02 - 16:15',
      workingHours: '08:00',
      present: '08:13',
      incompleteAtt: '0',
      overtime: '00:13',
      overFlag: '0',
      shortage: '00:00',
      shortageflag: '0',
    },
    {
      id: 2,
      datestr: '1403/01/02',
      inOutComplete: '08:10 - 16:00',
      workingHours: '08:00',
      present: '07:50',
      incompleteAtt: '0',
      overtime: '00:00',
      overFlag: '0',
      shortage: '00:10',
      shortageflag: '1',
    },
    {
      id: 3,
      datestr: '1403/01/03',
      inOutComplete: '09:00 - 17:30',
      workingHours: '08:00',
      present: '08:30',
      incompleteAtt: '0',
      overtime: '00:30',
      overFlag: '0',
      shortage: '00:00',
      shortageflag: '0',
    },
    {
      id: 4,
      datestr: '1403/01/04',
      inOutComplete: '08:05 -',
      workingHours: '08:00',
      present: '00:00',
      incompleteAtt: '1',
      overtime: '00:00',
      overFlag: '0',
      shortage: '08:00',
      shortageflag: '1',
    },
    {
      id: 5,
      datestr: '1403/01/07',
      inOutComplete: '08:00 - 16:00',
      workingHours: '08:00',
      present: '08:00',
      incompleteAtt: '0',
      overtime: '00:00',
      overFlag: '0',
      shortage: '00:00',
      shortageflag: '0',
    },
    {
      id: 6,
      datestr: '1403/01/08',
      inOutComplete: '07:58 - 16:10',
      workingHours: '08:00',
      present: '08:12',
      incompleteAtt: '0',
      overtime: '00:12',
      overFlag: '0',
      shortage: '00:00',
      shortageflag: '0',
    },
    {
      id: 7,
      datestr: '1403/01/09',
      inOutComplete: '08:30 - 17:00',
      workingHours: '08:00',
      present: '08:30',
      incompleteAtt: '0',
      overtime: '00:30',
      overFlag: '0',
      shortage: '00:00',
      shortageflag: '0',
    },
    {
      id: 8,
      datestr: '1403/01/10',
      inOutComplete: '08:00 - 15:45',
      workingHours: '08:00',
      present: '07:45',
      incompleteAtt: '0',
      overtime: '00:00',
      overFlag: '0',
      shortage: '00:15',
      shortageflag: '1',
    },
    {
      id: 9,
      datestr: '1403/01/11',
      inOutComplete: '08:00 - 16:30',
      workingHours: '08:00',
      present: '08:30',
      incompleteAtt: '0',
      overtime: '00:30',
      overFlag: '0',
      shortage: '00:00',
      shortageflag: '0',
    },
    {
      id: 10,
      datestr: '1403/01/14',
      inOutComplete: '08:00 - 16:00',
      workingHours: '08:00',
      present: '08:00',
      incompleteAtt: '0',
      overtime: '00:00',
      overFlag: '0',
      shortage: '00:00',
      shortageflag: '0',
    },
  ];

  get filteredDailyOps(): IDailyOperationRow[] {
    if (!this.requirePermission) return this.dailyOps;
    return this.dailyOps.filter(
      (r) => r.shortageflag === '1' || Number(r.incompleteAtt) !== 0 || r.overFlag === '1',
    );
  }

  onRequirePermissionChange(checked: boolean): void {
    this.requirePermission = checked;
  }

  refreshing = false;

  onRefresh(): void {
    if (this.refreshing) return;
    this.refreshing = true;
    setTimeout(() => {
      this.refreshing = false;
    }, 800);
  }
}
