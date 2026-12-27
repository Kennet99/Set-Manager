import { query } from "./_generated/server";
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
