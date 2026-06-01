import { createReducer, on } from '@ngrx/store';
import {
  setActiveTab,
  setAppTheme,
  setBreadcrumb,
  setBreadcrumbLastItemLabel,
  setChangeLanguage,
  setCustomDrawerOpen,
  setGlobalError,
  setIsLoadWith460,
  setIsShowMenuListDrawer,
  setIsTabEnabled,
  setMessage,
  setOption,
  setPagination,
  setPaginationSize,
  setUserInfo,
  setUserProfile,
} from './app.actions';
import { AppState } from './app.state';

const initialState: AppState = {
  changeLanguage: 'en-US',
  appTheme: (localStorage.getItem('theme') as 'dark' | 'light') === 'dark' ? 'dark' : 'light',
  userInfo: {},
  userProfile: {},
  breadcrumb: [],
  breadcrumbLastItemLabel: '',
  permission: {
    data: [],
    loading: false,
    error: null,
  },
  message: {
    type: null,
    text: null,
    duration: null,
  },
  pagination: {
    pageSize: 10,
    pageNumber: 1,
  },
  isShowMenuListDrawer: false,
  globalError: null,
  activeTab: 'myOperation',
  isTabEnabled: false,
  isShowCustomDrawer: false,
  option: {
    loading: null,
    error: null,
    id: 0,
    categoryId: 0,
    value: '',
    description: '',
    variable: '',
    type: '',
  },
  isLoadWith460: false,
};

export const appReducer = createReducer(
  initialState,

  on(setChangeLanguage, (state, { language }) => ({
    ...state,
    changeLanguage: language,
  })),

  on(setAppTheme, (state, { theme }) => ({
    ...state,
    appTheme: theme,
  })),

  on(setUserInfo, (state, { userInfo }) => ({
    ...state,
    userInfo,
  })),

  on(setUserProfile, (state, { userProfile }) => ({
    ...state,
    userProfile,
  })),

  on(setBreadcrumb, (state, { breadcrumb }) => ({
    ...state,
    breadcrumb,
  })),

  on(setBreadcrumbLastItemLabel, (state, { label }) => ({
    ...state,
    breadcrumbLastItemLabel: label,
  })),

  on(setMessage, (state, { message }) => ({
    ...state,
    message: { id: Date.now(), ...message },
  })),

  on(setPagination, (state, { pagination }) => ({
    ...state,
    pagination: {
      pageSize: pagination.pageSize ?? state.pagination.pageSize,
      pageNumber: pagination.pageNumber ?? state.pagination.pageNumber,
    },
  })),

  on(setPaginationSize, (state, { pageSize }) => ({
    ...state,
    pagination: { ...state.pagination, pageSize },
  })),

  on(setIsShowMenuListDrawer, (state, { isShow }) => ({
    ...state,
    isShowMenuListDrawer: isShow,
  })),

  on(setGlobalError, (state, { error }) => ({
    ...state,
    globalError: error,
  })),

  on(setActiveTab, (state, { tab }) => ({
    ...state,
    activeTab: tab,
  })),

  on(setIsTabEnabled, (state, { isEnabled }) => ({
    ...state,
    isTabEnabled: isEnabled,
  })),

  on(setCustomDrawerOpen, (state, { isOpen }) => ({
    ...state,
    isShowCustomDrawer: isOpen,
  })),

  on(setOption, (state, { option }) => ({
    ...state,
    option: { ...state.option, ...option },
  })),

  on(setIsLoadWith460, (state, { isLoad }) => ({
    ...state,
    isLoadWith460: isLoad,
  }))
);
