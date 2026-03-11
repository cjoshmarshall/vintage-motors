import crypto from "crypto";
import { desc } from "drizzle-orm";
import { router, publicProcedure } from "../init";
import {
  booking as bookingTable,
  bookedTimeSlot as bookedTimeSlotTable,
  user as userTable,
} from "@/lib/db/schema";
import {
  createBookingSchema,
  createRazorpayOrderSchema,
} from "@/lib/schema";

import Razorpay from "razorpay";

const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;
const razorpay =
  razorpayKeyId && razorpayKeySecret
    ? new Razorpay({ key_id: razorpayKeyId, key_secret: razorpayKeySecret })
    : null;

function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string,
  secret: string
): boolean {
  const body = orderId + "|" + paymentId;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");
  return expected === signature;
}

export const ordersRouter = router({
  getAllBookings: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.query.booking.findMany({
      orderBy: [desc(bookingTable.createdAt)],
      with: { bookedTimeSlot: true, bike: true },
    });
  }),

  createRazorpayOrder: publicProcedure
    .input(createRazorpayOrderSchema)
    .mutation(async ({ input }) => {
      if (!razorpay) throw new Error("Razorpay not configured");
      const order = await razorpay.orders.create({
        amount: input.amount,
        currency: input.currency,
        receipt: input.receipt ?? `rcpt_${Date.now()}`,
      });
      return {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: razorpayKeyId,
      };
    }),

  createBooking: publicProcedure
    .input(createBookingSchema)
    .mutation(async ({ ctx, input }) => {
      if (!razorpayKeySecret) throw new Error("Razorpay not configured");
      const valid = verifyRazorpaySignature(
        input.razorpayPayment.razorpay_order_id,
        input.razorpayPayment.razorpay_payment_id,
        input.razorpayPayment.razorpay_signature,
        razorpayKeySecret
      );
      if (!valid) throw new Error("Invalid payment signature");

      const [slot] = await ctx.db
        .insert(bookedTimeSlotTable)
        .values({
          from: input.bookedTimeSlot.from,
          to: input.bookedTimeSlot.to,
        })
        .returning({ id: bookedTimeSlotTable.id });
      if (!slot) throw new Error("Failed to create time slot");

      const [booking] = await ctx.db
        .insert(bookingTable)
        .values({
          userId: input.user,
          bikeId: input.bike,
          bookedTimeSlotId: slot.id,
          totalHours: String(input.totalHours),
          gst: String(input.cgst),
          sgst: String(input.sgst),
          totalAmount: String(input.totalAmount),
          transactionId: input.razorpayPayment.razorpay_payment_id,
        })
        .returning();
      return { message: "Your booking is successful", data: booking };
    }),
});
