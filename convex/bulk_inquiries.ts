import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const submitInquiry = mutation({
  args: {
    organizationName: v.string(),
    fleetSize: v.string(),
    contactPerson: v.string(),
    email: v.string(),
  },
  handler: async (ctx, args) => {
    const inquiryId = await ctx.db.insert("bulk_inquiries", {
      ...args,
      status: "new",
    });
    return inquiryId;
  },
});
