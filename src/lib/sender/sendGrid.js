export async function sendToSendGrid(sendGridData) {
  const sendGridUrl = 'https://api.sendgrid.com/v3/marketing/contacts';
  try {
    const response = await fetch(sendGridUrl, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${process.env.API_SENDGRID}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sendGridData),
    });

    if (!response.ok) {
      throw new Error('Failed to send data to SendGrid');
    }
    return response;
  } catch (error) {
    console.error('SendGrid send failed:', error);
    throw error;
  }
}
