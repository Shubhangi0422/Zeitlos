const { Resend } = require('resend');

/**
 * Get a Resend client instance lazily.
 * If RESEND_API_KEY is missing, returns null instead of crashing.
 */
const getResendClient = () => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[EmailService] RESEND_API_KEY is not set in environment variables.');
    return null;
  }
  return new Resend(apiKey);
};

/**
 * Build the premium luxury ZEITLOS OTP email HTML
 */
const buildOTPEmailHTML = (otp) => `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ZEITLOS Password Reset Code</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F8F7F4;font-family:Georgia,serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F8F7F4;padding:40px 20px;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border:1px solid #111111;border-top:4px solid #D4AF37;max-width:600px;width:100%;">

            <!-- Header -->
            <tr>
              <td align="center" style="padding:36px 40px 24px;border-bottom:1px solid #e5e5e5;">
                <p style="margin:0;font-size:26px;font-weight:900;letter-spacing:0.3em;color:#111111;text-transform:uppercase;font-family:Georgia,serif;">
                  ZEITLOS
                </p>
                <p style="margin:6px 0 0;font-size:9px;letter-spacing:0.35em;color:#D4AF37;text-transform:uppercase;font-family:Helvetica,sans-serif;font-weight:700;">
                  STREETWEAR ATELIER
                </p>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:40px 40px 0;">
                <p style="margin:0 0 8px;font-size:20px;font-weight:bold;letter-spacing:0.15em;color:#111111;text-transform:uppercase;text-align:center;font-family:Georgia,serif;">
                  Password Reset Request
                </p>
                <p style="margin:0 0 32px;font-size:11px;letter-spacing:0.1em;color:#7A7A7A;text-transform:uppercase;text-align:center;font-family:Helvetica,sans-serif;">
                  A reset was requested for your ZEITLOS account
                </p>

                <!-- OTP label -->
                <p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.2em;color:#111111;text-transform:uppercase;text-align:center;font-family:Helvetica,sans-serif;">
                  Your verification code is:
                </p>

                <!-- OTP box -->
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td align="center">
                      <div style="display:inline-block;background-color:#F8F7F4;border:1.5px dashed #D4AF37;padding:22px 40px;margin:0 0 28px;">
                        <span style="font-size:38px;font-weight:900;letter-spacing:0.4em;color:#D4AF37;font-family:Helvetica,sans-serif;">
                          ${otp}
                        </span>
                      </div>
                    </td>
                  </tr>
                </table>

                <p style="margin:0 0 12px;font-size:13px;line-height:1.7;color:#555555;text-align:center;font-family:Helvetica,sans-serif;">
                  This code will <strong>expire in 5 minutes</strong>.
                </p>
                <p style="margin:0 0 40px;font-size:12px;line-height:1.7;color:#7A7A7A;text-align:center;font-family:Helvetica,sans-serif;">
                  If you did not request this password reset, please ignore this email.<br/>
                  Your account remains secure.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:24px 40px;border-top:1px solid #e5e5e5;text-align:center;">
                <p style="margin:0;font-size:10px;letter-spacing:0.15em;color:#7A7A7A;text-transform:uppercase;font-family:Helvetica,sans-serif;">
                  Team ZEITLOS &nbsp;&bull;&nbsp; &copy; 2026 ZEITLOS CO. &nbsp;&bull;&nbsp; PREMIUM OVERSIZED ESSENTIALS
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;

/**
 * Send a password reset OTP email using Resend.
 * @param {string} toEmail - Recipient email address
 * @param {string} otp - Plaintext 6-digit OTP (will be embedded in email, never stored)
 * @returns {Promise<object>} Resend response data
 * @throws {Error} If API key is missing or sending fails
 */
const sendPasswordResetOTP = async (toEmail, otp) => {
  // Fail gracefully if API key is not configured
  const resend = getResendClient();
  if (!resend) {
    throw new Error(
      'Email service is not configured. Please set RESEND_API_KEY in your environment variables.'
    );
  }

  const htmlContent = buildOTPEmailHTML(otp);

  const { data, error } = await resend.emails.send({
    from: 'ZEITLOS <onboarding@resend.dev>',
    to: toEmail,
    subject: 'ZEITLOS Password Reset Code',
    html: htmlContent,
  });

  if (error) {
    console.error('[EmailService] Resend API error:', error);
    throw new Error(`Failed to send email: ${error.message || JSON.stringify(error)}`);
  }

  console.log(`[EmailService] OTP email sent to ${toEmail} (id: ${data?.id})`);
  return data;
};

// Keep backward-compatible alias used by authController
const sendResetOTPEmail = sendPasswordResetOTP;

module.exports = {
  sendPasswordResetOTP,
  sendResetOTPEmail,
};
