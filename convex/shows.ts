import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get all shows
export const getShows = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("shows").collect();
  },
});

// Add a show
export const addShow = mutation({
  args: {
    userId: v.id("users"),
    name: v.string(),
    showDate: v.string(),
    venue: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("shows", args);
  },
});

// Delete a show
export const deleteShow = mutation({
  args: {
    showId: v.id("shows"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.showId);
  },
});
