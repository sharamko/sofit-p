import { sendEmail } from '@/lib/sender/formEmailSender';
import { sendToSendGrid } from '@/lib/sender/sendGrid';
import { sendToGoogleSheet } from '@/lib/sender/sheetFormSender';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const name = formData.get('name');
    const email = formData.get('email');
    const comment = formData.get('comment') || '';
    const agreement = formData.get('agreement') === 'true';
    const adminEmail = formData.get('admin');

    if (!name || !email) {
      return new Response(
        JSON.stringify({ error: 'Name and email are required' }),
        { status: 400 }
      );
    }

    const mailOptions = {
      from: `${name} <${process.env.EMAIL_USER}>`,
      to: adminEmail,
      subject: `New Inquiry from ${name}`,
      html: `
        <p>New message from <strong>${name}</strong> (Annasofitness.com inquiry form)</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Comment:</strong> ${comment}</p>
        <p><strong>Agreement(marketing):</strong> ${
          agreement ? 'Yes' : 'No'
        }</p>
      `,
    };

    const listId = agreement
      ? '8050db8d-3f7f-4809-adb3-d3420e07edf2'
      : '47c0b8f4-e9f5-44d9-bc0b-5df39a848332';

    const sendGridData = {
      list_ids: [listId],
      contacts: [
        {
          email,
          first_name: name,
        },
      ],
    };

    const sheetData = {
      name,
      email,
      comment,
      agreement: agreement ? 'Yes' : 'No',
    };

    // Запуск всех задач параллельно
    const results = await Promise.allSettled([
      sendEmail(mailOptions),
      sendToSendGrid(sendGridData),
      sendToGoogleSheet(sheetData),
    ]);

    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        console.error(`Task ${index + 1} failed:`, result.reason);
      }
    });

    if (results.some((r) => r.status === 'rejected')) {
      return new Response(
        JSON.stringify({ error: 'Some tasks failed. Check logs.' }),
        { status: 500 }
      );
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error('Error processing request:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to process request' }),
      {
        status: 500,
      }
    );
  }
}
