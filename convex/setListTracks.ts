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

// Get all of the set list tracks by set list ID
export const getSetListTracksBySetListId = query({
  args: { setListId: v.id("setlists") },
  handler: async (ctx, args) => {
    const setListTracks = await ctx.db
      .query("setlistTracks")
      .withIndex("by_setlist", (q) => q.eq("setlistId", args.setListId))
      .order("desc")
      .collect();

    // Join each set list track with its corresponding track details
    const results = await Promise.all(
      setListTracks.map(async (setListTrack) => {
        const track = await ctx.db.get("tracks", setListTrack.trackId);

        // Return the new shape with nested track details as part of the track property
        return track ? { ...setListTrack, track } : null;
      }),
    );

    return results.filter((result) => result !== null);
  },
});

// Get set IDs containing a specific track
export const getSetIdsContainingTrack = query({
  args: { trackId: v.id("tracks") },
  handler: async (ctx, args) => {
    const entries = await ctx.db
      .query("setlistTracks")
      .withIndex("by_track", (query) => query.eq("trackId", args.trackId))
      .collect();

    return entries.map((entry) => entry.setlistId);
  },
});

// Add a song to a set:
export const addSongToSet = mutation({
  args: {
    setListId: v.id("setlists"),
    trackId: v.id("tracks"),
  },
  handler: async (ctx, args) => {
    // Get the current set
    const currentSet = await ctx.db.get("setlists", args.setListId);
    if (!currentSet) {
      throw new Error("Set list not found");
    }

    // Get the selected track
    const selectedTrack = await ctx.db.get("tracks", args.trackId);
    if (!selectedTrack) {
      throw new Error("Track not found");
    }

    // Get existing tracks in the set to determine the next position
    const existingTracks = await ctx.db
      .query("setlistTracks")
      .withIndex("by_setlist", (q) => q.eq("setlistId", args.setListId))
      .collect();
    const position =
      existingTracks.reduce((max, track) => Math.max(max, track.position), -1) +
      1;

    // Insert the new set list track with the determined position
    return await ctx.db.insert("setlistTracks", {
      userId: currentSet.userId,
      setlistId: args.setListId,
      trackId: args.trackId,
      position,
    });
  },
});

// Update the cue point (cueIn or cueOut) for a set list track
export const updateCuePoint = mutation({
  args: {
    setListTrackId: v.id("setlistTracks"),
    cuePoint: v.union(v.literal("cueIn"), v.literal("cueOut")),
    value: v.object({
      name: v.string(),
      color: v.string(),
    }),
  },
  handler: async (ctx, args) => {
    const setListTrack = await ctx.db.get("setlistTracks", args.setListTrackId);
    if (!setListTrack) {
      throw new Error("Set list track not found");
    }

    await ctx.db.patch("setlistTracks", args.setListTrackId, {
      [args.cuePoint]: args.value,
    });
  },
});

// Remove a song from a set:
export const removeSongFromSet = mutation({
  args: {
    setListId: v.id("setlists"),
    trackId: v.id("tracks"),
  },
  handler: async (ctx, args) => {
    const getSetListTrack = await ctx.db
      .query("setlistTracks")
      .withIndex("by_track", (q) => q.eq("trackId", args.trackId))
      .filter((q) => q.eq(q.field("setlistId"), args.setListId))
      .first();

    if (!getSetListTrack) {
      throw new Error("Set list track not found");
    }

    return await ctx.db.delete("setlistTracks", getSetListTrack._id);
  },
});

// Update the note for a set list track
export const editNote = mutation({
  args: {
    setListTrackId: v.id("setlistTracks"),
    note: v.string(),
  },
  handler: async (ctx, args) => {
    const getSetListTrack = await ctx.db.get(
      "setlistTracks",
      args.setListTrackId,
    );

    if (!getSetListTrack) {
      throw new Error("Set list track not found");
    }

    await ctx.db.patch("setlistTracks", args.setListTrackId, {
      note: args.note,
    });
  },
});
