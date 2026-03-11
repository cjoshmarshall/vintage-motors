import { z } from "zod";

export const bookedTimeSlotSchema = z.object({
  from: z.string(),
  to: z.string(),
});

export const razorpayPaymentSchema = z.object({
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
});

export const createRazorpayOrderSchema = z.object({
  amount: z.number(), // in paise (totalAmount * 100)
  currency: z.string().default("INR"),
  receipt: z.string().optional(),
});

export const createBookingSchema = z.object({
  razorpayPayment: razorpayPaymentSchema,
  user: z.string().uuid(),
  bike: z.number(),
  totalHours: z.number(),
  cgst: z.number(),
  sgst: z.number(),
  totalAmount: z.number(),
  bookedTimeSlot: bookedTimeSlotSchema,
});

export type CreateBookingSchema = z.infer<typeof createBookingSchema>;
export type BookedTimeSlotInput = z.infer<typeof bookedTimeSlotSchema>;
export type RazorpayPaymentInput = z.infer<typeof razorpayPaymentSchema>;
