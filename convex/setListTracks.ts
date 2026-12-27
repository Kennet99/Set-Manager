import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get all set list tracks (songs)
export const getSetListTracks = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("setlistTracks").collect();
  },
});

// Get set list tracks (songs) by set ID
// export const getSetListTracksBySetListId = query({
//   args: { setListId: v.id("setlists") },
//   handler: async (ctx, args) => {
//     return await ctx.db
//       .query("setlistTracks")
//       .withIndex("by_setlist", (query) => query.eq("setlistId", args.setListId))
//       .collect();
//   },
// });

// Get the set list tracks by set list ID
export const getSetListTracksBySetListId = query({
  args: { setListId: v.id("setlists") },
  handler: async (ctx, args) => {
    const setListTracks = await ctx.db
      .query("setlistTracks")
      .withIndex("by_setlist", (q) => q.eq("setlistId", args.setListId))
      .collect();

    //   Join each set list track with its corresponding track details
    const results = await Promise.all(
      setListTracks.map(async (setListTrack) => {
        const track = await ctx.db.get("tracks", setListTrack.trackId);

        // Return the new shape with nested track details
        return track ? { ...setListTrack, track } : null;
      }),
    );

    return results.filter((result) => result !== null);
  },
});

// Add a song to a set:
export const addSongToSet = mutation({
  args: {
    setListId: v.id("setlists"),
    trackId: v.id("tracks"),
  },
  handler: async (ctx, args) => {
    // First get the current set and the selected track
    const currentSet = await ctx.db.get("setlists", args.setListId);
    if (!currentSet) {
      throw new Error("Set list not found");
    }

    const selectedTrack = await ctx.db.get("tracks", args.trackId);
    if (!selectedTrack) {
      throw new Error("Track not found");
    }

    const existingTracks = await ctx.db
      .query("setlistTracks")
      .withIndex("by_setlist", (q) => q.eq("setlistId", args.setListId))
      .collect();
    const position =
      existingTracks.reduce((max, track) => Math.max(max, track.position), -1) +
      1;

    return await ctx.db.insert("setlistTracks", {
      userId: currentSet.userId,
      setlistId: args.setListId,
      trackId: args.trackId,
      position,
    });
  },
});
