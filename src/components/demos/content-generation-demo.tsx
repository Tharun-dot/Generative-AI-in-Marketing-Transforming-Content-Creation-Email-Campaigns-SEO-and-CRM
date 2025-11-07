'use client';

import { useFormState } from 'react-dom';
import { generateMarketingContent } from '@/ai/flows/generate-marketing-content.flow';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { FormSubmitButton } from './form-submit-button';

type State = {
  content?: string;
  error?: string;
};

const initialState: State = {};

function generateContentAction(state: State, formData: FormData): Promise<State> {
  const prompt = formData.get('prompt') as string;
  const brandVoice = formData.get('brandVoice') as string;

  if (!prompt) {
    return Promise.resolve({ error: 'Prompt is required.' });
  }

  return generateMarketingContent({ prompt, brandVoice });
}

export function ContentGenerationDemo() {
  const [state, formAction] = useFormState(generateContentAction, initialState);

  return (
    <div className="space-y-4">
      <form action={formAction} className="space-y-4">
        <div>
          <Label htmlFor="prompt">Marketing Prompt</Label>
          <Textarea
            id="prompt"
            name="prompt"
            placeholder="e.g., 'Write a tweet about our new AI-powered headphones'"
            required
          />
        </div>
        <div>
          <Label htmlFor="brandVoice">Brand Voice (Optional)</Label>
          <Input
            id="brandVoice"
            name="brandVoice"
            placeholder="e.g., 'Witty and futuristic'"
          />
        </div>
        <FormSubmitButton>Generate Content</FormSubmitButton>
      </form>

      {state?.content && (
        <div>
          <h3 className="font-semibold mb-2">Generated Content:</h3>
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <p className="text-sm whitespace-pre-wrap">{state.content}</p>
            </CardContent>
          </Card>
        </div>
      )}
      {state?.error && <p className="text-destructive text-sm">{state.error}</p>}
    </div>
  );
}
