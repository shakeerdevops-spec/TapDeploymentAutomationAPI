export const AlertEmailTemplate = (
  userName: string,
  alertType: string,
  threshold: string,
  dateTime: string,
  companyName: string,
  userEmail: string,
) => {
  return `
    <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>alert Email</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700&display=swap" rel="stylesheet">
</head>

<body style="font-family: 'Poppins', sans-serif; background-color: #f4f4f4; color: #333; padding: 20px;">
    <div
        style="max-width: 600px; margin: 0 auto; background-color: #fff; border-radius: 20px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
        <header
            style="background-color: rgb(3, 184, 245); display: flex; justify-content: center; border-top-left-radius: 20px; border-top-right-radius: 20px;">
            <div
                style="display: flex; justify-content: space-between; align-items: center; width: 100%; max-width: 900px; padding: 10px; background-color: rgb(3, 184, 245);">
                <div style='margin-left: -10px;margin-top: -45px'>
                    <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/headerFrame.png" alt="Left Image" style="width: 127px; height: 94px;">
                </div>
                <div>
                    <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/headerLogo.png" alt="Logo" style="width: 191px; height: 121px;">
                </div>
                <div style='margin-right: -10px;margin-top: -45px;'>
                    <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/headerFrame2.png" alt="Right Image" style="width: 127px; height: 94px;">
                </div>
            </div>
        </header>

        <div style="padding: 32px;">
            <div
                style="text-align: center; margin-bottom: 20px; display: flex; flex-direction: column; align-items: center; justify-items: center; gap: 24px;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/bell.png" alt="Success" style="max-width: 100px;">
                <h2 style='font-weight: 700; color:#333333; font-size: 24px;'>Alert Notification</h2>
            </div>

            <div style="margin-top: 32px;">
                <h2 style="font-size: 16px; color: #000000; margin-bottom: 10px; font-weight: 500;">Dear ${userName},
                </h2>
                <p style="font-size: 16px; color: #000000; margin-bottom: 10px; font-weight: 400;">We wanted to notify
                    you that a High Alert has been triggered in your account for critical values that require your
                    attention.</p>
            </div>
            <div
                style="background-color: white; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); padding: 15px; margin-bottom: 28px;  border-radius: 16px; display: flex; flex-direction: column; align-items: center; justify-items: center; border: 2px solid lightblue; margin-top: 28px;">
                <p
                    style="width: 70%; text-align: center; font-weight: 500;  font-size: 16px; color: #000000; padding: 1%; margin: 0%;">
                    Alert Details:</p>
                <p
                    style="width: 70%; text-align: center; font-weight: 500;  font-size: 16px; color: #000000; padding: 1%; margin: 0%; ">
                    Alert Type: ${alertType}</p>
                <p
                    style="width: 70%; text-align: center; font-weight: 500;  font-size: 16px; color: #000000; padding: 1%; margin: 0%;">
                    Threshold Exceeded: ${threshold}</p>
                <p
                    style="width: 70%; text-align: center; font-weight: 500;  font-size: 16px; color: #000000; padding: 1%; margin: 0%;">
                    Date & Time: ${dateTime}</p>
                <button type="submit"
                    style="width: 144px; height: 52px; background: #099bd7; font-size: 16px; color: white; font-weight: 500; border: none; border-radius: 8px; margin-top: 24px; cursor: pointer;">Click
                    Here</button>
            </div>

            <div>
                <p>What to do next:</p>
                <ol style="margin-left: 20px; padding-left: 10px;">
                    <li style="margin-bottom: 20px;">Review the Data: Log into your account and check the relevant
                        details under the Alerts Section.</li>
                    <li style="margin-bottom: 20px;">Take Immediate Action: Assess the situation and take any necessary
                        corrective actions.</li>
                    <li style="margin-bottom: 20px;">Update Notification Settings: If needed, adjust your high alert
                        thresholds in the Settings menu to better suit your needs.</li>
                </ol>
            </div>

            <div style="display: flex; flex-direction: column; align-items: end;  text-align: left; ">
                <p style=' padding: 1%; margin: 0%;'>Thank you for joining us,</p>
                <p style=' padding: 1%; margin: 0%;'>The ${companyName} Team</p>
            </div>
        </div>

        <div
            style="display: flex; flex-direction: row; align-items: center; justify-content: space-between; background-color: #faf9f9; padding: 32px;">
            <div style="font-size: 12px; color: #000000; width: 50%; padding: 12px; font-weight: 400;">This email was
                sent to ${userEmail}. You received this email because you subscribed to our newsletter.</div>
            <div style="font-size: 12px; color: #000000; width: 50%; padding: 12px; font-weight: 400;">Zyxan
                Technologies, 4th floor, Alluri Trade center, Vivekananda Nagar colony, KPHB colony, Hyderabad-72.</div>
        </div>

        <footer
            style="background-color: rgb(3, 184, 245); padding: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px;">

            <div style="display: flex;  gap: 10px; align-items: center; justify-content: space-around;">
                <p style="font-size: 12px; cursor: pointer; text-align: center; color: #fbfbfb;">Unsubscribe</p>
                <p style="font-size: 12px; cursor: pointer; text-align: center; color: #fbfbfb; border-left: 1px solid white; border-right: 1px solid white; padding-left: 10px; padding-right: 10px;"
                    id="supportingtext">
                    Privacy</p>
                <p style="font-size: 12px; cursor: pointer; text-align: center; color: #fbfbfb;">Help</p>
            </div>

            <div style="font-size: 12px; color: #fbfbfb; padding-bottom: 10px;">&copy; 2024 ${companyName}. All Rights
                Reserved.</div>

            <div style="display: flex; gap: 10px; align-items: center; justify-content: space-around;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/facebook.png" alt="Facebook" style="width: 12px; height: 15px;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/insta.png" alt="Instagram" style="width: 15px; height: 15px;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/linkedin.png" alt="LinkedIn" style="width: 15px; height: 15px;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/twitter.png" alt="Twitter" style="width: 15px; height: 15px;">
            </div>
        </footer>
    </div>
</body>

</html>
  `;
};
