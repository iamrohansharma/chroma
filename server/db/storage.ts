import { Assessment, InsertAssessment, ActionItem, InsertActionItem, ComplianceFramework, InsertFramework } from "./schema";

// Storage interface for abstraction
export interface IStorage {
  // Assessment operations
  getAssessments(): Promise<Assessment[]>;
  getAssessmentById(id: number): Promise<Assessment | undefined>;
  getAssessmentsByFramework(frameworkType: string): Promise<Assessment[]>;
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  updateAssessment(id: number, assessment: Partial<InsertAssessment>): Promise<Assessment | undefined>;
  
  // Action item operations
  getActionItems(): Promise<ActionItem[]>;
  getActionItemsByAssessment(assessmentId: number): Promise<ActionItem[]>;
  getActionItemsByFramework(frameworkType: string): Promise<ActionItem[]>;
  createActionItem(actionItem: InsertActionItem): Promise<ActionItem>;
  updateActionItem(id: number, actionItem: Partial<InsertActionItem>): Promise<ActionItem | undefined>;
  
  // Framework operations
  getFrameworks(): Promise<ComplianceFramework[]>;
  getFrameworkByName(name: string): Promise<ComplianceFramework | undefined>;
  createFramework(framework: InsertFramework): Promise<ComplianceFramework>;
}

// In-memory storage implementation for development
export class MemStorage implements IStorage {
  private assessments: Map<number, Assessment> = new Map();
  private actionItems: Map<number, ActionItem> = new Map();
  private frameworks: Map<number, ComplianceFramework> = new Map();
  private nextAssessmentId = 1;
  private nextActionItemId = 1;
  private nextFrameworkId = 1;

  constructor() {
    this.initializeFrameworks();
  }

  private initializeFrameworks() {
    const defaultFrameworks = [
      {
        name: "nist-ai-rmf",
        description: "NIST AI Risk Management Framework - Comprehensive governance framework for AI risk management",
        version: "1.0",
        requirements: [],
      },
      {
        name: "eu-ai-act",
        description: "EU Artificial Intelligence Act - Regulation for high-risk AI systems",
        version: "2024",
        requirements: [],
      },
      {
        name: "gdpr",
        description: "General Data Protection Regulation - EU data protection and privacy regulation",
        version: "2016/679",
        requirements: [],
      },
      {
        name: "iso-42001",
        description: "ISO/IEC 42001 - AI Management System Standard",
        version: "2023",
        requirements: [],
      },
      {
        name: "nyc-local-law-144",
        description: "NYC Local Law 144 - Automated Employment Decision Tools",
        version: "2023",
        requirements: [],
      },
      {
        name: "colorado-sb-21-169",
        description: "Colorado Senate Bill 21-169 - AI Discrimination in Insurance",
        version: "2021",
        requirements: [],
      },
      {
        name: "soc2",
        description: "SOC 2 Type II - Trust Services Criteria for AI Systems",
        version: "2023",
        requirements: [],
      },
      {
        name: "singapore",
        description: "Singapore Model AI Governance Framework",
        version: "2.0",
        requirements: [],
      },
      {
        name: "export-control",
        description: "AI Export Control Compliance - BIS EAR, EU Dual-Use, OFAC",
        version: "2024",
        requirements: [],
      },
    ];

    defaultFrameworks.forEach((framework) => {
      const id = this.nextFrameworkId++;
      this.frameworks.set(id, {
        id,
        ...framework,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });
  }

  async getAssessments(): Promise<Assessment[]> {
    return Array.from(this.assessments.values());
  }

  async getAssessmentById(id: number): Promise<Assessment | undefined> {
    return this.assessments.get(id);
  }

  async getAssessmentsByFramework(frameworkType: string): Promise<Assessment[]> {
    return Array.from(this.assessments.values()).filter(
      (a) => a.frameworkType === frameworkType
    );
  }

  async createAssessment(assessment: InsertAssessment): Promise<Assessment> {
    const id = this.nextAssessmentId++;
    const newAssessment: Assessment = {
      id,
      ...assessment,
      overallScore: assessment.overallScore ?? 0,
      status: assessment.status ?? "in_progress",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.assessments.set(id, newAssessment);
    return newAssessment;
  }

  async updateAssessment(
    id: number,
    assessment: Partial<InsertAssessment>
  ): Promise<Assessment | undefined> {
    const existing = this.assessments.get(id);
    if (!existing) return undefined;

    const updated: Assessment = {
      ...existing,
      ...assessment,
      updatedAt: new Date(),
    };
    this.assessments.set(id, updated);
    return updated;
  }

  async getActionItems(): Promise<ActionItem[]> {
    return Array.from(this.actionItems.values());
  }

  async getActionItemsByAssessment(assessmentId: number): Promise<ActionItem[]> {
    return Array.from(this.actionItems.values()).filter(
      (item) => item.assessmentId === assessmentId
    );
  }

  async getActionItemsByFramework(frameworkType: string): Promise<ActionItem[]> {
    return Array.from(this.actionItems.values()).filter(
      (item) => item.frameworkType === frameworkType
    );
  }

  async createActionItem(actionItem: InsertActionItem): Promise<ActionItem> {
    const id = this.nextActionItemId++;
    const newActionItem: ActionItem = {
      id,
      ...actionItem,
      status: actionItem.status ?? "open",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.actionItems.set(id, newActionItem);
    return newActionItem;
  }

  async updateActionItem(
    id: number,
    actionItem: Partial<InsertActionItem>
  ): Promise<ActionItem | undefined> {
    const existing = this.actionItems.get(id);
    if (!existing) return undefined;

    const updated: ActionItem = {
      ...existing,
      ...actionItem,
      updatedAt: new Date(),
    };
    this.actionItems.set(id, updated);
    return updated;
  }

  async getFrameworks(): Promise<ComplianceFramework[]> {
    return Array.from(this.frameworks.values());
  }

  async getFrameworkByName(name: string): Promise<ComplianceFramework | undefined> {
    return Array.from(this.frameworks.values()).find((f) => f.name === name);
  }

  async createFramework(framework: InsertFramework): Promise<ComplianceFramework> {
    const id = this.nextFrameworkId++;
    const newFramework: ComplianceFramework = {
      id,
      ...framework,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.frameworks.set(id, newFramework);
    return newFramework;
  }
}

// Export singleton instance
export const storage = new MemStorage();
