import {
  pgTable,
  uuid,
  text,
  numeric,
  timestamp,
  boolean,
  serial,
  real,
  integer,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const user = pgTable("User", {
  id: uuid("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  isAdmin: boolean("isAdmin").default(false),
  createdAt: timestamp("createdAt").defaultNow(),
});
export const userRelations = relations(user, ({ many }) => ({
  bookings: many(booking),
}));

export const tariff = pgTable("Tariff", {
  id: serial("id").primaryKey(),
  name: text("name"),
  image: text("image"),
  model: text("model"),
  kmLimit: real("kmLimit"),
  bookingPrice: real("bookingPrice"),
  excessKmCharges: real("excessKmCharges"),
});

export const booking = pgTable("Booking", {
  id: serial("id").primaryKey(),
  userId: uuid("userid")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  bikeId: integer("bikeid")
    .notNull()
    .references(() => tariff.id, { onDelete: "cascade" }),
  bookedTimeSlotId: integer("bookedTimeSlotId")
    .notNull()
    .references(() => bookedTimeSlot.id, { onDelete: "cascade" }),
  totalHours: numeric("totalHours", { precision: 10, scale: 2 }),
  gst: numeric("gst", { precision: 10, scale: 2 }),
  sgst: numeric("sgst", { precision: 10, scale: 2 }),
  totalAmount: numeric("totalAmount", { precision: 10, scale: 2 }),
  transactionId: text("transactionid"),
  createdAt: timestamp("createdAt").defaultNow(),
});

export const bookingRelations = relations(booking, ({ one }) => ({
  user: one(user, { fields: [booking.userId], references: [user.id] }),
  bike: one(tariff, { fields: [booking.bikeId], references: [tariff.id] }),
  bookedTimeSlot: one(bookedTimeSlot, {
    fields: [booking.bookedTimeSlotId],
    references: [bookedTimeSlot.id],
  }),
}));

export const bookedTimeSlot = pgTable("BookedTimeSlot", {
  id: serial("id").primaryKey(),
  from: text("from").notNull(),
  to: text("to").notNull(),
});

export const bookedTimeSlotRelations = relations(
  bookedTimeSlot,
  ({ many }) => ({
    bookings: many(booking),
  }),
);

export const comments = pgTable("comments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  comment: text("comment").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type UserRow = typeof user.$inferSelect;
export type TariffRow = typeof tariff.$inferSelect;
export type BookedTimeSlotRow = typeof bookedTimeSlot.$inferSelect;
export type BookingRow = typeof booking.$inferSelect;
export type CommentRow = typeof comments.$inferSelect;
