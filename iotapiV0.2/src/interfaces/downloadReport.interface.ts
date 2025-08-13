import * as XLSX from 'sheetjs-style';

export interface IDownloadReportData {
  name: string;
  age: number;
  email: string;
}

export interface IExcelReq {
  data: any[];
  fileName: string;
  sheetName: string;
  rowStartsFrom?: number;
  title?: string;
  titleSize?: number;
  colsLength?: number;
  colWidths?: { wch: number }[];
  addMoreInfo?: (ws: XLSX.WorkSheet) => void;
  addMoreWorkSheets?: (ws: XLSX.WorkBook) => void;
}
