import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Category, Vendor } from "@shared/schema";

export default function Assessment() {
  const [, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const mode = searchParams.get("mode") || "quick";
  
  const [step, setStep] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedVendors, setSelectedVendors] = useState<string[]>([]);
  const [culturalMaturity, setCulturalMaturity] = useState<string>("");

  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: vendors, isLoading: vendorsLoading } = useQuery<Vendor[]>({
    queryKey: ["/api/vendors"],
  });

  const totalSteps = mode === "quick" ? 3 : 5;
  const progress = (step / totalSteps) * 100;

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleVendorToggle = (vendorId: string) => {
    setSelectedVendors(prev =>
      prev.includes(vendorId)
        ? prev.filter(id => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      const params = new URLSearchParams({
        mode,
        categories: selectedCategories.join(","),
        vendors: selectedVendors.join(","),
        maturity: culturalMaturity,
      });
      setLocation(`/results?${params.toString()}`);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      setLocation("/");
    }
  };

  const canProceed = () => {
    if (step === 1 && mode === "quick") return selectedCategories.length > 0;
    if (step === 1 && mode === "deep") return selectedCategories.length > 0;
    if (step === 2 && mode === "deep") return selectedVendors.length > 0;
    if (step === 2 && mode === "quick") return culturalMaturity !== "";
    if (step === 3 && mode === "quick") return true;
    if (step === 3 && mode === "deep") return culturalMaturity !== "";
    return true;
  };

  if (categoriesLoading || vendorsLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading assessment...</p>
        </div>
      </div>
    );
  }

  const renderStepContent = () => {
    if (mode === "quick") {
      if (step === 1) {
        return (
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Select Your Tech Stack Categories
            </h3>
            <p className="text-muted-foreground mb-8">
              Choose the categories that represent your current technology infrastructure
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {categories?.map((category) => (
                <Card
                  key={category.id}
                  className={`p-6 cursor-pointer hover-elevate transition-all ${
                    selectedCategories.includes(category.id)
                      ? 'ring-2 ring-primary'
                      : ''
                  }`}
                  onClick={() => handleCategoryToggle(category.id)}
                  data-testid={`card-category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={selectedCategories.includes(category.id)}
                      onCheckedChange={() => handleCategoryToggle(category.id)}
                      data-testid={`checkbox-category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-lg font-semibold text-foreground">
                          {category.name}
                        </h4>
                        {category.isaLevel && (
                          <span className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">
                            Level {category.isaLevel}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      } else if (step === 2) {
        return (
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Cultural Maturity Assessment
            </h3>
            <p className="text-muted-foreground mb-8">
              How would you describe your organization's digital transformation readiness?
            </p>
            <RadioGroup value={culturalMaturity} onValueChange={setCulturalMaturity}>
              <div className="space-y-4">
                <Card className="p-6 hover-elevate cursor-pointer" onClick={() => setCulturalMaturity("paper")}>
                  <div className="flex items-start gap-4">
                    <RadioGroupItem value="paper" id="paper" data-testid="radio-maturity-paper" />
                    <Label htmlFor="paper" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-foreground mb-1">Paper-Based Operations</div>
                      <div className="text-sm text-muted-foreground">
                        Primarily manual processes, limited digital tools, heavy reliance on paper documentation
                      </div>
                    </Label>
                  </div>
                </Card>
                <Card className="p-6 hover-elevate cursor-pointer" onClick={() => setCulturalMaturity("hybrid")}>
                  <div className="flex items-start gap-4">
                    <RadioGroupItem value="hybrid" id="hybrid" data-testid="radio-maturity-hybrid" />
                    <Label htmlFor="hybrid" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-foreground mb-1">Hybrid Approach</div>
                      <div className="text-sm text-muted-foreground">
                        Mix of digital and manual processes, some systems integrated, ongoing digitization efforts
                      </div>
                    </Label>
                  </div>
                </Card>
                <Card className="p-6 hover-elevate cursor-pointer" onClick={() => setCulturalMaturity("digital")}>
                  <div className="flex items-start gap-4">
                    <RadioGroupItem value="digital" id="digital" data-testid="radio-maturity-digital" />
                    <Label htmlFor="digital" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-foreground mb-1">Digital-First Organization</div>
                      <div className="text-sm text-muted-foreground">
                        Fully digitized workflows, integrated systems, data-driven decision making
                      </div>
                    </Label>
                  </div>
                </Card>
              </div>
            </RadioGroup>
          </div>
        );
      } else if (step === 3) {
        return (
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Construction & Capital Projects
            </h3>
            <p className="text-muted-foreground mb-8">
              Do you manage construction projects or capital asset handovers?
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {vendors?.filter(v => v.categoryId === categories?.find(c => c.level === "Construction")?.id).map((vendor) => (
                <Card
                  key={vendor.id}
                  className={`p-6 cursor-pointer hover-elevate ${
                    selectedVendors.includes(vendor.id) ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleVendorToggle(vendor.id)}
                  data-testid={`card-vendor-${vendor.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={selectedVendors.includes(vendor.id)}
                      onCheckedChange={() => handleVendorToggle(vendor.id)}
                      data-testid={`checkbox-vendor-${vendor.name.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-foreground mb-1">
                        {vendor.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {vendor.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      }
    } else {
      if (step === 1) {
        return (
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Select Your Tech Stack Categories
            </h3>
            <p className="text-muted-foreground mb-8">
              Choose all categories that apply to your current infrastructure
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {categories?.map((category) => (
                <Card
                  key={category.id}
                  className={`p-6 cursor-pointer hover-elevate ${
                    selectedCategories.includes(category.id) ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleCategoryToggle(category.id)}
                  data-testid={`card-category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={selectedCategories.includes(category.id)}
                      onCheckedChange={() => handleCategoryToggle(category.id)}
                      data-testid={`checkbox-category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-lg font-semibold text-foreground">
                          {category.name}
                        </h4>
                        {category.isaLevel && (
                          <span className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">
                            Level {category.isaLevel}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      } else if (step === 2) {
        return (
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Vendor Selection
            </h3>
            <p className="text-muted-foreground mb-8">
              Select the specific vendors and products you currently use
            </p>
            <div className="space-y-6">
              {selectedCategories.map(catId => {
                const category = categories?.find(c => c.id === catId);
                const categoryVendors = vendors?.filter(v => v.categoryId === catId) || [];
                
                if (categoryVendors.length === 0) return null;
                
                return (
                  <div key={catId}>
                    <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      {category?.name}
                      {category?.isaLevel && (
                        <span className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">
                          Level {category.isaLevel}
                        </span>
                      )}
                    </h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      {categoryVendors.map(vendor => (
                        <Card
                          key={vendor.id}
                          className={`p-4 cursor-pointer hover-elevate ${
                            selectedVendors.includes(vendor.id) ? 'ring-2 ring-primary' : ''
                          }`}
                          onClick={() => handleVendorToggle(vendor.id)}
                          data-testid={`card-vendor-${vendor.name.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          <div className="flex items-start gap-3">
                            <Checkbox
                              checked={selectedVendors.includes(vendor.id)}
                              onCheckedChange={() => handleVendorToggle(vendor.id)}
                              data-testid={`checkbox-vendor-${vendor.name.toLowerCase().replace(/\s+/g, '-')}`}
                            />
                            <div className="flex-1 min-w-0">
                              <div className="font-semibold text-foreground text-sm mb-1 flex items-center gap-2">
                                {vendor.name}
                                {vendor.isLegacy && (
                                  <span className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                                    Legacy
                                  </span>
                                )}
                              </div>
                              {vendor.description && (
                                <p className="text-xs text-muted-foreground line-clamp-2">
                                  {vendor.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      } else if (step === 3) {
        return (
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Cultural Maturity Assessment
            </h3>
            <p className="text-muted-foreground mb-8">
              How would you describe your organization's digital transformation readiness?
            </p>
            <RadioGroup value={culturalMaturity} onValueChange={setCulturalMaturity}>
              <div className="space-y-4">
                <Card className="p-6 hover-elevate cursor-pointer" onClick={() => setCulturalMaturity("paper")}>
                  <div className="flex items-start gap-4">
                    <RadioGroupItem value="paper" id="paper-deep" data-testid="radio-maturity-paper" />
                    <Label htmlFor="paper-deep" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-foreground mb-1">Paper-Based Operations</div>
                      <div className="text-sm text-muted-foreground">
                        Primarily manual processes, limited digital tools, heavy reliance on paper documentation
                      </div>
                    </Label>
                  </div>
                </Card>
                <Card className="p-6 hover-elevate cursor-pointer" onClick={() => setCulturalMaturity("hybrid")}>
                  <div className="flex items-start gap-4">
                    <RadioGroupItem value="hybrid" id="hybrid-deep" data-testid="radio-maturity-hybrid" />
                    <Label htmlFor="hybrid-deep" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-foreground mb-1">Hybrid Approach</div>
                      <div className="text-sm text-muted-foreground">
                        Mix of digital and manual processes, some systems integrated, ongoing digitization efforts
                      </div>
                    </Label>
                  </div>
                </Card>
                <Card className="p-6 hover-elevate cursor-pointer" onClick={() => setCulturalMaturity("digital")}>
                  <div className="flex items-start gap-4">
                    <RadioGroupItem value="digital" id="digital-deep" data-testid="radio-maturity-digital" />
                    <Label htmlFor="digital-deep" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-foreground mb-1">Digital-First Organization</div>
                      <div className="text-sm text-muted-foreground">
                        Fully digitized workflows, integrated systems, data-driven decision making
                      </div>
                    </Label>
                  </div>
                </Card>
              </div>
            </RadioGroup>
          </div>
        );
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex h-full items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">M</span>
            </div>
            <h1 className="text-lg font-semibold text-foreground">
              Assessment
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Step {step} of {totalSteps}
            </span>
          </div>
        </div>
      </header>

      <div className="pt-20 pb-8">
        <div className="container max-w-4xl mx-auto px-6">
          <div className="mb-8">
            <Progress value={progress} className="h-2" data-testid="progress-assessment" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Button
              variant="outline"
              onClick={handleBack}
              data-testid="button-back"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {step === 1 ? "Cancel" : "Back"}
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              data-testid="button-next"
            >
              {step === totalSteps ? "View Results" : "Next"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
