import { z } from "zod";

export const tariffCreateInput = z.object({
  name: z.string().optional(),
  image: z.string().optional(),
  model: z.string().optional(),
  km_limit: z.number().optional(),
  booking_price: z.number().optional(),
  excess_km_charges: z.number().optional(),
});

export type TariffCreateInput = z.infer<typeof tariffCreateInput>;
