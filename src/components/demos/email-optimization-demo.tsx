'use client';

import { useFormState } from 'react-dom';
import { optimizeEmailSendTimes } from '@/ai/flows/optimize-email-send-times.flow';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { FormSubmitButton } from './form-submit-button';

type State = {
  optimalSendTime?: string;
  predictedEngagementRate?: number;
  rationale?: string;
  error?: string;
};

const initialState: State = {};

function optimizeEmailAction(state: State, formData: FormData): Promise<State> {
  const emailContent = formData.get('emailContent') as string;
  const targetAudience = formData.get('targetAudience') as string;

  if (!emailContent || !targetAudience) {
    return Promise.resolve({ error: 'All fields are required.' });
  }

  return optimizeEmailSendTimes({ emailContent, targetAudience });
}

export function EmailOptimizationDemo() {
  const [state, formAction] = useFormState(optimizeEmailAction, initialState);

  return (
    <div className="space-y-4">
      <form action={formAction} className="space-y-4">
        <div>
          <Label htmlFor="emailContent">Email Content</Label>
          <Textarea
            id="emailContent"
            name="emailContent"
            placeholder="e.g., 'Subject: 50% Off Flash Sale! Hey {name}, don't miss out...'"
            required
          />
        </div>
        <div>
          <Label htmlFor="targetAudience">Target Audience</Label>
          <Textarea
            id="targetAudience"
            name="targetAudience"
            placeholder="e.g., 'Tech-savvy millennials in North America interested in gaming.'"
            required
          />
        </div>
        <FormSubmitButton>Optimize Send Time</FormSubmitButton>
      </form>

      {state?.optimalSendTime && (
        <div>
          <h3 className="font-semibold mb-2">AI Optimization Results:</h3>
          <Card className="bg-muted/50">
            <CardContent className="p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Optimal Send Time:</span>
                <span className="text-primary font-bold">
                  {state.optimalSendTime}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">Predicted Engagement:</span>
                <span className="text-primary font-bold">
                  {(state.predictedEngagementRate! * 100).toFixed(1)}%
                </span>
              </div>
              <div>
                <p className="font-medium mb-1">Rationale:</p>
                <p className="text-sm text-muted-foreground">
                  {state.rationale}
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
