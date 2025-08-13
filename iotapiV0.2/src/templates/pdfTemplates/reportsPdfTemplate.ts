import { IReport, IReportsSummary } from '@src/interfaces';

const getReportsPdfTemplate = (data: IReport[], summary: IReportsSummary[], startDate: string, endDate: string) => {
  const html = `
    <html>
      <head>
        <style>
            body {
                font-family: 'Poppins', sans-serif;
                margin: 0;
                padding: 20px;
            }
            h2 {
                text-align: center;
            }
            table {
                width: 100%;
                border-collapse: collapse;
            }
            th {
                font-size:18px;
            }
            th, td {
                border: 1px solid black;
                text-align: center;
                padding: 8px;
                width: 20%; 
            }
            .summary {
                margin-top:20px
            }
            .summary th, td {
                border: 1px solid black;
                text-align: center;
                padding: 8px;
                width: 25%; 
            }
        </style>
      </head>
      <body>
        <h2>Tags Report</h2>
        <table style="margin-bottom:8px">
            <tbody>
                <tr>
                    <td style="width:50%;text-align: right;border:0px;font-size:18px;font-weight:600">
                        Start Date : ${startDate}
                    </td>
                    <td style="width:50%;text-align: left;border:0px;font-size:18px;font-weight:600">
                        End Date : ${endDate}
                    </td>
                </tr>
            </tbody>
        </table>
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Level</th>
                    <th>Speed</th>
                    <th>Vibration</th>
                    <th>Temperature</th>
                </tr>
            </thead>
            <tbody>
                ${data
                  .map(
                    (item: IReport) => `
                    <tr>
                        <td>${item.date}</td>
                        <td>${item.Level}</td>
                        <td>${item.Speed}</td>
                        <td>${item.Vibration}</td>
                        <td>${item.Temperature}</td>
                    </tr>
                `,
                  )
                  .join('')}
            </tbody>
        </table>
        <div class="summary">
            <h2>Reports Summary</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Min Value</th>
                        <th>Max Value</th>
                        <th>Average</th>
                    </tr>
                </thead>
                <tbody>
                    ${summary
                      .map(
                        (item: IReportsSummary) => `
                        <tr>
                        <td>${item.name}</td>
                        <td>${item.min}</td>
                        <td>${item.max}</td>
                        <td>${item.average}</td>
                        </tr>
                    `,
                      )
                      .join('')}
                </tbody>
            </table>
        </div>
      </body>
    </html>
  `;

  return html;
};

export { getReportsPdfTemplate };
