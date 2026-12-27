import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getTracks = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("tracks").collect();
  },
});

// export const getTracksBySetID = query({
//   args: { setId: v.id("setlists") },
//   handler: async (ctx, args) => {
//     return await ctx.db
//       .query("setlists")
//       .withIndex("by_identity", (query) => query.eq("userId", args.setId))
//       .collect();
//   },
// });

export const addTrack = mutation({
  args: {
    userId: v.id("users"),
    title: v.string(),
    artist: v.string(),
    bpm: v.number(),
    musicalKey: v.string(),
    durationMs: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("tracks", args);
  },
});

export const deleteTrack = mutation({
  args: {
    trackId: v.id("tracks"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.delete("tracks", args.trackId);
  },
});

// Search songs by title
// export const searchTracksByTitle = query({
//   args: { title: v.string() },
//   handler: async (ctx, args) => {
//     return await ctx.db
//       .query("tracks")
//       .withSearchIndex("by_title", args.title)
//       .collect();
//   },
// });

export const searchTracksByTitle = query({
  args: { title: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("tracks")
      .withSearchIndex("by_title", (query) => query.search("title", args.title))
      .take(10);
  },
});
