import { storage } from "./storage";

export async function seedDatabase() {
  try {
    console.log("Checking if database is already seeded...");
    const existingCategories = await storage.getAllCategories();
    
    if (existingCategories.length > 0) {
      console.log("Database already seeded, skipping...");
      return;
    }

    console.log("Seeding database with categories and vendors...");

    const erpCategory = await storage.createCategory({
      name: "Enterprise Resource Planning (ERP)",
      level: "Business Planning",
      description: "Business planning and resource management systems",
      isaLevel: 4,
    });

    const mesCategory = await storage.createCategory({
      name: "Manufacturing Execution System (MES)",
      level: "Manufacturing Operations",
      description: "Production execution, quality management, and shop floor control",
      isaLevel: 3,
    });

    const scadaCategory = await storage.createCategory({
      name: "SCADA / HMI",
      level: "Supervisory Control",
      description: "Supervisory control and data acquisition systems",
      isaLevel: 2,
    });

    const plcCategory = await storage.createCategory({
      name: "PLC / Sensors",
      level: "Process Control",
      description: "Programmable logic controllers and field devices",
      isaLevel: 1,
    });

    const cmmsCategory = await storage.createCategory({
      name: "CMMS / Asset Management",
      level: "Maintenance",
      description: "Computerized maintenance management systems",
      isaLevel: null,
    });

    const constructionCategory = await storage.createCategory({
      name: "Construction & Capital Projects",
      level: "Construction",
      description: "Project management and asset handover for capital projects",
      isaLevel: null,
    });

    await storage.createVendor({
      name: "SAP S/4HANA",
      categoryId: erpCategory.id,
      description: "Comprehensive ERP for manufacturing and supply chain",
      isLegacy: false,
      integrationEffort: "High",
    });

    await storage.createVendor({
      name: "Oracle NetSuite",
      categoryId: erpCategory.id,
      description: "Cloud ERP for mid-market manufacturers",
      isLegacy: false,
      integrationEffort: "Medium",
    });

    await storage.createVendor({
      name: "Microsoft Dynamics 365",
      categoryId: erpCategory.id,
      description: "Cloud-based ERP with strong Azure integration",
      isLegacy: false,
      integrationEffort: "Medium",
    });

    await storage.createVendor({
      name: "Inductive Automation Ignition",
      categoryId: mesCategory.id,
      description: "Modern MES/SCADA with unlimited licensing and native MQTT",
      isLegacy: false,
      integrationEffort: "Low",
    });

    await storage.createVendor({
      name: "AVEVA MES",
      categoryId: mesCategory.id,
      description: "Comprehensive MES suite for process industries",
      isLegacy: true,
      integrationEffort: "High",
    });

    await storage.createVendor({
      name: "Rockwell FactoryTalk",
      categoryId: mesCategory.id,
      description: "Integrated MES platform for Rockwell ecosystems",
      isLegacy: true,
      integrationEffort: "High",
    });

    await storage.createVendor({
      name: "Siemens Opcenter",
      categoryId: mesCategory.id,
      description: "Holistic MES for discrete and process manufacturing",
      isLegacy: false,
      integrationEffort: "High",
    });

    await storage.createVendor({
      name: "GE iFIX",
      categoryId: scadaCategory.id,
      description: "Mature SCADA platform with extensive device support",
      isLegacy: true,
      integrationEffort: "Medium",
    });

    await storage.createVendor({
      name: "Wonderware System Platform",
      categoryId: scadaCategory.id,
      description: "Industrial SCADA with strong HMI capabilities",
      isLegacy: true,
      integrationEffort: "High",
    });

    await storage.createVendor({
      name: "Inductive Automation Perspective",
      categoryId: scadaCategory.id,
      description: "Web-based HMI/SCADA with responsive design",
      isLegacy: false,
      integrationEffort: "Low",
    });

    await storage.createVendor({
      name: "Rockwell Allen-Bradley PLCs",
      categoryId: plcCategory.id,
      description: "Industry-standard PLCs for process control",
      isLegacy: false,
      integrationEffort: "Low",
    });

    await storage.createVendor({
      name: "Siemens S7 PLCs",
      categoryId: plcCategory.id,
      description: "Reliable PLCs with global support",
      isLegacy: false,
      integrationEffort: "Low",
    });

    await storage.createVendor({
      name: "Modbus RTU Devices",
      categoryId: plcCategory.id,
      description: "Legacy serial communication protocol devices",
      isLegacy: true,
      integrationEffort: "Medium",
    });

    await storage.createVendor({
      name: "MaintainX",
      categoryId: cmmsCategory.id,
      description: "Mobile-first CMMS for frontline worker connectivity",
      isLegacy: false,
      integrationEffort: "Low",
    });

    await storage.createVendor({
      name: "IBM Maximo",
      categoryId: cmmsCategory.id,
      description: "Comprehensive EAM platform with asset lifecycle management",
      isLegacy: true,
      integrationEffort: "High",
    });

    await storage.createVendor({
      name: "Fiix by Rockwell",
      categoryId: cmmsCategory.id,
      description: "Cloud-based CMMS with strong mobile capabilities",
      isLegacy: false,
      integrationEffort: "Medium",
    });

    await storage.createVendor({
      name: "Procore",
      categoryId: constructionCategory.id,
      description: "Leading construction project management platform",
      isLegacy: false,
      integrationEffort: "Medium",
    });

    await storage.createVendor({
      name: "Autodesk Construction Cloud",
      categoryId: constructionCategory.id,
      description: "Integrated BIM and construction management suite",
      isLegacy: false,
      integrationEffort: "High",
    });

    await storage.createVendor({
      name: "Oracle Primavera",
      categoryId: constructionCategory.id,
      description: "Enterprise project portfolio management for capital projects",
      isLegacy: true,
      integrationEffort: "High",
    });

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}
