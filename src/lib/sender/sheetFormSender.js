export async function sendToGoogleSheet(sheetData) {
  const googleScriptUrl = `https://script.google.com/macros/s/${process.env.APP_SCRIPTS_SHEET_Q}/exec`;
  try {
    const response = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sheetData),
    });

    if (!response.ok) {
      throw new Error('Failed to send data to Google Sheets');
    }
    return response;
  } catch (error) {
    console.error('Google Sheets send failed:', error);
    throw error;
  }
}
