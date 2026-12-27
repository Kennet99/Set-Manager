import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const cuePointValidator = v.union(
  v.object({ name: v.literal("A"), color: v.literal("FF376F") }),
  v.object({ name: v.literal("B"), color: v.literal("45ACDB") }),
  v.object({ name: v.literal("C"), color: v.literal("7DC13D") }),
  v.object({ name: v.literal("D"), color: v.literal("AA72FF") }),
  v.object({ name: v.literal("E"), color: v.literal("30D26E") }),
  v.object({ name: v.literal("F"), color: v.literal("E0641B") }),
  v.object({ name: v.literal("G"), color: v.literal("305AFF") }),
  v.object({ name: v.literal("H"), color: v.literal("C3AF04") }),
  v.object({ name: v.literal("MEM 1"), color: v.literal("CD1C18") }),
  v.object({ name: v.literal("MEM 2"), color: v.literal("CD1C18") }),
  v.object({ name: v.literal("MEM 3"), color: v.literal("CD1C18") }),
  v.object({ name: v.literal("OUTRO"), color: v.literal("660033") }),
  v.object({ name: v.string(), color: v.string() }),
);

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
  }),
  shows: defineTable({
    userId: v.id("users"),
    name: v.string(),
    venue: v.optional(v.string()),
    showDate: v.optional(v.string()), // YYYY-MM-DD
  }).index("by_user", ["userId"]),
  setlists: defineTable({
    userId: v.id("users"),
    showId: v.id("shows"),
    name: v.string(),
  }).index("by_show", ["showId"]),
  tracks: defineTable({
    userId: v.id("users"),
    title: v.string(),
    artist: v.string(),
    bpm: v.number(),
    musicalKey: v.string(),
    durationMs: v.number(),
  })
    .index("by_identity", ["userId", "title", "artist", "durationMs"])
    .searchIndex("by_title", {
      searchField: "title",
      filterFields: ["userId", "durationMs"],
      staged: false,
    }),
  setlistTracks: defineTable({
    userId: v.id("users"),
    setlistId: v.id("setlists"),
    trackId: v.id("tracks"),
    position: v.number(),
    cueIn: v.optional(cuePointValidator),
    cueOut: v.optional(cuePointValidator),
    note: v.optional(v.string()),
  })
    .index("by_setlist", ["setlistId", "position"])
    .index("by_track", ["trackId"]),
});
