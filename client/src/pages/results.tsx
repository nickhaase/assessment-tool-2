import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Download, ArrowLeft, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { ParadigmShift } from "@/components/paradigm-shift";
import { GapAnalysis } from "@/components/gap-analysis";
import { apiRequest } from "@/lib/queryClient";
import type { Assessment, Gap } from "@shared/schema";

export default function Results() {
  const [, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const mode = searchParams.get("mode") || "quick";
  const categories = searchParams.get("categories")?.split(",") || [];
  const vendors = searchParams.get("vendors")?.split(",") || [];
  const maturity = searchParams.get("maturity") || "";

  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [showVisualization, setShowVisualization] = useState(false);

  const createAssessmentMutation = useMutation({
    mutationFn: async (data: {
      mode: string;
      selectedCategories: string[];
      selectedVendors: string[];
      culturalMaturity: string;
    }) => {
      const response = await apiRequest("POST", "/api/assessments", data);
      return response as Assessment;
    },
    onSuccess: (data) => {
      setAssessment(data);
      setTimeout(() => setShowVisualization(true), 500);
    },
  });

  const downloadReportMutation = useMutation({
    mutationFn: async (assessmentId: string) => {
      const response = await fetch(`/api/assessments/${assessmentId}/report`, {
        method: "GET",
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "MaintainX-Strategy-Deck.pptx";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    },
  });

  useEffect(() => {
    createAssessmentMutation.mutate({
      mode,
      selectedCategories: categories,
      selectedVendors: vendors,
      culturalMaturity: maturity,
    });
  }, []);

  const handleDownloadReport = () => {
    if (assessment?.id) {
      downloadReportMutation.mutate(assessment.id);
    }
  };

  if (createAssessmentMutation.isPending) {
    return (
      <div className="min-h-screen bg-background">
        <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-border bg-background/95 backdrop-blur">
          <div className="container flex h-full items-center px-6">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">M</span>
              </div>
              <h1 className="text-lg font-semibold text-foreground">
                Analyzing Your Tech Stack
              </h1>
            </div>
          </div>
        </header>

        <div className="pt-24 pb-16">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <div className="h-16 w-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-foreground mb-4">
                AI Analysis in Progress
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our consultant engine is identifying gaps, evaluating integration points, and generating personalized recommendations for your tech stack...
              </p>
            </div>

            <div className="space-y-4">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (createAssessmentMutation.isError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 max-w-md mx-4">
          <div className="text-center">
            <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Analysis Failed
            </h3>
            <p className="text-muted-foreground mb-6">
              We encountered an error while analyzing your tech stack. Please try again.
            </p>
            <Button onClick={() => setLocation("/")} data-testid="button-retry">
              Start New Assessment
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (!assessment) return null;

  const gaps = assessment.gaps || [];

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex h-full items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">M</span>
            </div>
            <h1 className="text-lg font-semibold text-foreground">
              Assessment Results
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => setLocation("/")}
              data-testid="button-home"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              New Assessment
            </Button>
            <Button
              onClick={handleDownloadReport}
              disabled={downloadReportMutation.isPending}
              data-testid="button-download-report"
            >
              <Download className="mr-2 h-4 w-4" />
              {downloadReportMutation.isPending ? "Generating..." : "Download Strategy Deck"}
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="container max-w-7xl mx-auto px-6 space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Your Digital Transformation Roadmap
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We've identified {gaps.length} critical gap{gaps.length !== 1 ? 's' : ''} in your architecture and generated tailored recommendations
              </p>
            </div>
          </motion.div>

          <ParadigmShift
            gaps={gaps}
            selectedCategories={categories}
            show={showVisualization}
          />

          <GapAnalysis
            gaps={gaps}
            aiRecommendations={assessment.aiRecommendations || ""}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-card border border-card-border rounded-xl p-8"
          >
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Next Steps
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  Download Your Strategy Deck
                </h4>
                <p className="text-muted-foreground ml-10">
                  Get a comprehensive PowerPoint presentation with executive summary, gap analysis, and implementation roadmap
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-success/10 flex items-center justify-center">
                    <span className="text-success font-bold">2</span>
                  </div>
                  Prioritize Quick Wins
                </h4>
                <p className="text-muted-foreground ml-10">
                  Deploy MaintainX as your integration layer to bridge existing systems without a full infrastructure overhaul
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-warning/10 flex items-center justify-center">
                    <span className="text-warning font-bold">3</span>
                  </div>
                  Consult with Experts
                </h4>
                <p className="text-muted-foreground ml-10">
                  Connect with our solutions architects to discuss vendor selection and integration strategies
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-bold">4</span>
                  </div>
                  Plan Implementation
                </h4>
                <p className="text-muted-foreground ml-10">
                  Use our effort estimates and ROI projections to build your business case and timeline
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
