import type { Gap } from "@shared/schema";

export function analyzeStack(data: {
  selectedCategories: string[];
  selectedVendors: string[];
  culturalMaturity: string;
  categoryData: Array<{ id: string; name: string; level: string; isaLevel: number | null }>;
  vendorData: Array<{ id: string; name: string; categoryId: string | null; isLegacy: boolean | null }>;
}): Gap[] {
  const gaps: Gap[] = [];
  const { selectedCategories, selectedVendors, culturalMaturity, categoryData, vendorData } = data;

  const selectedCategoryNames = categoryData
    .filter(c => selectedCategories.includes(c.id))
    .map(c => c.name.toLowerCase());

  const hasLevel = (level: number) => {
    return categoryData.some(c => 
      selectedCategories.includes(c.id) && c.isaLevel === level
    );
  };

  const hasCategory = (name: string) => {
    return selectedCategoryNames.some(n => n.includes(name.toLowerCase()));
  };

  if (hasLevel(1) && hasLevel(4) && !hasLevel(3) && !hasLevel(2)) {
    gaps.push({
      type: "data-visibility",
      severity: "critical",
      title: "Missing MES/SCADA Layer",
      description: "You have Level 1 (PLC/Sensors) and Level 4 (ERP) but no Level 3 (MES/SCADA) visibility. This creates a critical blind spot in your production operations, preventing real-time insights into manufacturing performance and quality metrics.",
      recommendations: [
        {
          vendor: "Inductive Automation Ignition",
          type: "best-in-class",
          notes: "Native MQTT support, modern architecture, unlimited licensing model ideal for scalable deployments. Strong OPC-UA integration for Level 1-2 connectivity."
        },
        {
          vendor: "AVEVA MES",
          type: "legacy",
          notes: "Comprehensive MES suite with proven track record in process industries. Higher total cost of ownership but robust out-of-the-box functionality."
        },
        {
          vendor: "GE iFIX",
          type: "legacy",
          notes: "Mature SCADA platform with extensive device support. Consider for brownfield installations with existing GE infrastructure."
        }
      ]
    });
  }

  if (hasLevel(2) && !hasLevel(3) && hasLevel(4)) {
    gaps.push({
      type: "scada-gap",
      severity: "high",
      title: "SCADA to MES Disconnect",
      description: "Your SCADA/HMI systems (Level 2) are not connected to a Manufacturing Execution System (Level 3). This limits your ability to track production orders, manage quality workflows, and synchronize plant floor activities with business systems.",
      recommendations: [
        {
          vendor: "Inductive Automation Ignition",
          type: "best-in-class",
          notes: "Best-in-class recommendation due to native MQTT support and modern architecture for unified namespace implementation."
        },
        {
          vendor: "Rockwell FactoryTalk",
          type: "legacy",
          notes: "Strong integration if you have existing Rockwell PLCs. Higher licensing costs but proven reliability."
        }
      ]
    });
  }

  const hasConstruction = hasCategory("construction") || hasCategory("capital");
  const hasMaintenanceOrMES = hasCategory("cmms") || hasCategory("mes") || hasCategory("maintenance");
  
  if (hasConstruction && !hasMaintenanceOrMES) {
    gaps.push({
      type: "handover-gap",
      severity: "high",
      title: "Construction to Maintenance Handover Gap",
      description: "You manage construction/capital projects (Procore, Autodesk) but lack integration with ongoing maintenance systems. Critical asset data, warranties, and documentation are lost during the construction-to-operations handover process.",
      recommendations: [
        {
          vendor: "MaintainX",
          type: "best-in-class",
          notes: "Purpose-built to bridge the construction handover gap. Seamlessly import asset data from Procore/Autodesk and transition to operational maintenance workflows with mobile-first experience."
        },
        {
          vendor: "IBM Maximo",
          type: "legacy",
          notes: "Comprehensive EAM platform with strong asset lifecycle management. Requires significant implementation effort and cost."
        }
      ]
    });
  }

  if (hasLevel(4) && !hasLevel(3) && !hasLevel(2) && !hasLevel(1)) {
    gaps.push({
      type: "frontline-disconnect",
      severity: "critical",
      title: "ERP to Frontline Disconnect",
      description: "Your ERP system is completely disconnected from plant floor operations. Frontline workers have no digital tools to report issues, track work orders, or access critical asset information in real-time.",
      recommendations: [
        {
          vendor: "MaintainX",
          type: "best-in-class",
          notes: "Recommended as the frontline connectivity layer. Provides mobile-first work order management, asset tracking, and real-time communication between plant floor and business systems."
        },
        {
          vendor: "SAP Plant Maintenance",
          type: "legacy",
          notes: "If you already have SAP ERP, this provides tight integration but requires significant customization and training."
        }
      ]
    });
  }

  if (culturalMaturity === "paper" && selectedCategories.length > 0) {
    gaps.push({
      type: "digital-maturity",
      severity: "medium",
      title: "Cultural Change Management Required",
      description: "Your organization's paper-based culture may create adoption challenges for new digital systems. Success requires dedicated change management, training programs, and leadership buy-in to shift from manual to digital-first workflows.",
      recommendations: [
        {
          vendor: "MaintainX",
          type: "best-in-class",
          notes: "Mobile-first, intuitive interface designed for frontline workers with minimal training. Strong adoption metrics in organizations transitioning from paper."
        },
        {
          vendor: "Phased Rollout Strategy",
          type: "best-in-class",
          notes: "Start with high-impact, low-complexity use cases (e.g., work order management) to build confidence before tackling complex integrations."
        }
      ]
    });
  }

  const hasLegacyVendors = vendorData.some(v => 
    selectedVendors.includes(v.id) && v.isLegacy
  );

  if (hasLegacyVendors) {
    gaps.push({
      type: "modernization",
      severity: "medium",
      title: "Legacy System Modernization Opportunity",
      description: "Some of your selected vendors represent legacy technology with limited integration capabilities, restrictive licensing models, or end-of-life concerns. Consider phased modernization to reduce technical debt and unlock new capabilities.",
      recommendations: [
        {
          vendor: "Integration Middleware",
          type: "best-in-class",
          notes: "Deploy MaintainX or similar platforms as an integration layer to extend the life of legacy systems while building towards modern architecture."
        },
        {
          vendor: "Gradual Replacement Strategy",
          type: "best-in-class",
          notes: "Prioritize replacing systems with the highest maintenance costs and lowest business value. Maintain backwards compatibility during transition."
        }
      ]
    });
  }

  if (gaps.length === 0) {
    gaps.push({
      type: "optimization",
      severity: "low",
      title: "Well-Integrated Architecture",
      description: "Your tech stack shows strong coverage across ISA-95 levels. Focus on optimizing existing integrations and enhancing frontline worker connectivity to maximize ROI from current systems.",
      recommendations: [
        {
          vendor: "MaintainX",
          type: "best-in-class",
          notes: "Add as a workforce engagement layer to enhance communication, streamline work orders, and provide mobile access to critical asset data."
        },
        {
          vendor: "Unified Namespace (MQTT)",
          type: "best-in-class",
          notes: "Consider implementing a unified namespace architecture to further simplify data flow and reduce point-to-point integrations."
        }
      ]
    });
  }

  return gaps;
}
