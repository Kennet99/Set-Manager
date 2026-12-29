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

// Create a new set
export const createSetList = mutation({
  args: {
    userId: v.id("users"),
    showId: v.id("shows"),
    name: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("setlists", {
      userId: args.userId,
      showId: args.showId,
      name: args.name,
    });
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

// Update a set name (NEEDS WIRING UP IN THE UI)
export const updateSetName = mutation({
  args: {
    setListId: v.id("setlists"),
    name: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.patch("setlists", args.setListId, {
      name: args.name,
    });
  },
});

// Add a song to a set
// export const addSongToSet = mutation({
//   args: {
//     setListId: v.id("setlists"),
//     trackId: v.id("tracks"),
//   },
//   handler: async (ctx, args) => {
//     return await ctx.db.insert("setlistTracks", {
//       setlistId: args.setListId,
//       trackId: args.trackId,
//     });
//   },
// });
