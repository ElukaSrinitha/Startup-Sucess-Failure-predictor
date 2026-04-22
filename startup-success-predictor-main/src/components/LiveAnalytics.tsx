import { useEffect, useState, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  AreaChart, Area, Legend,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TrendingUp, Target, Database, Sparkles, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useCountUp } from '@/hooks/useCountUp';

const CHART_COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  'hsl(var(--primary))',
];

const tooltipStyle = {
  backgroundColor: 'hsl(var(--card))',
  border: '1px solid hsl(var(--border))',
  borderRadius: '8px',
  fontSize: '12px',
};

const KpiCard = ({ label, value, suffix = '', accent, icon: Icon, sub }: {
  label: string; value: number; suffix?: string; accent?: string; icon: any; sub?: string;
}) => {
  const animated = useCountUp(value);
  return (
    <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <CardHeader className="pb-2 relative">
        <div className="flex items-center justify-between">
          <CardDescription>{label}</CardDescription>
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="w-4 h-4 text-primary" />
          </div>
        </div>
        <CardTitle className={`text-3xl tabular-nums ${accent || ''}`}>
          {animated.toLocaleString()}{suffix}
        </CardTitle>
      </CardHeader>
      {sub && <CardContent className="relative"><p className="text-xs text-muted-foreground">{sub}</p></CardContent>}
    </Card>
  );
};

const LiveAnalytics = () => {
  const [startups, setStartups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('startups').select('*');
      setStartups(data || []);
      setLoading(false);
    })();
  }, []);

  const stats = useMemo(() => {
    const total = startups.length;
    const success = startups.filter(s => s.prediction === 'success').length;
    const failure = startups.filter(s => s.prediction === 'failure').length;
    const uncertain = startups.filter(s => s.prediction === 'uncertain').length;
    const successRate = total ? Math.round((success / total) * 100) : 0;
    const avgConfidence = total
      ? Math.round(startups.reduce((acc, s) => acc + (s.confidence_score || 0), 0) / total)
      : 0;
    const industries = new Set(startups.map(s => s.industry)).size;
    return { total, success, failure, uncertain, successRate, avgConfidence, industries };
  }, [startups]);

  const industryData = useMemo(() => {
    const map = new Map<string, { name: string; total: number; success: number }>();
    for (const s of startups) {
      const e = map.get(s.industry) || { name: s.industry, total: 0, success: 0 };
      e.total++;
      if (s.prediction === 'success') e.success++;
      map.set(s.industry, e);
    }
    return Array.from(map.values())
      .map(e => ({ ...e, successRate: Math.round((e.success / e.total) * 100) }))
      .sort((a, b) => b.total - a.total);
  }, [startups]);

  const predictionData = useMemo(() => ([
    { name: 'Success', value: stats.success, color: 'hsl(142 76% 36%)' },
    { name: 'Uncertain', value: stats.uncertain, color: 'hsl(45 96% 50%)' },
    { name: 'High Risk', value: stats.failure, color: 'hsl(var(--destructive))' },
  ]), [stats]);

  const confidenceBuckets = useMemo(() => {
    const buckets = [
      { range: '0-20', count: 0 },
      { range: '21-40', count: 0 },
      { range: '41-60', count: 0 },
      { range: '61-80', count: 0 },
      { range: '81-100', count: 0 },
    ];
    for (const s of startups) {
      const c = s.confidence_score || 0;
      const idx = Math.min(Math.floor(c / 20), 4);
      buckets[idx].count++;
    }
    return buckets;
  }, [startups]);

  const yearlyData = useMemo(() => {
    const map = new Map<number, { year: number; total: number; success: number; failure: number }>();
    for (const s of startups) {
      const y = s.founded_year;
      const e = map.get(y) || { year: y, total: 0, success: 0, failure: 0 };
      e.total++;
      if (s.prediction === 'success') e.success++;
      if (s.prediction === 'failure') e.failure++;
      map.set(y, e);
    }
    return Array.from(map.values()).sort((a, b) => a.year - b.year);
  }, [startups]);

  const radarData = useMemo(() => {
    return industryData.slice(0, 6).map(i => ({
      industry: i.name.length > 10 ? i.name.slice(0, 10) + '…' : i.name,
      successRate: i.successRate,
    }));
  }, [industryData]);

  if (loading) {
    return (
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </section>
    );
  }

  return (
    <section id="dashboard" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Live Data — Real-Time Analytics</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Investment Intelligence Dashboard</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-time insights powered by AI predictions across our entire startup database.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <KpiCard label="Startups Analyzed" value={stats.total} icon={Database} sub={`${stats.industries} industries tracked`} />
          <KpiCard label="Success Rate" value={stats.successRate} suffix="%" accent="text-green-600" icon={TrendingUp} sub={`${stats.success} predicted winners`} />
          <KpiCard label="Avg AI Confidence" value={stats.avgConfidence} suffix="%" accent="text-primary" icon={Target} sub="Across all predictions" />
          <KpiCard label="High-Risk Flagged" value={stats.failure} accent="text-destructive" icon={Sparkles} sub={`${stats.uncertain} uncertain outcomes`} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Industry Performance</CardTitle>
              <CardDescription>Volume and success rate per sector</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={industryData} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis type="number" className="text-xs" />
                    <YAxis dataKey="name" type="category" width={110} className="text-xs" />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="total" name="Total" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="success" name="Success" fill="hsl(142 76% 36%)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Outcome Distribution</CardTitle>
              <CardDescription>AI prediction breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={predictionData} cx="50%" cy="50%" innerRadius={55} outerRadius={100} dataKey="value" nameKey="name" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                      {predictionData.map((entry, i) => (<Cell key={i} fill={entry.color} />))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Confidence Distribution</CardTitle>
              <CardDescription>How certain our AI is</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={confidenceBuckets}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="range" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sector Strength</CardTitle>
              <CardDescription>Success rate radar by industry</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid className="stroke-border" />
                    <PolarAngleAxis dataKey="industry" className="text-xs" />
                    <PolarRadiusAxis className="text-xs" angle={30} domain={[0, 100]} />
                    <Radar dataKey="successRate" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.4} />
                    <Tooltip contentStyle={tooltipStyle} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Founding Year Trends</CardTitle>
              <CardDescription>Outcomes by cohort</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="year" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Area type="monotone" dataKey="success" stackId="1" stroke="hsl(142 76% 36%)" fill="hsl(142 76% 36% / 0.5)" />
                    <Area type="monotone" dataKey="failure" stackId="1" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive) / 0.5)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default LiveAnalytics;
