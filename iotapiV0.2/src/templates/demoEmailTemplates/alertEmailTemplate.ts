import { UI_URL } from '@src/config';

export const AlertEmailTemplateWithoutImages = (
  userName: string,
  tagName: string = 'Speed',
  alertType: string,
  threshold: string,
  dateTime: string,
  companyName: string,
): string => {
  return `
    <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Alert Notification</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Poppins', sans-serif;
            background-color: #f4f4f4;
            color: #333;
            padding: 20px;
            margin: 0;
        }
        p{
            margin:0px;
        }
        .fontFamily{
            font-family: 'Poppins', sans-serif;
        }
       .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #fff;
            border-radius: 10px;
            overflow: hidden;
        } 
        .header {
            background-color: rgb(3, 184, 245);
            padding: 20px;
            text-align: center;
            color: white;
        }
        .header h1 {
            color: #ffffff;
            margin: 0;
            font-size: 28px;
        }
        .content {
            margin:40px;
            padding: 32px;
            border-radius: 10px;
            border: 2px solid #ADD8E6;
        }
        .content h2 {
            font-size: 24px;
            color: #000;
            margin-bottom: 28px;
            text-align:center
        }
        .content .greetings {
            font-weight:500
        }
        .content p {
            font-size: 16px;
            color: #000;
            margin: 12px 0;
        }

        .alert-box{
            padding:24px 48px;
            background-color: #fff;
            border-radius: 10px;
            border: 2px solid #ADD8E6;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            margin:40px 0px;
        }
        
        .alert-box p {
            margin: 8px 0;
            font-size: 16px;
            color: #333;
        }
        .alert-box .title{
            margin:0px;
            font-size:16px;
            font-weight:700;
            text-align:center;
            margin-bottom:24px;
        }
        .alert-box .url-container {
            width:"100%";
            display:-webkit-flex;
            margin-top:35px;
            margin-bottom:20px;
            cursor: pointer;
        }
        .alert-box .url {
            background-color: #099bd7;
            color: white;
            border: none;
            padding: 12px 24px;
            font-size: 16px;
            border-radius: 8px;
            cursor: pointer;
            text-decoration:none;
            margin:auto
        }       
        .thank-you {
            text-align: right; 
            margin-top: 20px; 
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="inner-container">
            <div class="header">
                <h1 >${companyName}</h1>
            </div>

            <div class="content">
                <h2 >Alert Notification</h2>
                <p><strong>Dear ${userName},</strong></p>
                <p>We wanted to notify you that a high alert has been triggered in your account, which requires your attention.</p>

                <div class="alert-box">
                    <strong><p class="title">Alert Details:</p></strong>
                    <strong><p style="font-weight:600;">Alert Type: ${tagName}</p></strong>
                    <strong><p style="font-weight:600;">Alert Type: ${alertType}</p></strong>
                    <strong><p style="font-weight:600;">Threshold Exceeded: ${threshold}</p></strong>
                    <strong><p style="font-weight:600;">Date & Time: ${dateTime}</p></strong>
                    <table width="100%" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                            <td align="center">
                                <div class="url-container">
                                    <a href="${UI_URL}" class='url'>Click Here</a>
                                </div>
                            </td>
                        </tr>
                    </table>
                </div>

                <p style="font-weight:400;">What to do next:</p>
                <ol type="1">
                    <li>Review the data:  Log into your account and check the relevant details under the Alerts Section.</li>
                    <li>Take Immediate Action: Assess the situation and take any necessary corrective actions.</li>
                    <li>Update Notification Settings: If needed, adjust your high alert thresholds in the Settings menu to better suit your needs.</li>
                </ol>

                <div class="thank-you">
                    <p>Thank you for joining us,</p>
                    <p style="margin:0px">The ${companyName} Team</p>
                </div>
            </div>
        </div>
    </div>
</body>

</html>
  `;
};
