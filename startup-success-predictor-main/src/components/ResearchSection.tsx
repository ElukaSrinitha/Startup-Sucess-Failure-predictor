import { BookOpen, Download, FileText, GraduationCap, Lightbulb, Target } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const ResearchSection = () => {
  const researchTopics = [
    {
      icon: Target,
      title: 'Success Factors Analysis',
      description:
        'Comprehensive study of the top 10 factors that contribute to startup success across different industries and funding stages.',
      papers: 24,
    },
    {
      icon: Lightbulb,
      title: 'Industry Trend Predictions',
      description:
        'AI-driven forecasting of emerging industries and market opportunities for the next 5 years.',
      papers: 18,
    },
    {
      icon: GraduationCap,
      title: 'Founder Background Impact',
      description:
        'Research on how founder education, experience, and team composition affect startup outcomes.',
      papers: 31,
    },
    {
      icon: FileText,
      title: 'Funding Pattern Analysis',
      description:
        'Deep dive into optimal funding strategies, timing, and investor selection for maximum success probability.',
      papers: 27,
    },
  ];

  const featuredInsights = [
    {
      stat: '3.2x',
      label: 'Higher success rate for startups with diverse founding teams',
    },
    {
      stat: '67%',
      label: 'Of successful startups pivoted at least once before finding product-market fit',
    },
    {
      stat: '18 months',
      label: 'Average runway needed before reaching profitability',
    },
  ];

  return (
    <section id="research" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Research Hub</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Access curated research insights, academic papers, and data-driven reports 
            to support your entrepreneurial journey or academic research.
          </p>
        </div>

        {/* Featured Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featuredInsights.map((insight, index) => (
            <Card key={index} className="text-center bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-primary mb-2">{insight.stat}</div>
                <p className="text-sm text-muted-foreground">{insight.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Research Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {researchTopics.map((topic, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <topic.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-1 group-hover:text-primary transition-colors">
                      {topic.title}
                    </CardTitle>
                    <CardDescription>{topic.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {topic.papers} research papers available
                  </span>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <BookOpen className="w-4 h-4" />
                    View Papers
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <CardContent className="py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-full bg-primary/10">
                  <Download className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Download Full Research Report</h3>
                  <p className="text-muted-foreground">
                    Get comprehensive insights from our 2024 Startup Success Analysis
                  </p>
                </div>
              </div>
              <Button size="lg" className="whitespace-nowrap">
                Download Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ResearchSection;
