import { router, publicProcedure } from "../init";
import { user } from "@/lib/db/schema";
import { createUserSchema } from "@/lib/schema";

export const userRouter = router({
  createUser: publicProcedure
    .input(createUserSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(user).values({
        id: input.id,
        name: input.name,
        email: input.email,
        phone: input.phone,
      });
      return "User Created Successfully";
    }),
});
