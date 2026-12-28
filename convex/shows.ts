import { query } from "./_generated/server";

// Get all shows
export const getShows = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("shows").collect();
  },
});
