import * as XLSX from 'sheetjs-style';

import { IReportsSummary } from '@src/interfaces';

const addTagsReportHeaders = (
  ws: XLSX.WorkSheet,
  startDate: string,
  endDate: string,
  title: string,
  titleSize: number,
  colsLength: number,
) => {
  ws['A1'] = { v: title };
  ws['A1'].s = {
    font: { bold: true, sz: titleSize },
    alignment: { horizontal: 'center', vertical: 'center' },
  };

  const dateRow = startDate && endDate ? `Start Date: ${startDate}    End Date: ${endDate}` : '';
  ws['A2'] = {
    v: dateRow,
    s: {
      font: { bold: true },
      alignment: { horizontal: 'center', vertical: 'center' },
      outerHeight: 40,
    },
  };
  ws['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: colsLength - 1 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: colsLength - 1 } },
  ];
  ws['!rows'] = [{ hpx: 35 }, { hpx: 30 }, { hpx: 20 }];
};

const addReportsSummaryWorkSheet = (workbook: XLSX.WorkBook, data: IReportsSummary[], sheetName: string) => {
  const worksheet = XLSX.utils.json_to_sheet(data, {
    header: ['name', 'min', 'max', 'average'],
  });

  const headers = ['Name', 'Min', 'Max', 'Average'];
  headers.forEach((header, index) => {
    worksheet[XLSX.utils.encode_cell({ r: 0, c: index })] = {
      v: String(header).charAt(0).toUpperCase() + String(header).slice(1),
      s: { font: { bold: true }, alignment: { vertical: 'center' } },
    };
  });

  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
};

export { addTagsReportHeaders, addReportsSummaryWorkSheet };
