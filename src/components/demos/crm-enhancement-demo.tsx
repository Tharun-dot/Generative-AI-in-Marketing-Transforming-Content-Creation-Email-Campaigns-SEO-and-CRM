'use client';

import { useFormState } from 'react-dom';
import { enhanceCustomerRelationships } from '@/ai/flows/enhance-customer-relationships.flow';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { FormSubmitButton } from './form-submit-button';
import { Progress } from '../ui/progress';

type State = {
  insights?: string;
  leadScore?: number;
  chatbotResponse?: string;
  recommendations?: string;
  error?: string;
};

const initialState: State = {};

function enhanceCrmAction(state: State, formData: FormData): Promise<State> {
  const customerData = formData.get('customerData') as string;

  if (!customerData) {
    return Promise.resolve({ error: 'Customer data is required.' });
  }

  return enhanceCustomerRelationships({
    customerData,
    marketingCampaign: 'Q3 Product Launch',
    businessGoals: 'Increase customer retention by 10%',
  });
}

export function CrmEnhancementDemo() {
  const [state, formAction] = useFormState(enhanceCrmAction, initialState);

  return (
    <div className="space-y-4">
      <form action={formAction} className="space-y-4">
        <div>
          <Label htmlFor="customerData">Customer Data (Paste sample)</Label>
          <Textarea
            id="customerData"
            name="customerData"
            rows={5}
            defaultValue='{"name": "Jane Doe", "age": 32, "location": "New York", "purchaseHistory": ["Product A", "Service B"], "lastInteraction": "Viewed pricing page 2 days ago"}'
            required
          />
        </div>
        <FormSubmitButton>Enhance Relationship</FormSubmitButton>
      </form>

      {state?.insights && (
        <div>
          <h3 className="font-semibold mb-2">AI-Powered CRM Insights:</h3>
          <Card className="bg-muted/50">
            <CardContent className="p-4 space-y-4">
              <div>
                <p className="font-medium mb-1">Lead Score:</p>
                <div className="flex items-center gap-4">
                  <Progress value={state.leadScore} className="w-full" />
                  <span className="font-bold text-primary text-lg">
                    {state.leadScore}
                  </span>
                </div>
              </div>
              <div>
                <p className="font-medium mb-1">Key Insights:</p>
                <p className="text-sm text-muted-foreground">
                  {state.insights}
                </p>
              </div>
              <div>
                <p className="font-medium mb-1">Suggested Chatbot Response:</p>
                <p className="text-sm text-muted-foreground italic">
                  "{state.chatbotResponse}"
                </p>
              </div>
              <div>
                <p className="font-medium mb-1">Recommendations:</p>
                <p className="text-sm text-muted-foreground">
                  {state.recommendations}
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
