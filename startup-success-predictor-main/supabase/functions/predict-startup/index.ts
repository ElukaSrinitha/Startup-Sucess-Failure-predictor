import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { startup } = await req.json();
    console.log('Analyzing startup:', startup.name);

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const systemPrompt = `You are an expert startup analyst with deep knowledge of venture capital, market trends, and business fundamentals. Analyze startups and predict their success probability.

When analyzing a startup, consider:
1. Industry growth potential and market size
2. Competitive landscape
3. Funding stage and runway
4. Team size relative to ambition
5. Location advantages/disadvantages
6. Business model viability

Provide your analysis in a structured JSON format with:
- prediction: "success" | "failure" | "uncertain"
- confidenceScore: 0-100 (your confidence in the prediction)
- keyFactors: array of 3-5 most important factors affecting the prediction
- analysis: 2-3 paragraph detailed analysis

Be realistic and data-driven in your assessment.`;

    const userPrompt = `Analyze this startup and predict its success:

Company: ${startup.name}
Industry: ${startup.industry}
Founded: ${startup.foundedYear}
Funding: ${startup.funding || 'Not specified'}
Team Size: ${startup.employees || 'Not specified'}
Location: ${startup.location || 'Not specified'}
Description: ${startup.description}
${startup.website ? `Website: ${startup.website}` : ''}

Provide your prediction in valid JSON format.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-3-flash-preview',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        tools: [
          {
            type: 'function',
            function: {
              name: 'predict_startup',
              description: 'Provide startup success prediction and analysis',
              parameters: {
                type: 'object',
                properties: {
                  prediction: {
                    type: 'string',
                    enum: ['success', 'failure', 'uncertain'],
                    description: 'Overall prediction for the startup',
                  },
                  confidenceScore: {
                    type: 'number',
                    description: 'Confidence score from 0-100',
                  },
                  keyFactors: {
                    type: 'array',
                    items: { type: 'string' },
                    description: '3-5 key factors affecting the prediction',
                  },
                  analysis: {
                    type: 'string',
                    description: 'Detailed 2-3 paragraph analysis',
                  },
                },
                required: ['prediction', 'confidenceScore', 'keyFactors', 'analysis'],
              },
            },
          },
        ],
        tool_choice: { type: 'function', function: { name: 'predict_startup' } },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'AI credits exhausted. Please contact support.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const aiResponse = await response.json();
    console.log('AI response received');

    // Extract the function call result
    const toolCall = aiResponse.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) {
      throw new Error('No prediction generated');
    }

    const predictionResult = JSON.parse(toolCall.function.arguments);
    console.log('Prediction generated:', predictionResult.prediction, 'confidence:', predictionResult.confidenceScore);

    return new Response(
      JSON.stringify(predictionResult),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in predict-startup:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
