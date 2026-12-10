export const generateForgetPasswordEmailTemplate = (resetPasswordUrl) => {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Password Reset</title>
    </head>

    <body style="
        margin: 0;
        padding: 0;
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
    ">

        <div style="
            max-width: 600px;
            margin: 30px auto;
            background-color: #ffffff;
            border-radius: 10px;
            overflow: hidden;
        ">

            <div style="
                background-color: #2563eb;
                color: white;
                text-align: center;
                padding: 25px;
            ">
                <h1 style="margin: 0;">FYP Management System</h1>
                <p>Password Reset Request</p>
            </div>

            <div style="padding: 30px; color: #333333;">

                <h2>Dear User,</h2>

                <p>
                    We received a request to reset your password.
                    Click the button below to create a new password.
                </p>

                <div style="text-align: center; margin: 30px 0;">
                    <a href="${resetPasswordUrl}" style="
                        display: inline-block;
                        padding: 14px 25px;
                        background-color: #2563eb;
                        color: #ffffff;
                        text-decoration: none;
                        border-radius: 6px;
                        font-weight: bold;
                    ">
                        Reset Password
                    </a>
                </div>

                <p>
                    If the button does not work, copy and paste this link
                    into your browser:
                </p>

                <p style="word-break: break-all;">
                    <a href="${resetPasswordUrl}">
                        ${resetPasswordUrl}
                    </a>
                </p>

                <p>
                    If you did not request a password reset, you can
                    safely ignore this email.
                </p>

                <p>
                    For security reasons, this link should expire after
                    a limited time.
                </p>

                <p>Regards,<br>FYP Management System Team</p>

            </div>

            <div style="
                background-color: #f8fafc;
                text-align: center;
                padding: 15px;
                color: #666666;
                font-size: 12px;
            ">
                &copy; ${new Date().getFullYear()} FYP Management System.
                All rights reserved.
            </div>

        </div>

    </body>
    </html>
    `
};