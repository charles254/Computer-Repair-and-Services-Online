import { mutation } from "./_generated/server";
import { v } from "convex/values";
import locations from "./locations.json";

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    let count = 0;
    for (const loc of locations) {
      const existing = await ctx.db
        .query("locations")
        .withIndex("by_slug", (q) => q.eq("slug", loc.slug))
        .unique();
      
      if (!existing) {
        await ctx.db.insert("locations", {
          county: loc.county,
          town: loc.town,
          slug: loc.slug
        });
        count++;
      }
    }
    return `Seed complete! Added ${count} new locations.`;
  },
});
