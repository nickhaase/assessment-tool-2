import { useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedMode, setSelectedMode] = useState<string | null>(null);

  const handleModeSelect = (mode: string) => {
    setSelectedMode(mode);
  };

  const handleStart = () => {
    if (selectedMode) {
      setLocation(`/assessment?mode=${selectedMode}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-full items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">M</span>
            </div>
            <h1 className="text-lg font-semibold text-foreground">
              MaintainX Digital Transformation Engine
            </h1>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="container max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Optimize Your Industrial<br />Tech Stack
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Expert assessment platform that identifies gaps across your ISA-95 architecture and delivers AI-powered recommendations for seamless digital transformation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <h3 className="text-2xl font-semibold text-foreground mb-6 text-center">
              Choose Your Assessment Mode
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <Card
                className={`p-8 cursor-pointer transition-all duration-300 hover-elevate ${
                  selectedMode === 'quick'
                    ? 'ring-2 ring-primary shadow-lg shadow-primary/20'
                    : ''
                }`}
                onClick={() => handleModeSelect('quick')}
                data-testid="card-mode-quick"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-semibold text-foreground mb-2">
                      Quick Assessment
                    </h4>
                    <div className="flex items-center gap-2 text-muted-foreground mb-3">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm font-medium">5 minutes</span>
                    </div>
                  </div>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                  High-level analysis of your tech stack categories, digital maturity, and critical gaps. Perfect for executive overviews and initial planning.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Category-level assessment (ERP, MES, SCADA)
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Cultural maturity evaluation
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Gap identification and priority ranking
                  </li>
                </ul>
              </Card>

              <Card
                className={`p-8 cursor-pointer transition-all duration-300 hover-elevate ${
                  selectedMode === 'deep'
                    ? 'ring-2 ring-primary shadow-lg shadow-primary/20'
                    : ''
                }`}
                onClick={() => handleModeSelect('deep')}
                data-testid="card-mode-deep"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
                    <svg className="h-6 w-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-semibold text-foreground mb-2">
                      Deep Dive
                    </h4>
                    <div className="flex items-center gap-2 text-muted-foreground mb-3">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm font-medium">15 minutes</span>
                    </div>
                  </div>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                  Comprehensive vendor-specific analysis with protocol mapping and detailed integration recommendations. Ideal for implementation planning.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-success" />
                    Vendor-specific selection (SAP, Ignition, Procore)
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-success" />
                    Protocol and integration mapping
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-success" />
                    Construction handover analysis
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-success" />
                    Detailed ROI and effort estimates
                  </li>
                </ul>
              </Card>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center"
          >
            <Button
              size="lg"
              onClick={handleStart}
              disabled={!selectedMode}
              className="px-8 py-6 text-lg font-semibold"
              data-testid="button-start-assessment"
            >
              Start Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-24 grid md:grid-cols-3 gap-8"
          >
            <div className="text-center">
              <div className="h-16 w-16 rounded-xl bg-card mx-auto mb-4 flex items-center justify-center">
                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                ISA-95 Mapping
              </h4>
              <p className="text-sm text-muted-foreground">
                Evaluate your tech stack across all five ISA-95 levels from sensors to ERP
              </p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 rounded-xl bg-card mx-auto mb-4 flex items-center justify-center">
                <svg className="h-8 w-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                AI-Powered Insights
              </h4>
              <p className="text-sm text-muted-foreground">
                Get personalized recommendations based on your specific architecture and gaps
              </p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 rounded-xl bg-card mx-auto mb-4 flex items-center justify-center">
                <svg className="h-8 w-8 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Strategy Deck Export
              </h4>
              <p className="text-sm text-muted-foreground">
                Download a complete PowerPoint with executive summary and implementation roadmap
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
