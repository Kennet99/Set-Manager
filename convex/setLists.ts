import { query } from "./_generated/server";

export const getSetLists = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("setlists").collect();
  },
});
