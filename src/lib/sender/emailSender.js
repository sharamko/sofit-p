import transporter from './emailTransporter';

async function sendMail(mailOptions) {
  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error(`Failed to send email to ${mailOptions.to}:`, error);
    throw error;
  }
}

export async function emailSender({
  email,
  name,
  amount,
  text,
  subject,
  adminEmail,
}) {
  if (!email || !name || !amount || !text || !subject) {
    throw new Error('Missing required fields');
  }

  const personalizedBody = text.replace('[Name]', name);

  const mailOptions = {
    from: `'AnnaSofitness' <${process.env.EMAIL_USER}>`,
    to: email,
    subject: subject,
    html: personalizedBody,
  };

  const mailOptionsAdmin = {
    from: `${name} <${process.env.EMAIL_USER}>`,
    to: adminEmail,
    subject: `New Purchase: Package for $${amount} by ${name}`,
    text: `A new customer, ${name}, has purchased a subscription plan for $${amount}.\n
Customer details:
- Full Name: ${name}
- Email Address: ${email}\n
Please follow up if necessary.`,
  };

  const results = await Promise.allSettled([
    sendMail(mailOptions),
    sendMail(mailOptionsAdmin),
  ]);

  results.forEach((result, index) => {
    if (result.status !== 'fulfilled') {
      console.error(
        `Failed to send email ${index === 0 ? 'to customer' : 'to admin'}:`,
        result.reason
      );
    }
  });
}
