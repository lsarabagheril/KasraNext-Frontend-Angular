export interface IUserOperationSummaryItem {
  codeNameFa: string;
  codeNameEn: string;
  value: string;
  hasCredit: boolean;
}

export interface IPermissionsStatusItem {
  code: string;
  codeNameFa: string;
  codeNameEn: string;
  value: string;
  hasCredit: boolean;
  flag: number;
}

export interface ICardexStatusItem {
  start: string;
  added: string;
  reduce: string;
  result: string;
}

export interface IDailyOperationRow {
  id: number;
  datestr: string;
  inOutComplete: string;
  workingHours: string;
  present: string;
  incompleteAtt: string;
  overtime: string;
  overFlag: string;
  shortage: string;
  shortageflag: string;
}

export interface IPersonInfo {
  fName: string;
  lName: string;
  roleTitle: string;
}
