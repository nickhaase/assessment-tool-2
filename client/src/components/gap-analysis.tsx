import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { AlertCircle, TrendingUp, Zap } from "lucide-react";
import type { Gap } from "@shared/schema";

interface GapAnalysisProps {
  gaps: Gap[];
  aiRecommendations: string;
}

export function GapAnalysis({ gaps, aiRecommendations }: GapAnalysisProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "high":
        return "bg-warning/10 text-warning border-warning/20";
      case "medium":
        return "bg-primary/10 text-primary border-primary/20";
      default:
        return "bg-success/10 text-success border-success/20";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical":
      case "high":
        return <AlertCircle className="h-4 w-4" />;
      case "medium":
        return <TrendingUp className="h-4 w-4" />;
      default:
        return <Zap className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-3xl font-bold text-foreground mb-3">
          Gap Analysis & Recommendations
        </h3>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Identified disconnects and strategic recommendations to optimize your digital infrastructure
        </p>
      </div>

      {aiRecommendations && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-success/5 border-primary/20">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-semibold text-foreground mb-3">
                  AI-Generated Insights
                </h4>
                <div className="prose prose-invert max-w-none">
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                    {aiRecommendations}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      <div className="space-y-6">
        {gaps.map((gap, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
          >
            <Card className="p-6 hover-elevate" data-testid={`card-gap-${index}`}>
              <div className="flex items-start gap-4 mb-4">
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  gap.severity.toLowerCase() === 'critical' ? 'bg-destructive/10' :
                  gap.severity.toLowerCase() === 'high' ? 'bg-warning/10' :
                  gap.severity.toLowerCase() === 'medium' ? 'bg-primary/10' :
                  'bg-success/10'
                }`}>
                  {getSeverityIcon(gap.severity)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-foreground mb-2">
                        {gap.title}
                      </h4>
                      <Badge 
                        className={`${getSeverityColor(gap.severity)} border`}
                        data-testid={`badge-severity-${gap.severity.toLowerCase()}`}
                      >
                        {gap.severity} Priority
                      </Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {gap.description}
                  </p>

                  {gap.recommendations && gap.recommendations.length > 0 && (
                    <div className="space-y-4">
                      <h5 className="font-semibold text-foreground flex items-center gap-2">
                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Recommended Solutions
                      </h5>
                      <div className="grid md:grid-cols-2 gap-4">
                        {gap.recommendations.map((rec, recIndex) => (
                          <Card
                            key={recIndex}
                            className={`p-4 ${
                              rec.type === 'best-in-class'
                                ? 'bg-primary/5 border-primary/30'
                                : 'bg-muted/30'
                            }`}
                            data-testid={`card-recommendation-${recIndex}`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                rec.type === 'best-in-class' ? 'bg-primary/10' : 'bg-muted'
                              }`}>
                                {rec.type === 'best-in-class' ? (
                                  <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                ) : (
                                  <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                  </svg>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h6 className="font-semibold text-foreground text-sm">
                                    {rec.vendor}
                                  </h6>
                                  {rec.type === 'best-in-class' && (
                                    <Badge variant="outline" className="text-xs border-primary text-primary">
                                      Recommended
                                    </Badge>
                                  )}
                                  {rec.type === 'legacy' && (
                                    <Badge variant="outline" className="text-xs border-muted-foreground text-muted-foreground">
                                      Legacy
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                  {rec.notes}
                                </p>
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {gaps.length === 0 && (
        <Card className="p-12 text-center">
          <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <svg className="h-8 w-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h4 className="text-2xl font-semibold text-foreground mb-2">
            Excellent Architecture
          </h4>
          <p className="text-muted-foreground max-w-md mx-auto">
            Your tech stack shows strong integration across all ISA-95 levels. Consider MaintainX to further optimize workforce connectivity and real-time collaboration.
          </p>
        </Card>
      )}
    </div>
  );
}
