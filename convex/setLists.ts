import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get all sets
export const getSetLists = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("setlists").collect();
  },
});

// Get set list by ID:
export const getSetListById = query({
  args: { setListId: v.id("setlists") },
  handler: async (ctx, args) => {
    return await ctx.db.get("setlists", args.setListId);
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

// Delete a set
export const deleteSetList = mutation({
  args: {
    setListId: v.id("setlists"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.delete("setlists", args.setListId);
  },
});
