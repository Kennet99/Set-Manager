import { query } from "./_generated/server";
import { v } from "convex/values";

// Get all set
export const getSetLists = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("setlists").collect();
  },
});

// Get set lists by show ID
export const getSetListsByShowId = query({
  args: { showId: v.id("shows") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("setlists")
      .withIndex("by_show", (query) => query.eq("showId", args.showId))
      .collect();
  },
});
