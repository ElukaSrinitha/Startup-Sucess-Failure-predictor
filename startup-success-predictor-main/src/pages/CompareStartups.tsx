import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, GitCompare, Loader2, Sparkles, Trophy, X } from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend, Tooltip,
} from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Tables } from '@/integrations/supabase/types';

type Startup = Tables<'startups'>;

interface CompareResult {
  winner: string;
  winnerReason: string;
  scores: Array<{ name: string; market: number; team: number; product: number; traction: number; moat: number; overall: number }>;
  swot: Array<{ name: string; strengths: string[]; weaknesses: string[]; opportunities: string[]; threats: string[] }>;
  summary: string;
}

const RADAR_COLORS = ['hsl(var(--primary))', 'hsl(142 76% 36%)', 'hsl(217 91% 60%)', 'hsl(280 70% 55%)'];

const CompareStartups = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [allStartups, setAllStartups] = useState<Startup[]>([]);
  const [selected, setSelected] = useState<Startup[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<CompareResult | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('startups').select('*').order('name');
      setAllStartups(data || []);
    })();
  }, []);

  const addStartup = (id: string) => {
    if (selected.length >= 4) return;
    if (selected.some(s => s.id === id)) return;
    const s = allStartups.find(x => x.id === id);
    if (s) setSelected([...selected, s]);
  };

  const removeStartup = (id: string) => setSelected(selected.filter(s => s.id !== id));

  const runComparison = async () => {
    if (selected.length < 2) {
      toast({ title: 'Select at least 2 startups', variant: 'destructive' });
      return;
    }
    setAnalyzing(true);
    setResult(null);
    try {
      const { data, error } = await supabase.functions.invoke('compare-startups', {
        body: { startups: selected },
      });
      if (error) throw error;
      setResult(data as CompareResult);
      toast({ title: 'Comparison complete', description: 'AI competitive analysis ready.' });
    } catch (e) {
      console.error(e);
      toast({ title: 'Comparison failed', description: 'Please try again.', variant: 'destructive' });
    } finally {
      setAnalyzing(false);
    }
  };

  const radarData = result?.scores[0] ? ['Market', 'Team', 'Product', 'Traction', 'Moat'].map((axis, i) => {
    const keys = ['market', 'team', 'product', 'traction', 'moat'] as const;
    const obj: any = { axis };
    result.scores.forEach(s => { obj[s.name] = s[keys[i]]; });
    return obj;
  }) : [];

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection="compare" onNavigate={(s) => navigate(s === 'home' ? '/' : `/#${s}`)} />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Button variant="ghost" onClick={() => navigate('/')} className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
              <GitCompare className="w-4 h-4" />
              <span className="text-sm font-medium">AI Competitive Analysis</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Compare Startups Head-to-Head</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pick 2-4 startups. Our AI scores them across 5 investment dimensions and crowns a winner.
            </p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Select Startups</CardTitle>
              <CardDescription>Choose up to 4 startups from the database</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <Select onValueChange={addStartup}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Add a startup..." />
                  </SelectTrigger>
                  <SelectContent>
                    {allStartups.filter(s => !selected.some(sel => sel.id === s.id)).map(s => (
                      <SelectItem key={s.id} value={s.id}>{s.name} — {s.industry}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={runComparison} disabled={selected.length < 2 || analyzing} className="gap-2">
                  {analyzing ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</> : <><Sparkles className="w-4 h-4" /> Run Comparison</>}
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {selected.map(s => (
                  <Badge key={s.id} variant="secondary" className="px-3 py-1.5 gap-2">
                    {s.name}
                    <button onClick={() => removeStartup(s.id)}><X className="w-3 h-3" /></button>
                  </Badge>
                ))}
                {selected.length === 0 && <p className="text-sm text-muted-foreground">No startups selected yet.</p>}
              </div>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-6 animate-fade-in">
              <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Trophy className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">AI Recommended Winner</p>
                      <h3 className="text-2xl font-bold mb-2">{result.winner}</h3>
                      <p className="text-muted-foreground">{result.winnerReason}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>5-Dimension Investment Score</CardTitle>
                  <CardDescription>Market • Team • Product • Traction • Moat</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid className="stroke-border" />
                        <PolarAngleAxis dataKey="axis" className="text-xs" />
                        <PolarRadiusAxis domain={[0, 100]} className="text-xs" />
                        {result.scores.map((s, i) => (
                          <Radar key={s.name} name={s.name} dataKey={s.name} stroke={RADAR_COLORS[i]} fill={RADAR_COLORS[i]} fillOpacity={0.25} strokeWidth={2} />
                        ))}
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <div className={`grid gap-4 ${result.swot.length === 2 ? 'lg:grid-cols-2' : result.swot.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
                {result.swot.map((s, i) => (
                  <Card key={s.name} className="border-l-4" style={{ borderLeftColor: RADAR_COLORS[i] }}>
                    <CardHeader>
                      <CardTitle className="text-lg">{s.name}</CardTitle>
                      <CardDescription>Overall: {result.scores[i]?.overall}/100</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      <div>
                        <p className="font-semibold text-green-600 mb-1">Strengths</p>
                        <ul className="space-y-1 text-muted-foreground">{s.strengths.map((x, j) => <li key={j}>• {x}</li>)}</ul>
                      </div>
                      <div>
                        <p className="font-semibold text-destructive mb-1">Weaknesses</p>
                        <ul className="space-y-1 text-muted-foreground">{s.weaknesses.map((x, j) => <li key={j}>• {x}</li>)}</ul>
                      </div>
                      <div>
                        <p className="font-semibold text-primary mb-1">Opportunities</p>
                        <ul className="space-y-1 text-muted-foreground">{s.opportunities.map((x, j) => <li key={j}>• {x}</li>)}</ul>
                      </div>
                      <div>
                        <p className="font-semibold text-yellow-600 mb-1">Threats</p>
                        <ul className="space-y-1 text-muted-foreground">{s.threats.map((x, j) => <li key={j}>• {x}</li>)}</ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader><CardTitle>Competitive Landscape Summary</CardTitle></CardHeader>
                <CardContent><p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{result.summary}</p></CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CompareStartups;
