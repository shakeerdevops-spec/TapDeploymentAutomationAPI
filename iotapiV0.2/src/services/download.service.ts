import * as XLSX from 'sheetjs-style';

import { AlarmHistoryRepository, TagHistoryRepository } from '@src/repositories';
import { DownloadAlarmHistoryDTO, DownloadReportsDTO } from '@src/validators';
import { IAlarmHistoryEachDocument, IReport, IReportsSummary } from '@src/interfaces';
import { addReportsSummaryWorkSheet, addTagsReportHeaders } from '@src/utils/excelUtilities';
import { generateCsvFile, generateExcelFile, generatePdfFile } from '@src/utils/downloadReports';
import { getReportsDataAggregation, getReportsSummaryAggregation } from '@src/aggregations/tagHistory';

import { DOWNLOAD_FILE_NAMES } from '@src/constants';
import { getAlarmHistoryAggregation } from '@src/aggregations';
import { getAlarmHistoryPdfTemplate } from '@src/templates/pdfTemplates/alarmHistoryPdfTemplate';
import { getReportsPdfTemplate } from '@src/templates/pdfTemplates/reportsPdfTemplate';

class DownloadService {
  private tagHistoryRepository: TagHistoryRepository;
  private alarmHistoryRepository: AlarmHistoryRepository;
  constructor(
    tagHistoryRepository: TagHistoryRepository = new TagHistoryRepository(),
    alarmHistoryRepository: AlarmHistoryRepository = new AlarmHistoryRepository(),
  ) {
    this.tagHistoryRepository = tagHistoryRepository;
    this.alarmHistoryRepository = alarmHistoryRepository;
  }
  public async generateTagsReport(reqQuery: DownloadReportsDTO): Promise<string | null> {
    const { format, startDate, endDate, startTime = '00:00:00', endTime = '23:59:59', interval } = reqQuery;
    const reqData = { startDate, endDate, startTime, endTime, limit: -1, interval };

    const reportsAggregation = getReportsDataAggregation(reqData, false);
    const respData = (await this.tagHistoryRepository.aggregate(reportsAggregation)) as unknown as IReport[];

    const summaryAggregation = getReportsSummaryAggregation(reqQuery);
    const summary = (await this.tagHistoryRepository.aggregate(summaryAggregation)) as unknown as IReportsSummary[];

    const fileName = `${DOWNLOAD_FILE_NAMES.TAGS_REPORT}_${startDate}_to_${endDate}`;

    if (respData?.length > 0) {
      switch (format) {
        case 'pdf':
          const template = getReportsPdfTemplate(
            respData,
            summary,
            `${startDate} ${startTime}`,
            `${endDate} ${endTime}`,
          );
          return await generatePdfFile(template, fileName);
        case 'csv':
          return await generateCsvFile(respData, fileName);
        case 'xlsx':
          const colWidths = [{ wch: 20 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 12 }];
          const data = {
            data: respData,
            fileName,
            sheetName: DOWNLOAD_FILE_NAMES.TAGS_REPORT,
            rowStartsFrom: 3,
            colWidths,
            addMoreInfo: (ws: XLSX.WorkSheet) =>
              addTagsReportHeaders(
                ws,
                `${startDate} ${startTime}`,
                `${endDate} ${endTime}`,
                DOWNLOAD_FILE_NAMES.TAGS_REPORT,
                14,
                5,
              ),
            addMoreWorkSheets: (wb: XLSX.WorkBook) => {
              addReportsSummaryWorkSheet(wb, summary, 'Summary');
            },
          };
          return await generateExcelFile(data);
      }
    } else {
      return null;
    }
  }
  public async downloadAlarmHistory(reqQuery: DownloadAlarmHistoryDTO): Promise<string | null> {
    const { format, startDate, endDate, startTime = '00:00:00', endTime = '23:59:59' } = reqQuery;
    const reqData = { startDate, endDate, startTime, endTime, limit: -1 };

    const aggregation = getAlarmHistoryAggregation(reqData, false);
    const respData = (await this.alarmHistoryRepository.aggregateAlarmHistory(
      aggregation,
    )) as unknown as IAlarmHistoryEachDocument[];

    const fileName = `${DOWNLOAD_FILE_NAMES.ALARM_HISTORY}_${startDate}_to_${endDate}`;

    if (respData.length > 0) {
      switch (format) {
        case 'pdf':
          const template = getAlarmHistoryPdfTemplate(respData, `${startDate} ${startTime}`, `${endDate} ${endTime}`);
          return await generatePdfFile(template, fileName);

        case 'csv':
          return await generateCsvFile(respData, 'alarm_history');

        case 'xlsx':
          const colWidths = [{ wch: 20 }, { wch: 20 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 15 }];
          const data = {
            data: respData,
            fileName,
            sheetName: DOWNLOAD_FILE_NAMES.ALARM_HISTORY,
            rowStartsFrom: 3,
            title: DOWNLOAD_FILE_NAMES.ALARM_HISTORY,
            titleSize: 14,
            colsLength: 6,
            colWidths,
            addMoreInfo: (ws: XLSX.WorkSheet) =>
              addTagsReportHeaders(
                ws,
                `${startDate} ${startTime}`,
                `${endDate} ${endTime}`,
                DOWNLOAD_FILE_NAMES.ALARM_HISTORY,
                14,
                6,
              ),
          };
          return await generateExcelFile(data);
        default:
          return null;
      }
    }
    return null;
  }
}

export default DownloadService;
