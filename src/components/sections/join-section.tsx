'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { submitJoinForm } from '@/app/actions';
import { FormSubmitButton } from '../demos/form-submit-button';

const formSchema = z.object({
  fullName: z.string().min(2, {
    message: 'Full name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  linkedIn: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
  reason: z.string().min(10, {
    message: 'Please tell us a bit more about why you want to join.',
  }),
});

export function JoinSection() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      linkedIn: '',
      reason: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await submitJoinForm(values);
    if (result.success) {
      toast({
        title: 'Application Submitted!',
        description: "Thank you for your interest. We'll be in touch soon.",
      });
      form.reset();
    } else {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: result.error || 'There was a problem with your submission.',
      });
    }
  }

  return (
    <section id="join" className="w-full section-padding bg-card">
      <div className="container mx-auto max-w-2xl text-center">
        <div className="animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Join Our AI-Driven Mission
            </h2>
            <p className="text-muted-foreground mb-12 text-lg">
              We’re looking for developers, designers, and researchers passionate
              about merging creativity and intelligence. Be part of the revolution.
            </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 text-left animate-fade-in-up [animation-delay:200ms]"
          >
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Jane Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="jane.doe@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="linkedIn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>LinkedIn / GitHub (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="https://linkedin.com/in/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Why do you want to join?</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us about your passion for AI and marketing..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className='flex justify-center pt-4'>
                <FormSubmitButton size="lg">Submit Application</FormSubmitButton>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
