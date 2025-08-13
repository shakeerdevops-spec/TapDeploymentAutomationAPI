export const resetPasswordEmailTemplate = (
  userName: string,
  otp: number,
  email: string,
  companyName: string,
): string => {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Password</title>
    <style>
        body {
            font-family: 'Poppins', sans-serif;
            background-color: #f4f4f4;
            color: #333;
            padding: 20px;
            margin: 0;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #fff;
            border-radius: 10px;
            border: 2px solid #ADD8E6;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        .header {
            background-color: rgb(3, 184, 245);
            padding: 20px;
            text-align: center;
            color: white;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
        }
        .content {
            padding: 32px;
        }
        .content p {
            font-size: 16px;
            font-weight: 400;
            color: #000;
        }
       
        .instructions {
            font-size: 16px;
            color: #000;
            margin-bottom: 20px;
        }

        .otp-box {
            background-color: #f1f1f1;
            border: 1px solid #ccc;
            border-radius: 8px;
            padding: 15px;
            text-align: center;
            margin: 20px 0;
            font-size: 24px;
            font-weight: bold;
            color: rgb(3, 184, 245);
        }

        .otp-label {
            font-size: 16px;
            font-weight: 500;
            color: #000;
            margin-bottom: 10px;
            text-align: center;
        }

        .footer {
            background-color: #faf9f9;
            padding: 20px;
            font-size: 12px;
            text-align: left;
            color: #333;
            display: flex;
            justify-content: space-between;
        }
        .footer p {
            margin: 5px 0;
        }
        .thank-you {
            text-align: right; 
            margin-top: 20px; 
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h1>${companyName}</h1>
        </div>

        <div class="content">
            <h2>Reset Your Password</h2>
            <h3>Dear ${userName},</h3>
            <p>We’ve received a request to reset your password. To proceed, please use the One-Time Password (OTP) below to verify your identity and reset your password.</p>

            <div class="otp-label">Your OTP:</div>
            <div class="otp-box">${otp}</div>

            <p class="instructions">What to do next:</p>
            <ol class="instructions">
                <li>Enter the OTP on the password reset page.</li>
                <li>Create a new password for your account.</li>
                <li>Confirm your new password and log in.</li>
            </ol>

            <div class="thank-you">
                <p>Thank you for joining us,</p>
                <p>The ${companyName} Team</p>
            </div>
        </div>

        <div class="footer">
            <div>
                <p>This email was sent to ${email}. You received this email because you subscribed to our newsletter.</p>
            </div>
            <div>
                <p>${companyName}, 4th floor, Alluri Trade center, Vivekananda Nagar colony, KPHB colony, Hyderabad-72.</p>
            </div>
        </div>
    </div>
</body>

</html>
  `;
};

export default resetPasswordEmailTemplate;
