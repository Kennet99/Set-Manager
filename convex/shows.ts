import { query } from "./_generated/server";

export const getShows = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("shows").collect();
  },
});
