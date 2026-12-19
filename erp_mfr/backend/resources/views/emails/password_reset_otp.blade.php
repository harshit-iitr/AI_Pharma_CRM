<!DOCTYPE html>
<html>
<head>
    <title>Password Reset OTP</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4f7f6; padding: 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <h2 style="color: #4f46e5; margin-bottom: 20px;">HiSoft ERP - Password Reset</h2>
        <p style="font-size: 16px; color: #333;">Hi {{ $user->name }},</p>
        <p style="font-size: 16px; color: #333;">You are receiving this email because we received a password reset request for your account. Please use the following One-Time Password (OTP) to complete the process. This code is valid for 15 minutes.</p>
        
        <div style="margin: 30px 0; padding: 15px; background-color: #f3f4f6; text-align: center; border-radius: 8px;">
            <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #1f2937;">{{ $otp }}</span>
        </div>

        <p style="font-size: 14px; color: #666;">If you did not request a password reset, no further action is required.</p>
        <br>
        <p style="font-size: 14px; color: #666;">Best Regards,<br>HiSoft ERP Team</p>
    </div>
</body>
</html>
