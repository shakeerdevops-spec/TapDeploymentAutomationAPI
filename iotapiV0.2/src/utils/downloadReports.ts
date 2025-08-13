import * as XLSX from 'sheetjs-style';
import * as pdfCreator from 'pdf-creator-node';

import { DOWNLOAD_DIR_PATH } from '@src/constants';
import { IExcelReq } from '@src/interfaces';
import fs from 'fs';
import fspromises from 'fs/promises';
import { parse as json2csvParse } from 'json2csv';
import path from 'path';

/**
 * Generates an Excel file from data and saves it to the file system.
 * @param data - The data to be included in the Excel file.
 * @param filename - The name of the file to be saved.
 * @returns The path to the saved Excel file.
 */

const createDownloadsFolder = async () => {
  const downloadsDir = path.join(__dirname, DOWNLOAD_DIR_PATH);
  await fspromises.mkdir(downloadsDir, { recursive: true });
};
export const generateExcelFile = async (data: IExcelReq): Promise<string> => {
  try {
    await createDownloadsFolder();
    let workbook: XLSX.WorkBook = XLSX.utils.book_new(); // Create a new workbook

    const ws: XLSX.WorkSheet = {};

    // If you want to add some more information like Title, Dates... pass addMoreInfo fn in params
    if (data.addMoreInfo) {
      data.addMoreInfo(ws);
    }

    // Adding JSON data to Sheet
    const worksheet = XLSX.utils.sheet_add_json(ws, data.data, {
      origin: data.rowStartsFrom ? `A${data.rowStartsFrom + 1}` : 'A1',
      skipHeader: true,
    });

    // Capitalizing headers 1st letter and making headers bold
    const headers = Object.keys(data.data[0]);
    headers.forEach((header, index) => {
      worksheet[XLSX.utils.encode_cell({ r: data.rowStartsFrom ? data.rowStartsFrom - 1 : 1, c: index })] = {
        v: String(header).charAt(0).toUpperCase() + String(header).slice(1),
        s: { font: { bold: true }, alignment: { vertical: 'center' } },
      };
    });

    // Setting columns width if available
    if (data.colWidths) {
      worksheet['!cols'] = data.colWidths;
    }

    XLSX.utils.book_append_sheet(workbook, worksheet, data.sheetName);

    if (data.addMoreWorkSheets) {
      data.addMoreWorkSheets(workbook);
    }
    const filePath = path.join(__dirname, DOWNLOAD_DIR_PATH, `${data.fileName}.xlsx`);
    XLSX.writeFile(workbook, filePath);
    return filePath;
  } catch (error) {
    throw new Error('Error generating Excel file'); //Throw an error if Excel generation fails
  }
};

/**
 * Generates a PDF report.
 * @param data - The data to include in the PDF.
 * @param fileName - The name of the file to save.
 * @returns The path to the generated file.
 */
export const generatePdfFile = async (html: string, fileName: string): Promise<string> => {
  await createDownloadsFolder();

  const options = { format: 'A4' }; // PDF options

  const document = {
    html,
    data: {},
    path: path.join(__dirname, DOWNLOAD_DIR_PATH, `${fileName}.pdf`), // Correct path configuration
  };

  try {
    // Ensure the output directory exists
    const outputPath = path.dirname(document.path);
    if (!fs.existsSync(outputPath)) {
      fs.mkdirSync(outputPath, { recursive: true });
    }

    await pdfCreator.create(document, options); // Generate PDF
    return document.path; // Return the path to the generated file
  } catch (error) {
    throw new Error('Error generating PDF');
  }
};
/**
 * Generates a CSV file.
 * @param data - The data to include in the CSV.
 * @param fileName - The name of the file to save.
 * @returns The path to the generated file.
 */
export const generateCsvFile = async (data: any[], fileName: string): Promise<string> => {
  try {
    await createDownloadsFolder();
    const csv = json2csvParse(data);
    const dir = path.join(__dirname, DOWNLOAD_DIR_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const outputPath = path.join(dir, `${fileName}.csv`);
    fs.writeFileSync(outputPath, csv);
    return outputPath;
  } catch (error) {
    throw new Error('Error generating CSV');
  }
};
