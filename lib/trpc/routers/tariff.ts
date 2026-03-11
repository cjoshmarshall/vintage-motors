import { router, publicProcedure } from "../init";
import { tariff } from "@/lib/db/schema";
import { tariffCreateInput } from "@/lib/schema";

export const tariffRouter = router({
  list: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.select().from(tariff);
  }),

  create: publicProcedure
    .input(tariffCreateInput)
    .mutation(async ({ ctx, input }) => {
      const [created] = await ctx.db
        .insert(tariff)
        .values({
          name: input.name ?? null,
          image: input.image ?? null,
          model: input.model ?? null,
          kmLimit: input.km_limit ?? null,
          bookingPrice: input.booking_price ?? null,
          excessKmCharges: input.excess_km_charges ?? null,
        })
        .returning();
      return { message: "Submitted Successfully", data: created };
    }),
});
