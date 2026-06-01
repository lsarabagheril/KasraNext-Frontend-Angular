import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { NzResultModule } from 'ng-zorro-antd/result';
import { NzButtonModule } from 'ng-zorro-antd/button';

type ErrorStatus = '404' | '403' | '500' | '503';

@Component({
  selector: 'app-error',
  standalone: true,
  imports: [CommonModule, NzResultModule, NzButtonModule],
  template: `
    <nz-result
      [nzStatus]="status"
      [nzTitle]="status"
      [nzSubTitle]="subtitle"
    >
      <div nz-result-extra>
        <button nz-button nzType="primary" (click)="goBack()">Back</button>
      </div>
    </nz-result>
  `,
  styles: [`
    :host {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
      min-height: 400px;
    }
  `],
})
export class ErrorComponent implements OnInit {
  status: ErrorStatus = '404';
  subtitle = 'The page you visited does not exist.';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const s = params['status'];
      if (s === '403' || s === '500' || s === '503') {
        this.status = s;
      } else {
        this.status = '404';
      }
      this.subtitle = this.getSubtitle(this.status);
    });
  }

  goBack(): void {
    window.history.back();
  }

  private getSubtitle(status: ErrorStatus): string {
    const map: Record<ErrorStatus, string> = {
      '404': 'The page you visited does not exist.',
      '403': 'You are not authorized to access this page.',
      '500': 'The server encountered an error.',
      '503': 'The service is temporarily unavailable.',
    };
    return map[status];
  }
}
