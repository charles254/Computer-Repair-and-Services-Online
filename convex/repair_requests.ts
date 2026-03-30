import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Create a new repair request
export const create = mutation({
  args: {
    customerName: v.string(),
    email: v.string(),
    phone: v.string(),
    deviceType: v.string(),
    issueDescription: v.string(),
    county: v.string(),
    town: v.string(),
  },
  handler: async (ctx, args) => {
    const repairId = "RF-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    const requestId = await ctx.db.insert("repair_requests", {
      ...args,
      status: "pending",
      repairId,
    });
    return repairId;
  },
});

// Get repair status by ID (Public Access - restricted fields)
export const getStatus = query({
  args: { repairId: v.string() },
  handler: async (ctx, args) => {
    const repair = await ctx.db
      .query("repair_requests")
      .withIndex("by_repairId", (q) => q.eq("repairId", args.repairId))
      .unique();

    if (!repair) return null;

    // Only return non-sensitive fields to the public status tracker
    return {
      customerName: repair.customerName,
      town: repair.town,
      county: repair.county,
      deviceType: repair.deviceType,
      issueDescription: repair.issueDescription,
      status: repair.status,
      repairId: repair.repairId,
      _creationTime: repair._creationTime,
    };
  },
});

// List all repair requests (Authorized Staff Only)
// NOTE: In production, use ctx.auth to verify identity.
export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("repair_requests").order("desc").collect();
  },
});

// Update repair status
export const updateStatus = mutation({
  args: { 
    id: v.id("repair_requests"), 
    status: v.string() 
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
  },
});
