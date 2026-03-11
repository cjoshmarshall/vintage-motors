import { router, publicProcedure } from "../init";
import { comments as commentsTable } from "@/lib/db/schema";
import { commentCreateInput } from "@/lib/schema";

export const commentsRouter = router({
  createComment: publicProcedure
    .input(commentCreateInput)
    .mutation(async ({ ctx, input }) => {
      const [created] = await ctx.db
        .insert(commentsTable)
        .values(input)
        .returning();
      return { message: "Submitted Successfully", data: created };
    }),

  getAll: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.select().from(commentsTable);
  }),
});
