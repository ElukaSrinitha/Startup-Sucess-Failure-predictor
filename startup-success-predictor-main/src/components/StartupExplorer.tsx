import { useState, useMemo, useEffect } from 'react';
import { Search, Filter, SlidersHorizontal, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import StartupCard from './StartupCard';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

const industries = [
  'All Industries',
  'Technology',
  'Healthcare',
  'Fintech',
  'E-commerce',
  'EdTech',
  'CleanTech',
  'AI/ML',
  'SaaS',
  'Consumer Goods',
  'Transportation',
];

type Startup = Tables<'startups'>;

const StartupExplorer = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All Industries');
  const [predictionFilter, setPredictionFilter] = useState<string>('all');
  const [startups, setStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStartups = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('startups')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching startups:', error);
      } else {
        setStartups(data || []);
      }
      setLoading(false);
    };

    fetchStartups();
  }, []);

  const filteredStartups = useMemo(() => {
    return startups.filter((startup) => {
      const matchesSearch =
        startup.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (startup.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
      const matchesIndustry =
        selectedIndustry === 'All Industries' || startup.industry === selectedIndustry;
      const matchesPrediction =
        predictionFilter === 'all' || startup.prediction === predictionFilter;

      return matchesSearch && matchesIndustry && matchesPrediction;
    });
  }, [searchQuery, selectedIndustry, predictionFilter, startups]);

  const stats = useMemo(() => {
    const success = filteredStartups.filter((s) => s.prediction === 'success').length;
    const failure = filteredStartups.filter((s) => s.prediction === 'failure').length;
    const uncertain = filteredStartups.filter((s) => s.prediction === 'uncertain').length;
    return { success, failure, uncertain, total: filteredStartups.length };
  }, [filteredStartups]);

  return (
    <section id="explorer" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Startup Explorer</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse and filter through our database of analyzed startups. 
            Each entry includes AI-powered predictions and key success factors.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-xl p-4 border border-border mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search startups..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map((industry) => (
                  <SelectItem key={industry} value={industry}>
                    {industry}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={predictionFilter} onValueChange={setPredictionFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Prediction" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Predictions</SelectItem>
                <SelectItem value="success">High Success</SelectItem>
                <SelectItem value="uncertain">Uncertain</SelectItem>
                <SelectItem value="failure">High Risk</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
            <Badge variant="outline" className="bg-background">
              {stats.total} Total Results
            </Badge>
            <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
              {stats.success} Success
            </Badge>
            <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
              {stats.uncertain} Uncertain
            </Badge>
            <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
              {stats.failure} High Risk
            </Badge>
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredStartups.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStartups.map((startup) => (
              <StartupCard key={startup.id} startup={startup} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No startups found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default StartupExplorer;
