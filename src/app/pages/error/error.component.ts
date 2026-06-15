import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { NzResultModule } from 'ng-zorro-antd/result';
import { NzResultStatusType } from 'ng-zorro-antd/result';
import { NzButtonModule } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-error',
  standalone: true,
  imports: [CommonModule, NzResultModule, NzButtonModule],
  template: `
    <nz-result
      [nzStatus]="status"
      [nzTitle]="statusCode"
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
  // NzResultStatusType supports: 'success'|'error'|'info'|'warning'|'404'|'403'|'500'
  status: NzResultStatusType = '404';
  statusCode = '404';
  subtitle = 'The page you visited does not exist.';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const s = params['status'];
      this.statusCode = s || '404';

      if (s === '403') {
        this.status = '403';
      } else if (s === '500') {
        this.status = '500';
      } else {
        // 503 and anything else shown as 'error' with the real code in the title
        this.status = s === '503' ? 'error' : '404';
      }
      this.subtitle = this.getSubtitle(s);
    });
  }

  goBack(): void {
    window.history.back();
  }

  private getSubtitle(s: string): string {
    const map: Record<string, string> = {
      '404': 'The page you visited does not exist.',
      '403': 'You are not authorized to access this page.',
      '500': 'The server encountered an error.',
      '503': 'The service is temporarily unavailable.',
    };
    return map[s] ?? 'An unexpected error occurred.';
  }
}
