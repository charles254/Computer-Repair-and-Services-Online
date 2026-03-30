import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  locations: defineTable({
    county: v.string(),
    town: v.string(),
    slug: v.string(), // e.g., "nairobi-cbd"
  }).index("by_slug", ["slug"]),
  
  services: defineTable({
    name: v.string(),
    description: v.string(),
    slug: v.string(),
    image: v.optional(v.string()), // Or icon name
  }).index("by_slug", ["slug"]),

  repair_requests: defineTable({
    customerName: v.string(),
    email: v.string(),
    phone: v.string(),
    deviceType: v.string(),
    issueDescription: v.string(),
    county: v.string(),
    town: v.string(),
    status: v.string(), // "pending", "received", "in-progress", "completed", "cancelled"
    repairId: v.string(), // Public tracking ID
  }).index("by_repairId", ["repairId"]),

  bulk_inquiries: defineTable({
    organizationName: v.string(),
    fleetSize: v.string(),
    contactPerson: v.string(),
    email: v.string(),
    status: v.string(), // "new", "contacted", "closed"
  }),
});
