// convex/schema.ts
import cluster from "cluster";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  pillarPages: defineTable({
    slug: v.string(),
    serviceName: v.string(),
    title: v.string(),
    metaDescription: v.string(),
    content: v.string(),
    keywords: v.array(v.string()),
    updatedAt: v.number(),

  }).index("by_serviceName", ["serviceName"])
    .index("by_slug", ["slug"]),

  clusterPages: defineTable({
    slug: v.string(),
    pillarPageId: v.id("pillarPages"),
    serviceName: v.string(),
    pillarSlug: v.string(),
    title: v.string(),
    metaDescription: v.string(),
    content: v.string(),
    keywords: v.array(v.string()),
    relatedClusterIds: v.array(v.id("clusterPages")),
  })
    .index("by_slug", ["slug"])
    .index("by_serviceName", ["serviceName"])
    .index("by_pillar_and_slug", ["pillarSlug", "slug"])
    .index("by_pillar", ["pillarPageId"]),

  bookings: defineTable({
    serviceSlug: v.string(),
    serviceTitle: v.string(),
    serviceMetaDescription: v.string(),
    serviceKeywords: v.array(v.string()),
    customerName: v.string(),
    customerEmail: v.string(),
    customerPhone: v.string(),
    scheduledDate: v.string(),
    status: v.string(),
    createdAt: v.number(),
  }).index("by_status", ["status"])
    .index("by_service_and_status", ["serviceSlug", "status"])
    .index("by_date", ["scheduledDate"]),

  reviews: defineTable({
    serviceSlug: v.optional(v.string()),
    customerName: v.string(),
    rating: v.number(),
    comment: v.string(),
    isVerified: v.boolean(),
    isPublished: v.boolean(),
    createdAt: v.number(),
  }).index("by_service", ["serviceSlug"]),
});