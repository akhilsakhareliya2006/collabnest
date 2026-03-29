import nodemailer from 'nodemailer';

/**
 * Utility to send emails via Nodemailer
 * If SMTP credentials are missing, it mocks the email by logging it.
 */
const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL } = process.env;

    // If credentials are not completely provided, just mock it
    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
      console.log('----------------------------------------------------');
      console.log('📧 [MOCK EMAIL] SMTP credentials missing in .env');
      console.log(`✉️ To: ${to}`);
      console.log(`📝 Subject: ${subject}`);
      console.log(`📄 Details:\n${text}`);
      console.log('----------------------------------------------------');
      return true;
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      // secure: true for 465, false for other ports
      secure: SMTP_PORT == 465, 
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    const mailOptions = {
      from: FROM_EMAIL || 'CollabNest <noreply@collabnest.com>',
      to,
      subject,
      text,
      html: html || text,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent: ${info.messageId}`);
    return true;

  } catch (error) {
    console.error('Email could not be sent. Error:', error);
    return false;
  }
};

export default sendEmail;
