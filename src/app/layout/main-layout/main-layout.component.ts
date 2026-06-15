import { Component, OnInit, OnDestroy, inject, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';

import { RootState } from '../../store';
import { selectAppTheme, selectIsMenuListDrawerOpen } from '../../store/app.selectors';
import { setAppTheme, setIsShowMenuListDrawer } from '../../store/app.actions';
import { SidebarComponent } from '../sidebar/sidebar.component';

const MOBILE_BREAKPOINT = 768;
const SIDEBAR_WIDTH = 309;

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    NzDrawerModule,
    SidebarComponent,
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent implements OnInit, OnDestroy {
  private store = inject(Store<RootState>);
  private subs = new Subscription();

  readonly sidebarWidth = SIDEBAR_WIDTH;
  isMobile = window.innerWidth <= MOBILE_BREAKPOINT;
  isDrawerOpen$ = this.store.select(selectIsMenuListDrawerOpen);

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth <= MOBILE_BREAKPOINT;
  }

  ngOnInit(): void {
    // Sync theme from localStorage — same logic as React MainLayout
    const saved = localStorage.getItem('theme');
    const theme = saved === 'dark' ? 'dark' : 'light';
    this.store.dispatch(setAppTheme({ theme }));

    this.subs.add(
      this.store.select(selectAppTheme).subscribe((t) => {
        document.documentElement.setAttribute('data-theme', t);
        localStorage.setItem('theme', t);
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  closeDrawer(): void {
    this.store.dispatch(setIsShowMenuListDrawer({ isShow: false }));
  }
}
