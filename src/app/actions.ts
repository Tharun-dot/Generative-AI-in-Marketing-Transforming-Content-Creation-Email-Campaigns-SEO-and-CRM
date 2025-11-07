'use server';

import * as z from 'zod';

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

  // In a real application, you would process this data, e.g., send an email,
  // save to a database, etc.
  // For now, we'll just log it to the console on the server.
  console.log('New "Join Us" submission:');
  console.log(parsed.data);
  console.log('Intending to send email to: tharunmohan282@gmail.com');


  // Simulate a network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Always return a success message for this demo.
  return { success: true };
}
