<!DOCTYPE html>
<html>
<head>
    <title>{{ $customSubject ?? 'Your OTP Code' }}</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 40px 0;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
        <tr>
            <td style="background-color: #0d9488; padding: 30px; text-align: center;">
                <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Hyper Info Soft</h1>
            </td>
        </tr>
        <tr>
            <td style="padding: 40px 30px;">
                <p style="margin: 0 0 20px 0; font-size: 16px; color: #334155;">Hello,</p>
                <p style="margin: 0 0 30px 0; font-size: 16px; color: #334155; line-height: 1.5;">You requested an OTP for <strong>{{ $purpose }}</strong>. Please use the following 6-digit code to complete the process:</p>
                
                <div style="text-align: center; margin-bottom: 30px;">
                    <span style="display: inline-block; background-color: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 8px; padding: 15px 30px; font-size: 32px; font-weight: bold; color: #0f172a; letter-spacing: 4px;">{{ $otp }}</span>
                </div>
                
                <p style="margin: 0 0 20px 0; font-size: 14px; color: #64748b; line-height: 1.5;">This code will expire in 10 minutes. If you did not request this, please ignore this email.</p>
                
                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 30px 0;">
                
                <p style="margin: 0; font-size: 12px; color: #94a3b8; text-align: center;">
                    &copy; {{ date('Y') }} Hyper Info Soft. All rights reserved.
                </p>
            </td>
        </tr>
    </table>
</body>
</html>
