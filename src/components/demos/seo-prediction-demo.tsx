'use client';

import { useFormState } from 'react-dom';
import { predictKeywords } from '@/ai/flows/predict-keywords.flow';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { FormSubmitButton } from './form-submit-button';
import { Badge } from '../ui/badge';

type State = {
  keywords?: string[];
  reasoning?: string;
  error?: string;
};

const initialState: State = {};

function predictKeywordsAction(state: State, formData: FormData): Promise<State> {
  const topic = formData.get('topic') as string;
  const targetAudience = formData.get('targetAudience') as string;
  const contentType = formData.get('contentType') as string;

  if (!topic || !targetAudience || !contentType) {
    return Promise.resolve({ error: 'All fields are required.' });
  }

  return predictKeywords({ topic, targetAudience, contentType });
}

export function SeoPredictionDemo() {
  const [state, formAction] = useFormState(predictKeywordsAction, initialState);

  return (
    <div className="space-y-4">
      <form action={formAction} className="space-y-4">
        <div>
          <Label htmlFor="topic">Topic</Label>
          <Input
            id="topic"
            name="topic"
            placeholder="e.g., 'Sustainable fashion'"
            required
          />
        </div>
        <div>
          <Label htmlFor="targetAudience">Target Audience</Label>
          <Input
            id="targetAudience"
            name="targetAudience"
            placeholder="e.g., 'Gen Z consumers'"
            required
          />
        </div>
        <div>
          <Label htmlFor="contentType">Content Type</Label>
          <Input
            id="contentType"
            name="contentType"
            placeholder="e.g., 'Blog post'"
            required
          />
        </div>
        <FormSubmitButton>Predict Keywords</FormSubmitButton>
      </form>

      {state?.keywords && (
        <div>
          <h3 className="font-semibold mb-2">AI SEO Insights:</h3>
          <Card className="bg-muted/50">
            <CardContent className="p-4 space-y-4">
              <div>
                <p className="font-medium mb-2">Predicted Keywords:</p>
                <div className="flex flex-wrap gap-2">
                  {state.keywords.map((kw) => (
                    <Badge key={kw} variant="secondary">
                      {kw}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-medium mb-1">Reasoning:</p>
                <p className="text-sm text-muted-foreground">
                  {state.reasoning}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      {state?.error && <p className="text-destructive text-sm">{state.error}</p>}
    </div>
  );
}
