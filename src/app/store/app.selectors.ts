import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from './app.state';

export const selectAppFeature = createFeatureSelector<AppState>('app');

export const selectAppTheme = createSelector(
  selectAppFeature,
  (state) => state.appTheme
);

export const selectLanguage = createSelector(
  selectAppFeature,
  (state) => state.changeLanguage
);

export const selectGlobalError = createSelector(
  selectAppFeature,
  (state) => state.globalError
);

export const selectIsCustomDrawerOpen = createSelector(
  selectAppFeature,
  (state) => state.isShowCustomDrawer
);

export const selectIsMenuListDrawerOpen = createSelector(
  selectAppFeature,
  (state) => state.isShowMenuListDrawer
);

export const selectPagination = createSelector(
  selectAppFeature,
  (state) => state.pagination
);

export const selectMessage = createSelector(
  selectAppFeature,
  (state) => state.message
);

export const selectPermission = createSelector(
  selectAppFeature,
  (state) => state.permission
);

export const selectActiveTab = createSelector(
  selectAppFeature,
  (state) => state.activeTab
);

export const selectIsTabEnabled = createSelector(
  selectAppFeature,
  (state) => state.isTabEnabled
);

export const selectIsLoadWith460 = createSelector(
  selectAppFeature,
  (state) => state.isLoadWith460
);

export const selectUserInfo = createSelector(
  selectAppFeature,
  (state) => state.userInfo
);

export const selectUserProfile = createSelector(
  selectAppFeature,
  (state) => state.userProfile
);

export const selectBreadcrumb = createSelector(
  selectAppFeature,
  (state) => state.breadcrumb
);
