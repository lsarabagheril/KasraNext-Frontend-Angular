export type AppTheme = 'light' | 'dark';
export type MessageType = 'error' | 'success' | 'info';

export interface IMessage {
  id?: number;
  type: MessageType | null;
  text: string | null;
  duration?: number | null;
}

export interface IPagination {
  pageSize: number;
  pageNumber: number;
}

export interface IPermission {
  error: string | null;
  loading: boolean;
  data: string[];
}

export interface IOption {
  error: string | null;
  loading: boolean | null;
  id: number;
  categoryId: number;
  value: string;
  description: string;
  variable: string;
  type: string;
}

export interface AppState {
  changeLanguage: string;
  appTheme: AppTheme;
  userInfo: Record<string, unknown>;
  userProfile: Record<string, unknown>;
  breadcrumb: unknown[];
  breadcrumbLastItemLabel: string;
  permission: IPermission;
  message: IMessage;
  pagination: IPagination;
  isShowMenuListDrawer: boolean;
  globalError: number | null;
  activeTab: string;
  isTabEnabled: boolean;
  isShowCustomDrawer: boolean;
  option: IOption;
  isLoadWith460: boolean;
}
