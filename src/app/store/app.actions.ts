import { createAction, props } from '@ngrx/store';
import { AppTheme, IMessage, IOption, IPagination } from './app.state';

export const setChangeLanguage = createAction(
  '[App] Set Change Language',
  props<{ language: string }>()
);

export const setAppTheme = createAction(
  '[App] Set App Theme',
  props<{ theme: AppTheme }>()
);

export const setUserInfo = createAction(
  '[App] Set User Info',
  props<{ userInfo: Record<string, unknown> }>()
);

export const setUserProfile = createAction(
  '[App] Set User Profile',
  props<{ userProfile: Record<string, unknown> }>()
);

export const setBreadcrumb = createAction(
  '[App] Set Breadcrumb',
  props<{ breadcrumb: unknown[] }>()
);

export const setBreadcrumbLastItemLabel = createAction(
  '[App] Set Breadcrumb Last Item Label',
  props<{ label: string }>()
);

export const setMessage = createAction(
  '[App] Set Message',
  props<{ message: IMessage }>()
);

export const setPagination = createAction(
  '[App] Set Pagination',
  props<{ pagination: Partial<IPagination> }>()
);

export const setPaginationSize = createAction(
  '[App] Set Pagination Size',
  props<{ pageSize: number }>()
);

export const setIsShowMenuListDrawer = createAction(
  '[App] Set Is Show Menu List Drawer',
  props<{ isShow: boolean }>()
);

export const setGlobalError = createAction(
  '[App] Set Global Error',
  props<{ error: number | null }>()
);

export const setActiveTab = createAction(
  '[App] Set Active Tab',
  props<{ tab: string }>()
);

export const setIsTabEnabled = createAction(
  '[App] Set Is Tab Enabled',
  props<{ isEnabled: boolean }>()
);

export const setCustomDrawerOpen = createAction(
  '[App] Set Custom Drawer Open',
  props<{ isOpen: boolean }>()
);

export const setOption = createAction(
  '[App] Set Option',
  props<{ option: Partial<IOption> }>()
);

export const setIsLoadWith460 = createAction(
  '[App] Set Is Load With 460',
  props<{ isLoad: boolean }>()
);
