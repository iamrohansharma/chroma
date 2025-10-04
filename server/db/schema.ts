import { pgTable, serial, text, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").unique().notNull(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users);
export const selectUserSchema = createSelectSchema(users);
export type User = z.infer<typeof selectUserSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

// Assessment status enum
export const assessmentStatusEnum = z.enum(["in_progress", "completed"]);
export type AssessmentStatus = z.infer<typeof assessmentStatusEnum>;

// Framework type enum
export const frameworkTypeEnum = z.enum([
  "nist-ai-rmf",
  "eu-ai-act",
  "gdpr",
  "iso-42001",
  "nyc-local-law-144",
  "colorado-sb-21-169",
  "soc2",
  "singapore",
  "export-control",
]);
export type FrameworkType = z.infer<typeof frameworkTypeEnum>;

// Assessments table
export const assessments = pgTable("assessments", {
  id: serial("id").primaryKey(),
  organizationName: text("organization_name").notNull(),
  frameworkType: text("framework_type").notNull(),
  overallScore: integer("overall_score").default(0),
  assessmentData: jsonb("assessment_data").default({}).notNull(),
  status: text("status").default("in_progress").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  userId: integer("user_id"),
});

export const insertAssessmentSchema = createInsertSchema(assessments);
export const selectAssessmentSchema = createSelectSchema(assessments);
export type Assessment = z.infer<typeof selectAssessmentSchema>;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;

// Compliance Frameworks table
export const complianceFrameworks = pgTable("compliance_frameworks", {
  id: serial("id").primaryKey(),
  name: text("name").unique().notNull(),
  description: text("description").notNull(),
  version: text("version").notNull(),
  requirements: jsonb("requirements").default([]).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertFrameworkSchema = createInsertSchema(complianceFrameworks);
export const selectFrameworkSchema = createSelectSchema(complianceFrameworks);
export type ComplianceFramework = z.infer<typeof selectFrameworkSchema>;
export type InsertFramework = z.infer<typeof insertFrameworkSchema>;

// Priority enum
export const priorityEnum = z.enum(["critical", "high", "medium", "low"]);
export type Priority = z.infer<typeof priorityEnum>;

// Action item status enum
export const actionItemStatusEnum = z.enum(["open", "in_progress", "completed"]);
export type ActionItemStatus = z.infer<typeof actionItemStatusEnum>;

// Action Items table
export const actionItems = pgTable("action_items", {
  id: serial("id").primaryKey(),
  assessmentId: integer("assessment_id"),
  title: text("title").notNull(),
  description: text("description").notNull(),
  priority: text("priority").notNull(),
  status: text("status").default("open").notNull(),
  dueDate: timestamp("due_date"),
  frameworkType: text("framework_type").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertActionItemSchema = createInsertSchema(actionItems);
export const selectActionItemSchema = createSelectSchema(actionItems);
export type ActionItem = z.infer<typeof selectActionItemSchema>;
export type InsertActionItem = z.infer<typeof insertActionItemSchema>;
