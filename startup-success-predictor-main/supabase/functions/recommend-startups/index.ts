import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { target, candidates } = await req.json();
    if (!target || !Array.isArray(candidates)) {
      return new Response(JSON.stringify({ error: 'target and candidates required' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) throw new Error('LOVABLE_API_KEY not configured');

    const systemPrompt = `You are an AI investment analyst. Given a target startup, identify the top similar startups from a candidate pool, score similarity, and explain why each is relevant. Also flag any risk patterns observed.`;

    const userPrompt = `TARGET STARTUP:
Name: ${target.name}
Industry: ${target.industry}
Description: ${target.description || 'N/A'}
Stage: ${target.funding || 'N/A'}
Prediction: ${target.prediction || 'N/A'}

CANDIDATES (${candidates.length}):
${candidates.slice(0, 30).map((c: any, i: number) => `${i + 1}. ${c.name} | ${c.industry} | ${c.funding || 'N/A'} | ${c.prediction || 'N/A'} | ${(c.description || '').slice(0, 120)}`).join('\n')}

Pick the 5 most relevant similar startups (by industry, stage, model, or success patterns) and identify 3 risk patterns.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${LOVABLE_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'google/gemini-3-flash-preview',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        tools: [{
          type: 'function',
          function: {
            name: 'recommend',
            description: 'Return similar startups and risk insights',
            parameters: {
              type: 'object',
              properties: {
                similar: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: { type: 'string' },
                      similarityScore: { type: 'number', description: '0-100' },
                      reason: { type: 'string', description: 'Why this startup is similar/relevant' },
                    },
                    required: ['name', 'similarityScore', 'reason'],
                  },
                },
                risks: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      pattern: { type: 'string' },
                      severity: { type: 'string', enum: ['low', 'medium', 'high'] },
                      description: { type: 'string' },
                    },
                    required: ['pattern', 'severity', 'description'],
                  },
                },
                opportunity: { type: 'string', description: 'Top investment opportunity insight' },
              },
              required: ['similar', 'risks', 'opportunity'],
            },
          },
        }],
        tool_choice: { type: 'function', function: { name: 'recommend' } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) return new Response(JSON.stringify({ error: 'Rate limit exceeded.' }), { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      if (response.status === 402) return new Response(JSON.stringify({ error: 'AI credits exhausted.' }), { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const toolCall = aiResponse.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error('No recommendations generated');

    return new Response(toolCall.function.arguments, {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('recommend-startups error:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
