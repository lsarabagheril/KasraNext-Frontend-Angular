import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';
import { RootState } from '../../store';
import { setIsShowMenuListDrawer } from '../../store/app.actions';

interface MenuItem {
  key: string;
  link: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, NzIconModule, NzTooltipModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  private store = inject(Store<RootState>);
  private router = inject(Router);

  readonly menuList: MenuItem[] = [
    { key: 'operation', link: '/operation', label: 'Operation', icon: 'dashboard' },
    { key: 'todayStatus', link: '/todayStatus', label: 'Today Status', icon: 'team' },
    { key: 'cartable', link: '/cartable', label: 'Cartable', icon: 'inbox' },
  ];

  onItemClick(item: MenuItem): void {
    this.router.navigateByUrl(item.link);
    // close mobile drawer after navigation
    this.store.dispatch(setIsShowMenuListDrawer({ isShow: false }));
  }

  isActive(link: string): boolean {
    return this.router.url === link;
  }
}
