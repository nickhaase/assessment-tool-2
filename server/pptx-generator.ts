import pptxgen from "pptxgenjs";
import type { Gap } from "@shared/schema";

export async function generateStrategyDeck(data: {
  gaps: Gap[];
  aiRecommendations: string;
  mode: string;
  maturity: string;
}): Promise<Buffer> {
  const pptx = new pptxgen();

  pptx.author = "MaintainX Digital Transformation Engine";
  pptx.company = "MaintainX";
  pptx.title = "Digital Transformation Strategy Deck";
  pptx.subject = "Tech Stack Assessment & Recommendations";

  const primaryColor = "246CFF";
  const successColor = "2ED888";
  const warningColor = "FFA945";
  const bgColor = "001E40";
  const textColor = "FFFFFF";

  const slide1 = pptx.addSlide();
  slide1.background = { color: bgColor };
  slide1.addText("Digital Transformation Strategy", {
    x: 0.5,
    y: 2.5,
    w: 9,
    h: 1,
    fontSize: 44,
    bold: true,
    color: textColor,
    align: "center",
  });
  slide1.addText("Tech Stack Assessment & Gap Analysis", {
    x: 0.5,
    y: 3.5,
    w: 9,
    h: 0.5,
    fontSize: 24,
    color: "B8C5D6",
    align: "center",
  });
  slide1.addText("Powered by MaintainX", {
    x: 0.5,
    y: 5,
    w: 9,
    h: 0.3,
    fontSize: 14,
    color: primaryColor,
    align: "center",
  });

  const slide2 = pptx.addSlide();
  slide2.background = { color: bgColor };
  slide2.addText("Executive Summary", {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 0.6,
    fontSize: 32,
    bold: true,
    color: textColor,
  });

  const summaryText = data.aiRecommendations || "Your organization demonstrates strong potential for digital transformation. We've identified key integration opportunities that will enhance operational efficiency and data visibility.";
  
  slide2.addText(summaryText, {
    x: 0.5,
    y: 1.5,
    w: 9,
    h: 3.5,
    fontSize: 16,
    color: textColor,
    valign: "top",
    lineSpacing: 24,
  });

  slide2.addText(`Assessment Mode: ${data.mode === 'quick' ? 'Quick Assessment (5 min)' : 'Deep Dive (15 min)'}`, {
    x: 0.5,
    y: 5.2,
    w: 4,
    h: 0.3,
    fontSize: 12,
    color: "B8C5D6",
  });

  slide2.addText(`Cultural Maturity: ${data.maturity}`, {
    x: 0.5,
    y: 5.6,
    w: 4,
    h: 0.3,
    fontSize: 12,
    color: "B8C5D6",
  });

  const slide3 = pptx.addSlide();
  slide3.background = { color: bgColor };
  slide3.addText("Current State: ISA-95 Pyramid", {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 0.6,
    fontSize: 32,
    bold: true,
    color: textColor,
  });

  slide3.addText("Traditional hierarchical architecture creates data silos and limits real-time visibility across operational levels.", {
    x: 0.5,
    y: 1.3,
    w: 9,
    h: 0.5,
    fontSize: 14,
    color: "B8C5D6",
  });

  const levels = [
    { level: 4, name: "ERP - Business Planning", y: 2.2, width: 7 },
    { level: 3, name: "MES - Manufacturing Operations", y: 3.0, width: 8 },
    { level: 2, name: "SCADA - Supervisory Control", y: 3.8, width: 8.5 },
    { level: 1, name: "PLC - Process Control", y: 4.6, width: 9 },
  ];

  levels.forEach(level => {
    const hasGap = data.gaps.some(g => 
      g.title.toLowerCase().includes(`level ${level.level}`) ||
      g.description.toLowerCase().includes(level.name.split(" ")[0].toLowerCase())
    );
    
    slide3.addShape(pptx.ShapeType.rect, {
      x: (10 - level.width) / 2,
      y: level.y,
      w: level.width,
      h: 0.6,
      fill: { color: hasGap ? warningColor : primaryColor, transparency: 30 },
      line: { color: hasGap ? warningColor : primaryColor, width: 2 },
    });

    slide3.addText(level.name, {
      x: (10 - level.width) / 2,
      y: level.y,
      w: level.width,
      h: 0.6,
      fontSize: 14,
      bold: true,
      color: textColor,
      align: "center",
      valign: "middle",
    });
  });

  const slide4 = pptx.addSlide();
  slide4.background = { color: bgColor };
  slide4.addText("Gap Analysis", {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 0.6,
    fontSize: 32,
    bold: true,
    color: textColor,
  });

  slide4.addText(`Identified ${data.gaps.length} critical gap${data.gaps.length !== 1 ? 's' : ''} requiring attention`, {
    x: 0.5,
    y: 1.3,
    w: 9,
    h: 0.4,
    fontSize: 14,
    color: "B8C5D6",
  });

  let gapY = 2.0;
  data.gaps.slice(0, 3).forEach((gap, index) => {
    const severityColor = 
      gap.severity.toLowerCase() === 'critical' ? 'FF4545' :
      gap.severity.toLowerCase() === 'high' ? warningColor :
      gap.severity.toLowerCase() === 'medium' ? primaryColor : successColor;

    slide4.addShape(pptx.ShapeType.rect, {
      x: 0.5,
      y: gapY,
      w: 9,
      h: 1.0,
      fill: { color: "003366" },
      line: { color: severityColor, width: 2 },
    });

    slide4.addText(gap.title, {
      x: 0.7,
      y: gapY + 0.15,
      w: 6,
      h: 0.3,
      fontSize: 16,
      bold: true,
      color: textColor,
    });

    slide4.addText(gap.severity.toUpperCase(), {
      x: 7.5,
      y: gapY + 0.15,
      w: 1.8,
      h: 0.3,
      fontSize: 12,
      bold: true,
      color: severityColor,
      align: "right",
    });

    slide4.addText(gap.description.substring(0, 120) + (gap.description.length > 120 ? "..." : ""), {
      x: 0.7,
      y: gapY + 0.5,
      w: 8.4,
      h: 0.4,
      fontSize: 11,
      color: "B8C5D6",
    });

    gapY += 1.15;
  });

  const slide5 = pptx.addSlide();
  slide5.background = { color: bgColor };
  slide5.addText("Immediate Wins & Next Steps", {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 0.6,
    fontSize: 32,
    bold: true,
    color: textColor,
  });

  const steps = [
    {
      title: "Deploy MaintainX Integration Layer",
      desc: "Bridge existing systems without a full infrastructure overhaul. Quick ROI with minimal disruption.",
    },
    {
      title: "Address Critical Gaps First",
      desc: "Prioritize high-severity gaps that impact real-time visibility and operational efficiency.",
    },
    {
      title: "Phased Modernization Approach",
      desc: "Replace legacy systems gradually while maintaining backward compatibility during transition.",
    },
    {
      title: "Invest in Change Management",
      desc: "Ensure frontline adoption through training, leadership buy-in, and clear communication.",
    },
  ];

  let stepY = 1.5;
  steps.forEach((step, index) => {
    slide5.addShape(pptx.ShapeType.ellipse, {
      x: 0.6,
      y: stepY + 0.1,
      w: 0.4,
      h: 0.4,
      fill: { color: primaryColor },
    });

    slide5.addText((index + 1).toString(), {
      x: 0.6,
      y: stepY + 0.1,
      w: 0.4,
      h: 0.4,
      fontSize: 16,
      bold: true,
      color: textColor,
      align: "center",
      valign: "middle",
    });

    slide5.addText(step.title, {
      x: 1.2,
      y: stepY,
      w: 8,
      h: 0.3,
      fontSize: 14,
      bold: true,
      color: textColor,
    });

    slide5.addText(step.desc, {
      x: 1.2,
      y: stepY + 0.35,
      w: 8,
      h: 0.4,
      fontSize: 11,
      color: "B8C5D6",
    });

    stepY += 1.0;
  });

  return pptx.write({ outputType: "nodebuffer" }) as Promise<Buffer>;
}
