import { TrendingUp, TrendingDown, AlertCircle, MapPin, Users, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { Tables } from '@/integrations/supabase/types';

type Startup = Tables<'startups'>;

interface StartupCardProps {
  startup: Startup;
}

const StartupCard = ({ startup }: StartupCardProps) => {
  const getPredictionStyles = () => {
    switch (startup.prediction) {
      case 'success':
        return {
          icon: TrendingUp,
          bg: 'bg-green-500/10',
          text: 'text-green-600',
          border: 'border-green-500/20',
          label: 'High Success Potential',
        };
      case 'failure':
        return {
          icon: TrendingDown,
          bg: 'bg-destructive/10',
          text: 'text-destructive',
          border: 'border-destructive/20',
          label: 'High Risk',
        };
      default:
        return {
          icon: AlertCircle,
          bg: 'bg-yellow-500/10',
          text: 'text-yellow-600',
          border: 'border-yellow-500/20',
          label: 'Uncertain',
        };
    }
  };

  const styles = getPredictionStyles();
  const PredictionIcon = styles.icon;

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
              {startup.name}
            </h3>
            <Badge variant="secondary" className="mt-1">
              {startup.industry}
            </Badge>
          </div>
          <div className={`p-2 rounded-lg ${styles.bg} ${styles.border} border`}>
            <PredictionIcon className={`w-5 h-5 ${styles.text}`} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {startup.description}
        </p>

        {/* Prediction Score */}
        {startup.confidence_score && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className={styles.text}>{styles.label}</span>
              <span className="font-medium">{startup.confidence_score}%</span>
            </div>
            <Progress
              value={startup.confidence_score}
              className="h-2"
            />
          </div>
        )}

        {/* Meta Info */}
        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          {startup.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {startup.location}
            </div>
          )}
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            Founded {startup.founded_year}
          </div>
          {startup.employees && (
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {startup.employees}
            </div>
          )}
          {startup.funding && (
            <div className="flex items-center gap-1 text-primary font-medium">
              {startup.funding}
            </div>
          )}
        </div>

        {/* Key Factors */}
        {startup.key_factors && startup.key_factors.length > 0 && (
          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground mb-2">Key Factors:</p>
            <div className="flex flex-wrap gap-1">
              {startup.key_factors.map((factor, index) => (
                <span
                  key={index}
                  className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                >
                  {factor}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StartupCard;
