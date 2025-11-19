import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import type { Gap } from "@shared/schema";

interface ParadigmShiftProps {
  gaps: Gap[];
  selectedCategories: string[];
  show: boolean;
}

export function ParadigmShift({ gaps, selectedCategories, show }: ParadigmShiftProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (show) {
      setTimeout(() => setAnimate(true), 500);
    }
  }, [show]);

  const levels = [
    { level: 4, name: "ERP", color: "bg-chart-1" },
    { level: 3, name: "MES/SCADA", color: "bg-chart-2" },
    { level: 2, name: "SCADA/HMI", color: "bg-chart-3" },
    { level: 1, name: "PLC/Sensors", color: "bg-chart-4" },
  ];

  const hasGapAtLevel = (levelName: string) => {
    return gaps.some(gap => 
      gap.title.toLowerCase().includes(levelName.toLowerCase()) ||
      gap.description.toLowerCase().includes(levelName.toLowerCase())
    );
  };

  if (!show) return null;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-3xl font-bold text-foreground mb-3">
          The Paradigm Shift
        </h3>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Transforming from rigid hierarchical architecture to a unified, interconnected platform
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="p-8 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <svg className="h-5 w-5 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-foreground">
                Current State: ISA-95 Pyramid
              </h4>
            </div>
            
            <div className="space-y-3">
              {levels.map((level, index) => {
                const hasGap = hasGapAtLevel(level.name);
                return (
                  <motion.div
                    key={level.level}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className={`relative rounded-lg p-4 ${
                      hasGap 
                        ? 'bg-warning/10 border-2 border-warning/30' 
                        : 'bg-muted/30 border border-border'
                    }`}
                    style={{
                      width: `${100 - index * 15}%`,
                      marginLeft: `${index * 7.5}%`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`h-3 w-3 rounded-full ${hasGap ? 'bg-warning' : level.color}`} />
                        <span className="font-semibold text-foreground text-sm">
                          Level {level.level}
                        </span>
                        <span className="text-muted-foreground text-sm">
                          {level.name}
                        </span>
                      </div>
                      {hasGap && (
                        <span className="text-xs font-medium text-warning flex items-center gap-1">
                          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          Gap Detected
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">The Problem:</span> Rigid siloed architecture creates data islands, making it difficult to gain real-time visibility and coordinate between levels.
              </p>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: animate ? 1 : 0, x: animate ? 0 : 20 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Card className="p-8 h-full relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-success/5 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <svg className="h-5 w-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-foreground">
                  Future State: Unified Namespace
                </h4>
              </div>

              <div className="space-y-3 mb-6">
                {levels.map((level, index) => (
                  <motion.div
                    key={level.level}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: animate ? 1 : 0, scale: animate ? 1 : 0.9 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="relative rounded-lg p-4 bg-muted/30 border border-border"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-3 w-3 rounded-full ${level.color}`} />
                      <span className="font-semibold text-foreground text-sm">
                        Level {level.level}
                      </span>
                      <span className="text-muted-foreground text-sm">
                        {level.name}
                      </span>
                      <div className="ml-auto">
                        <svg className="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: animate ? 1 : 0, scale: animate ? 1 : 0.8 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="relative"
              >
                <div className="p-6 bg-primary/10 border-2 border-primary rounded-lg relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-primary/5"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="relative z-10 text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground font-bold text-sm">M</span>
                      </div>
                      <h5 className="text-lg font-bold text-foreground">
                        MaintainX Integration Layer
                      </h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Connected Workforce & Orchestration Platform
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="mt-6 p-4 bg-success/5 border border-success/20 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">The Solution:</span> MaintainX creates a unified data fabric, enabling seamless communication and real-time insights across all systems.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
