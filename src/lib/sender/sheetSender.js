export async function sheetSender({ name, email, amount, isBasic }) {
  if (!email || !name || !amount) {
    throw new Error('Missing required fields');
  }

  const plan = isBasic ? 'true' : 'false';
  const googleScriptUrl = `https://script.google.com/macros/s/${process.env.APP_SCRIPTS_SHEET}/exec`;

  const data = {
    p1: name,
    p2: email,
    p3: amount,
    p4: plan,
  };

  try {
    const response = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to update Google Sheets');
    }

    return true;
  } catch (error) {
    console.error('Error in sheetSender:', error);
    throw new Error('Failed to update Google Sheets');
  }
}
