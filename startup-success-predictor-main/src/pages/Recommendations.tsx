import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Sparkles, Loader2, AlertTriangle, Lightbulb, Target as TargetIcon, TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Tables } from '@/integrations/supabase/types';

type Startup = Tables<'startups'>;

interface RecResult {
  similar: Array<{ name: string; similarityScore: number; reason: string }>;
  risks: Array<{ pattern: string; severity: 'low' | 'medium' | 'high'; description: string }>;
  opportunity: string;
}

const severityColor = (s: string) => s === 'high' ? 'bg-destructive/10 text-destructive border-destructive/20'
  : s === 'medium' ? 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'
  : 'bg-green-500/10 text-green-600 border-green-500/20';

const Recommendations = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [allStartups, setAllStartups] = useState<Startup[]>([]);
  const [target, setTarget] = useState<Startup | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecResult | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('startups').select('*').order('name');
      setAllStartups(data || []);
    })();
  }, []);

  const handleAnalyze = async (id: string) => {
    const t = allStartups.find(s => s.id === id);
    if (!t) return;
    setTarget(t);
    setLoading(true);
    setResult(null);
    try {
      const candidates = allStartups.filter(s => s.id !== id);
      const { data, error } = await supabase.functions.invoke('recommend-startups', {
        body: { target: t, candidates },
      });
      if (error) throw error;
      setResult(data as RecResult);
    } catch (e) {
      console.error(e);
      toast({ title: 'Analysis failed', description: 'Please try again.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection="recommend" onNavigate={(s) => navigate(s === 'home' ? '/' : `/#${s}`)} />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Button variant="ghost" onClick={() => navigate('/')} className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
              <Lightbulb className="w-4 h-4" />
              <span className="text-sm font-medium">Smart Recommendations Engine</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Find Similar Startups & Hidden Risks</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pick a startup. Our AI scans the entire portfolio for patterns, similar companies, and risk signals.
            </p>
          </div>

          <Card className="mb-6 max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Select a Target Startup</CardTitle>
              <CardDescription>AI will find similar startups and detect risk patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <Select onValueChange={handleAnalyze} disabled={loading}>
                <SelectTrigger>
                  <SelectValue placeholder={loading ? 'Analyzing...' : 'Choose a startup...'} />
                </SelectTrigger>
                <SelectContent>
                  {allStartups.map(s => (
                    <SelectItem key={s.id} value={s.id}>{s.name} — {s.industry}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {loading && (
            <Card className="max-w-2xl mx-auto">
              <CardContent className="py-12 flex flex-col items-center">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <p className="text-muted-foreground">Scanning {allStartups.length} startups for patterns...</p>
              </CardContent>
            </Card>
          )}

          {result && target && (
            <div className="space-y-6 animate-fade-in">
              <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <TargetIcon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Analyzing</p>
                      <h3 className="text-xl font-bold">{target.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{target.industry} • {target.funding || 'No funding info'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <CardTitle>Top 5 Similar Startups</CardTitle>
                  </div>
                  <CardDescription>Ranked by AI-computed similarity</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {result.similar.map((s, i) => (
                    <div key={i} className="p-4 rounded-lg border border-border hover:border-primary/40 transition-colors">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h4 className="font-semibold">{s.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{s.reason}</p>
                        </div>
                        <Badge variant="outline" className="shrink-0">{s.similarityScore}% match</Badge>
                      </div>
                      <Progress value={s.similarityScore} className="h-1.5" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      <CardTitle>Risk Patterns Detected</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {result.risks.map((r, i) => (
                      <div key={i} className="p-3 rounded-lg border border-border">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="font-semibold text-sm">{r.pattern}</h4>
                          <Badge variant="outline" className={severityColor(r.severity)}>{r.severity}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{r.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <CardTitle>Investment Opportunity</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{result.opportunity}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Recommendations;
