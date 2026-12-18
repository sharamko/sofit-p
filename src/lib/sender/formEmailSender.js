import transporter from '@/lib/sender/emailTransporter';

export async function sendEmail(mailOptions) {
  try {
    return await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email send failed:', error);
    throw error;
  }
}
