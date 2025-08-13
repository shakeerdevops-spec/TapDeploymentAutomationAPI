import { IAlarmHistoryEachDocument } from '@src/interfaces';

const getAlarmHistoryPdfTemplate = (data: IAlarmHistoryEachDocument[], startDate: string, endDate: string) => {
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
        <h2>Alarm History</h2>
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
                    <th style="width: 20%; ">Start Date</th>
                    <th style="width: 20%; ">End Date</th>
                    <th style="width: 15%; ">Duration</th>
                    <th style="width: 10%; ">Min Value</th>
                    <th style="width: 10%; ">Max Value</th>
                    <th style="width: 25%; ">Description</th>
                </tr>
            </thead>
            <tbody>
                ${data
                  .map(
                    (item: IAlarmHistoryEachDocument) => `
                    <tr>
                        <td style="width: 20%; ">${item.startDate}</td>
                        <td style="width: 20%; ">${item.endDate}</td>
                        <td style="width: 15%; ">${item.duration}</td>
                        <td style="width: 10%; ">${item.minimumValue}</td>
                        <td style="width: 10%; ">${item.maximumValue}</td>
                        <td style="width: 25%; ">${item.description}</td>
                    </tr>
                `,
                  )
                  .join('')}
            </tbody>
        </table>
       
      </body>
    </html>
  `;

  return html;
};

export { getAlarmHistoryPdfTemplate };
