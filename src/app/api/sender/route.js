import { emailSender } from '@/lib/sender/emailSender';
import { sendToSendGrid } from '@/lib/sender/sendGrid';
import { sheetSender } from '@/lib/sender/sheetSender';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  try {
    const { email, name, amount, text, subject, adminEmail, isBasic } =
      await req.json();

    const listId = isBasic
      ? '57bc4b4f-e395-4c49-b609-95c575c65dcc'
      : 'd6dd00f7-c81f-4ec2-8777-961cd05ecf94';

    const sendGridData = {
      list_ids: [listId],
      contacts: [
        {
          email,
          first_name: name,
        },
      ],
    };

    const results = await Promise.allSettled([
      emailSender({
        email,
        name,
        amount,
        text,
        subject,
        adminEmail,
        isBasic,
      }),
      sheetSender({ name, email, amount, isBasic }),
      sendToSendGrid(sendGridData),
    ]);

    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        console.error(
          `Error in ${index === 0 ? 'emailSender' : 'sheetSender'}:`,
          result.reason
        );
      }
    });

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
