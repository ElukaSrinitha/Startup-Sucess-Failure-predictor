import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { startups } = await req.json();
    if (!Array.isArray(startups) || startups.length < 2 || startups.length > 4) {
      return new Response(JSON.stringify({ error: 'Provide 2-4 startups to compare' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) throw new Error('LOVABLE_API_KEY not configured');

    const systemPrompt = `You are an elite VC analyst. Compare startups head-to-head and produce a structured competitive analysis. Be concise, specific, and data-driven.`;

    const userPrompt = `Compare these startups and produce a head-to-head competitive analysis:\n\n${startups.map((s: any, i: number) => `STARTUP ${i + 1}: ${s.name}
Industry: ${s.industry}
Founded: ${s.founded_year}
Funding: ${s.funding || 'N/A'}
Team: ${s.employees || 'N/A'}
Location: ${s.location || 'N/A'}
Description: ${s.description || 'N/A'}
Current Prediction: ${s.prediction || 'N/A'} (${s.confidence_score || 0}% confidence)`).join('\n\n')}`;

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
            name: 'compare_startups',
            description: 'Produce structured comparative analysis',
            parameters: {
              type: 'object',
              properties: {
                winner: { type: 'string', description: 'Name of the startup with highest investment potential' },
                winnerReason: { type: 'string', description: 'One paragraph explaining why' },
                scores: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: { type: 'string' },
                      market: { type: 'number', description: '0-100 score for market opportunity' },
                      team: { type: 'number', description: '0-100 score for team strength' },
                      product: { type: 'number', description: '0-100 score for product/innovation' },
                      traction: { type: 'number', description: '0-100 score for traction/funding' },
                      moat: { type: 'number', description: '0-100 score for competitive moat' },
                      overall: { type: 'number', description: '0-100 overall investment score' },
                    },
                    required: ['name', 'market', 'team', 'product', 'traction', 'moat', 'overall'],
                  },
                },
                swot: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: { type: 'string' },
                      strengths: { type: 'array', items: { type: 'string' } },
                      weaknesses: { type: 'array', items: { type: 'string' } },
                      opportunities: { type: 'array', items: { type: 'string' } },
                      threats: { type: 'array', items: { type: 'string' } },
                    },
                    required: ['name', 'strengths', 'weaknesses', 'opportunities', 'threats'],
                  },
                },
                summary: { type: 'string', description: '2-paragraph competitive landscape summary' },
              },
              required: ['winner', 'winnerReason', 'scores', 'swot', 'summary'],
            },
          },
        }],
        tool_choice: { type: 'function', function: { name: 'compare_startups' } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) return new Response(JSON.stringify({ error: 'Rate limit exceeded.' }), { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      if (response.status === 402) return new Response(JSON.stringify({ error: 'AI credits exhausted.' }), { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const toolCall = aiResponse.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error('No comparison generated');

    return new Response(toolCall.function.arguments, {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('compare-startups error:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
