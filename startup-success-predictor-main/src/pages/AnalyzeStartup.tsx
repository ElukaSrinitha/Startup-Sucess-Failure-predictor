import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Sparkles, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const industries = [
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
  'Other',
];

interface PredictionResult {
  prediction: 'success' | 'failure' | 'uncertain';
  confidenceScore: number;
  keyFactors: string[];
  analysis: string;
}

const AnalyzeStartup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    foundedYear: new Date().getFullYear(),
    funding: '',
    employees: '',
    location: '',
    description: '',
    website: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.industry || !formData.description) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in at least the name, industry, and description.',
        variant: 'destructive',
      });
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('predict-startup', {
        body: { startup: formData },
      });

      if (error) throw error;

      setResult(data as PredictionResult);
      toast({
        title: 'Analysis Complete',
        description: 'AI prediction has been generated successfully.',
      });
    } catch (error) {
      console.error('Error analyzing startup:', error);
      toast({
        title: 'Analysis Failed',
        description: 'Could not generate prediction. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getPredictionIcon = () => {
    if (!result) return null;
    switch (result.prediction) {
      case 'success':
        return <TrendingUp className="w-8 h-8 text-green-600" />;
      case 'failure':
        return <TrendingDown className="w-8 h-8 text-destructive" />;
      default:
        return <AlertCircle className="w-8 h-8 text-yellow-600" />;
    }
  };

  const getPredictionColor = () => {
    if (!result) return '';
    switch (result.prediction) {
      case 'success':
        return 'text-green-600';
      case 'failure':
        return 'text-destructive';
      default:
        return 'text-yellow-600';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection="analyze" onNavigate={(section) => navigate(section === 'home' ? '/' : `/#${section}`)} />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Button variant="ghost" onClick={() => navigate('/')} className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">AI-Powered Analysis</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Analyze Your Startup</h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Enter your startup details and let our AI analyze success probability based on 
                industry patterns, funding data, and market trends.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Startup Details</CardTitle>
                  <CardDescription>
                    Provide information about your startup for analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Company Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., TechStartup Inc."
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry *</Label>
                      <Select
                        value={formData.industry}
                        onValueChange={(value) => setFormData({ ...formData, industry: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          {industries.map((industry) => (
                            <SelectItem key={industry} value={industry}>
                              {industry}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="foundedYear">Founded Year</Label>
                        <Input
                          id="foundedYear"
                          type="number"
                          value={formData.foundedYear}
                          onChange={(e) => setFormData({ ...formData, foundedYear: parseInt(e.target.value) })}
                          min={1990}
                          max={new Date().getFullYear()}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="employees">Team Size</Label>
                        <Input
                          id="employees"
                          value={formData.employees}
                          onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                          placeholder="e.g., 10-25"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="funding">Funding Stage</Label>
                      <Input
                        id="funding"
                        value={formData.funding}
                        onChange={(e) => setFormData({ ...formData, funding: e.target.value })}
                        placeholder="e.g., $5M Series A"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g., San Francisco, CA"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        type="url"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="https://example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description *</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Describe what your startup does, the problem it solves, and your target market..."
                        rows={4}
                      />
                    </div>

                    <Button type="submit" className="w-full gap-2" disabled={isAnalyzing}>
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          Analyze Startup
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Results */}
              <div className="space-y-6">
                {isAnalyzing && (
                  <Card className="border-primary/20">
                    <CardContent className="py-12">
                      <div className="flex flex-col items-center justify-center text-center">
                        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Analyzing Your Startup</h3>
                        <p className="text-muted-foreground">
                          Our AI is evaluating market trends, industry patterns, and success factors...
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {result && (
                  <>
                    <Card className="border-primary/20">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>Prediction Result</CardTitle>
                          {getPredictionIcon()}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="text-center">
                          <p className={`text-3xl font-bold capitalize ${getPredictionColor()}`}>
                            {result.prediction === 'success' ? 'High Success Potential' :
                             result.prediction === 'failure' ? 'High Risk' : 'Uncertain Outcome'}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Confidence Score</span>
                            <span className="font-medium">{result.confidenceScore}%</span>
                          </div>
                          <Progress value={result.confidenceScore} className="h-3" />
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">Key Factors</h4>
                          <div className="flex flex-wrap gap-2">
                            {result.keyFactors.map((factor, index) => (
                              <span
                                key={index}
                                className="text-sm px-3 py-1 rounded-full bg-primary/10 text-primary"
                              >
                                {factor}
                              </span>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Detailed Analysis</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                          {result.analysis}
                        </p>
                      </CardContent>
                    </Card>
                  </>
                )}

                {!isAnalyzing && !result && (
                  <Card className="border-dashed">
                    <CardContent className="py-12">
                      <div className="flex flex-col items-center justify-center text-center">
                        <Sparkles className="w-12 h-12 text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Ready to Analyze</h3>
                        <p className="text-muted-foreground">
                          Fill in your startup details and click analyze to get an AI-powered prediction.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AnalyzeStartup;
