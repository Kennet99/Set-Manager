import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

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
  }).index("by_identity", ["userId", "title", "artist", "durationMs"]),
  setlistTracks: defineTable({
    userId: v.id("users"),
    setlistId: v.id("setlists"),
    trackId: v.id("tracks"),
    position: v.number(),
    cueInMs: v.optional(v.number()),
    cueOutMs: v.optional(v.number()),
    note: v.optional(v.string()),
  })
    .index("by_setlist", ["setlistId", "position"])
    .index("by_track", ["trackId"]),
});
