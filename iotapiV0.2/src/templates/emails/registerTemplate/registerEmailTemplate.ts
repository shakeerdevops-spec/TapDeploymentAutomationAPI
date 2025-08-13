const registerEmailTemplate = (username: string, otp: string, email: string, companyName: string) => {
  return `
   <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome Email</title>
</head>

<body style="font-family: 'Poppins', sans-serif; background-color: #f4f4f4; color: #333; padding: 20px;">
    <div
        style="max-width: 600px; margin: 0 auto; background-color: #fff; border-radius: 20px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
        <header
            style="background-color: rgb(3, 184, 245); display: flex; justify-content: center; border-top-left-radius: 20px; border-top-right-radius: 20px;">
            <div
                style="display: flex; justify-content: space-between; align-items: center; width: 100%; padding: 10px;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/headerFrame.png" alt="Left Image" style="width: 127px; height: 94px;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/headerLogo.png" alt="Logo" style="width: 191px; height: 121px;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/headerFrame2.png" alt="Right Image" style="width: 127px; height: 94px;">
            </div>
        </header>

        <div style="padding: 32px;">
            <div
                style="text-align: center; margin-bottom: 20px; display: flex; flex-direction: column; align-items: center; gap: 24px;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/success.png" alt="Success" style="max-width: 100px;">
                <h2 style="font-size: 24px; color: #333; margin-bottom: 10px;">You’ve Successfully Registered!</h2>
            </div>

            <div style="margin-top: 32px;">
                <h2 style="font-size: 16px; color: #000; margin-bottom: 10px; font-weight: 500;">Hi Team,</h2>
                <p style="line-height: 1.6; margin-bottom: 15px; font-weight: 400 ;color: #000;">We’re excited to
                    welcome you to
                    ${companyName}! Your
                    account has been successfully created. You can now access all the features and services we offer.
                    Here are your account details:</p>
            </div>

            <div
                style="background-color: white; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); padding: 15px; margin-bottom: 28px; font-size: 16px; border-radius: 16px; border: 2px solid lightblue;display: flex; flex-direction: column;align-items: center;justify-content: center;">
                <p
                    style="width: 70%; text-align: center; font-weight: 500; padding-bottom: 20px; font-size: 16px; color: #000;">
                    Please use this OTP to log in and set up your permanent password.</p>
                <p><b>Username:</b> ${username}</p>
                <p><b>OTP:</b> ${otp}</p>
                <a href="[Login Link]"
                    style="display: inline-block; width: 144px; height: 52px; background: #099bd7; font-size: 20px; color: white; font-weight: 500; border-radius: 8px; margin-top: 24px; text-align: center; line-height: 52px; text-decoration: none;">Login</a>

            </div>

            <div style=" font-size: 16px;font-weight: 400;color: #000;">
                <p>What to do next:</p>
                <ol>
                    <li>Log In: Go to [Login Link] and enter your username and OTP.</li>
                    <li>Set a Password: Once logged in, follow the instructions to set a secure password.</li>
                    <li>Explore: Start exploring the features of your new account!</li>
                </ol>
            </div>

            <div
                style="display: flex; flex-direction: column; align-items: end;  text-align: left;color: #000;font-size: 16px;font-weight: 400; ">
                <p style=' padding: 1%; margin: 0%;'>Thank you for joining us,</p>
                <p style=' padding: 1%; margin: 0%;'>The ${companyName} Team</p>
            </div>
        </div>

        <div
            style="display: flex; flex-direction: row; align-items: center; justify-content: space-between; background-color: #faf9f9; padding: 32px;">
            <div style="font-size: 12px; color: #000000; width: 50%; padding: 12px; font-weight: 400;">This email was
                sent to ${email}. You received this email because you subscribed to our newsletter.</div>
            <div style="font-size: 12px; color: #000000; width: 50%; padding: 12px; font-weight: 400;">Zyxan
                Technologies, 4th floor, Alluri Trade center, Vivekananda Nagar colony, KPHB colony, Hyderabad-72.</div>
        </div>

        <footer
            style="background-color: rgb(3, 184, 245); padding: 20px 0; display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 24px; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px;">
            <div style="display: flex;  gap: 10px; align-items: center; justify-content: space-around;">
                <p style="font-size: 12px; cursor: pointer; text-align: center; color: #fbfbfb;">Unsubscribe</p>
                <p style="font-size: 12px; cursor: pointer; text-align: center; color: #fbfbfb; border-left: 1px solid white; border-right: 1px solid white; padding-left: 10px; padding-right: 10px;"
                    id="supportingtext">
                    Privacy</p>
                <p style="font-size: 12px; cursor: pointer; text-align: center; color: #fbfbfb;">Help</p>
            </div>
            <div style="font-size: 12px; color: #fbfbfb;">&copy; 2024 ${companyName}. All Rights Reserved.</div>
            <div style="display: flex; gap: 10px; align-items: center; justify-content: space-around;">
                <img src="http://20.244.34.145:8241/iothub-cloud-api/src/templates/emails/images/facebook.png" alt="Facebook" style="width: 15px; height: 15px;">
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

export default registerEmailTemplate;
