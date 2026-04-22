import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles, TrendingUp, Database, Target, GitCompare, Lightbulb, Brain, Zap, ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { useCountUp } from '@/hooks/useCountUp';

const PitchMode = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, success: 0, industries: 0, avgConfidence: 0 });

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('startups').select('*');
      const startups = data || [];
      const total = startups.length;
      const success = startups.filter((s: any) => s.prediction === 'success').length;
      const industries = new Set(startups.map((s: any) => s.industry)).size;
      const avgConfidence = total ? Math.round(startups.reduce((a: number, s: any) => a + (s.confidence_score || 0), 0) / total) : 0;
      setStats({ total, success, industries, avgConfidence });
    })();
  }, []);

  const successRate = stats.total ? Math.round((stats.success / stats.total) * 100) : 0;

  const animTotal = useCountUp(stats.total, 2000);
  const animRate = useCountUp(successRate, 2000);
  const animInd = useCountUp(stats.industries, 2000);
  const animConf = useCountUp(stats.avgConfidence, 2000);

  const features = useMemo(() => [
    { icon: Brain, title: 'AI Predictions', desc: 'Gemini-powered analysis with explainable confidence scores', cta: 'Analyze', path: '/analyze' },
    { icon: GitCompare, title: 'Head-to-Head Compare', desc: 'Score startups across 5 investment dimensions', cta: 'Compare', path: '/compare' },
    { icon: Lightbulb, title: 'Smart Recommendations', desc: 'Find similar startups + detect risk patterns', cta: 'Discover', path: '/recommend' },
    { icon: TrendingUp, title: 'Live Analytics', desc: 'Real-time dashboard across the entire portfolio', cta: 'View', path: '/#dashboard' },
  ], []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <header className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold">StartupPredict</span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">PITCH MODE</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate('/')}>Exit</Button>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <section className="min-h-[80vh] flex flex-col justify-center text-center animate-fade-in">
            <div className="inline-flex mx-auto items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">AI-Powered Investment Intelligence</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Predict Startup Success
              <br />
              <span className="bg-gradient-to-r from-primary via-chart-3 to-chart-1 bg-clip-text text-transparent">
                Before Anyone Else
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              We analyze startups across 5 investment dimensions using state-of-the-art AI.
              Get confidence-scored predictions, competitive intelligence, and risk signals — instantly.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button size="lg" className="gap-2" onClick={() => navigate('/analyze')}>
                <Sparkles className="w-5 h-5" /> Try Live Demo
              </Button>
              <Button size="lg" variant="outline" className="gap-2" onClick={() => document.getElementById('pitch-stats')?.scrollIntoView({ behavior: 'smooth' })}>
                See the Numbers <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </section>

          {/* KPIs */}
          <section id="pitch-stats" className="py-20">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {[
                { label: 'Startups Analyzed', value: animTotal, icon: Database, suffix: '' },
                { label: 'Success Rate', value: animRate, icon: TrendingUp, suffix: '%' },
                { label: 'Industries Covered', value: animInd, icon: Sparkles, suffix: '' },
                { label: 'Avg AI Confidence', value: animConf, icon: Target, suffix: '%' },
              ].map((kpi, i) => (
                <Card key={i} className="relative overflow-hidden p-6 backdrop-blur-sm bg-card/60 border-primary/10 hover:border-primary/30 transition-all hover:-translate-y-1">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
                  <div className="relative">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <kpi.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-4xl font-bold tabular-nums mb-1">
                      {kpi.value.toLocaleString()}{kpi.suffix}
                    </div>
                    <div className="text-sm text-muted-foreground">{kpi.label}</div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="py-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Built for Investors</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Four AI-native tools that compress weeks of due-diligence into seconds.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
              {features.map((f, i) => (
                <Card
                  key={i}
                  className="group p-8 cursor-pointer backdrop-blur-sm bg-card/60 border-primary/10 hover:border-primary/40 transition-all hover:-translate-y-1 relative overflow-hidden"
                  onClick={() => f.path.startsWith('/#') ? (navigate('/'), setTimeout(() => document.getElementById(f.path.slice(2))?.scrollIntoView({ behavior: 'smooth' }), 100)) : navigate(f.path)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <f.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{f.title}</h3>
                    <p className="text-muted-foreground mb-4">{f.desc}</p>
                    <div className="flex items-center text-primary font-medium gap-1 group-hover:gap-2 transition-all">
                      {f.cta} <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="py-20 text-center">
            <Card className="max-w-3xl mx-auto p-12 backdrop-blur-sm bg-gradient-to-br from-primary/10 via-card/60 to-accent/20 border-primary/30">
              <h2 className="text-4xl font-bold mb-4">Ready to invest smarter?</h2>
              <p className="text-muted-foreground mb-8">Run a live AI prediction now — no signup required.</p>
              <Button size="lg" className="gap-2" onClick={() => navigate('/analyze')}>
                <Sparkles className="w-5 h-5" /> Launch Live Demo
              </Button>
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
};

export default PitchMode;
