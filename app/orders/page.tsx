"use client";

import { useEffect } from "react";
import Link from "next/link";
import moment from "moment";
import { trpc } from "@/lib/trpc/client";

export default function OrdersPage() {
  const { data: bookings = [], isLoading } =
    trpc.orders.getAllBookings.useQuery();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <h1 className="text-center my-5 mx-auto mb-7.5">My Bookings</h1>
      {isLoading ? (
        <p className="text-center">Loading...</p>
      ) : bookings.length > 0 ? (
        <div className="flex flex-col">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="border-[3px] border-zinc-300 my-5 mx-40 grid grid-cols-3 max-md:grid-cols-1"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="m-8" src={booking.bike?.image ?? ""} alt="" />
              <div className="my-8">
                <h3 className="mb-4">
                  {booking.bike?.name} {booking.bike?.model}
                </h3>
                <p className="flex text-[15px] [&>span:first-child]:w-37.5 [&>span]:w-5 [&>span]:font-medium">
                  <span>Total Hours</span>
                  <span>:</span>
                  <b>{booking.totalHours}</b>
                </p>
                <p className="flex text-[15px] [&>span:first-child]:w-37.5 [&>span]:w-5 [&>span]:font-medium">
                  <span>Booking Price</span>
                  <span>:</span>₹<b>{booking.bike?.bookingPrice}</b>/hr
                </p>
                <p className="flex text-[15px] [&>span:first-child]:w-37.5 [&>span]:w-5 [&>span]:font-medium">
                  <span>Total Amount</span>
                  <span>:</span>₹<b>{booking.totalAmount}</b>
                </p>
              </div>
              <div className="my-8">
                <p className="flex text-[15px] [&>span:first-child]:w-22.5 [&>span]:w-4 [&>span]:font-medium">
                  <span>From</span>
                  <span>:</span>
                  <b>{booking.bookedTimeSlot?.from}</b>
                </p>
                <p className="flex text-[15px] [&>span:first-child]:w-22.5 [&>span]:w-4 [&>span]:font-medium">
                  <span>To</span>
                  <span>:</span>
                  <b>{booking.bookedTimeSlot?.to}</b>
                </p>
                <p className="flex text-[15px] [&>span:first-child]:w-22.5 [&>span]:w-4 [&>span]:font-medium">
                  <span>Created at</span>
                  <span>:</span>
                  <b>
                    {booking.createdAt &&
                      moment(booking.createdAt).format("MMM DD yyyy")}
                  </b>
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <h2 className="text-center my-5 mx-auto mb-7.5">No Orders Yet</h2>
          <div className="text-center">
            <Link href="/tariff">
              <button
                type="button"
                className="text-center p-3 border-0 rounded text-black bg-[rgb(218,199,34)] cursor-pointer text-xl"
              >
                Book Now
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
