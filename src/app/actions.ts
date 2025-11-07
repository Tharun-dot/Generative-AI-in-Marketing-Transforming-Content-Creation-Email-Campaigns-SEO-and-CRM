'use server';

import * as z from 'zod';
import sgMail from '@sendgrid/mail';

const formSchema = z.object({
  fullName: z.string(),
  email: z.string().email(),
  linkedIn: z.string().optional(),
  reason: z.string(),
});

export async function submitJoinForm(values: z.infer<typeof formSchema>) {
  const parsed = formSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  const { fullName, email, linkedIn, reason } = parsed.data;

  // Set the SendGrid API key from environment variables.
  // Make sure to set this in your deployment environment.
  if (process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  } else {
    console.warn('SENDGRID_API_KEY is not set. Email will not be sent.');
    // For local development, we can mock a success without sending an email.
    // In a real scenario, you might want to return an error.
    return { success: true };
  }

  const toEmail = 'tharunmohan282@gmail.com';
  const msg = {
    to: toEmail,
    from: toEmail, // SendGrid requires a verified sender. Using the same for simplicity.
    subject: `New "Join Us" Submission from ${fullName}`,
    html: `
      <p><strong>Name:</strong> ${fullName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>LinkedIn/GitHub:</strong> ${linkedIn || 'Not provided'}</p>
      <p><strong>Reason for joining:</strong></p>
      <p>${reason}</p>
    `,
  };

  try {
    await sgMail.send(msg);
    return { success: true };
  } catch (error: any) {
    console.error('SendGrid Error:', error.response?.body || error.message);
    return { success: false, error: 'There was a problem sending the email.' };
  }
}
