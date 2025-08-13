import advancedFormat from 'dayjs/plugin/advancedFormat';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

dayjs.extend(customParseFormat);
dayjs.extend(advancedFormat);
dayjs.extend(duration);

class DateFormatter {
  constructor() {}

  getCurrentYear(): number {
    return dayjs().year();
  }
  getDateRange(startDate: string, endDate: string): string[] {
    const start = dayjs(startDate);
    const end = dayjs(endDate);
    const dates = [];

    for (let date = start; date.isBefore(end.add(1, 'day')); date = date.add(1, 'day')) {
      dates.push(date.format('DD-MM-YYYY'));
    }

    return dates;
  }

  getMonthsOfYear(year: number) {
    const months = [];
    for (let i = 0; i < 12; i++) {
      const month = dayjs().year(year).month(i).format('MM-YYYY');
      months.push(month);
    }
    return months;
  }

  getYearStartAndEndDates = (year: number) => {
    const startDate = dayjs().year(year).month(0).date(1).format('YYYY-MM-DD');
    const endDate = dayjs().year(year).month(11).date(31).format('YYYY-MM-DD');
    return { startDate, endDate };
  };

  convertIstToUTC = (date: string, time: string) => {
    return new Date(new Date(date + `T${time}+0530`).toISOString());
  };
  formatDate(date: Date | string): string {
    return dayjs(date).format('DD-MM-YYYY hh:mm A');
  }
  formatDuration(seconds: number): string {
    const duration = dayjs.duration(seconds, 'seconds');
    const hours = String(duration.hours()).padStart(2, '0');
    const minutes = String(duration.minutes()).padStart(2, '0');
    const secs = String(duration.seconds()).padStart(2, '0');
    return `${hours}:${minutes}:${secs}`;
  }

  getFormattedDateTime(date: Date | string, format: string): string {
    return dayjs(date).format(format);
  }

  convertUtcToIst = (date: Date) => {
    return new Date(date).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false });
  };

  getDifferenceOfTwoDates = (date1: Date, date2: Date): number => {
    const Difference_In_Time = date1.getTime() - date2.getTime();
    return Math.round(Difference_In_Time / (1000 * 3600 * 24));
  };
}

export default new DateFormatter();
