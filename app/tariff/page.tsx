"use client";

import { useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc/client";

export default function TariffPage() {
  const { data: tariff = [], isLoading } = trpc.tariff.list.useQuery();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="mx-8 mt-8 flex flex-col">
        <h1 className="text-center">Bike rental tariff</h1>
        {isLoading ? (
          <p className="text-center my-8">Loading...</p>
        ) : (
          <div className="my-12.5 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-y-12 gap-x-6 justify-evenly">
            {tariff.map((bike) => (
              <div key={bike.id}>
                <div className="border border-zinc-300">
                  <h3 className="text-center m-5">
                    {bike.name} {bike.model}
                  </h3>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="block mx-auto p-4 w-75"
                    src={bike.image ?? ""}
                    alt=""
                  />
                </div>
                <div className="border border-zinc-300 pb-2.5">
                  <div>
                    <h5 className="m-2.5">Mon-Thu</h5>
                    <div className="flex">
                      <div className="pl-4 w-4/5 text-base">
                        Booking Time (0-24 hrs)
                      </div>
                      <span className="text-base">
                        ₹<b>{bike.bookingPrice ?? 30}</b>/hr
                      </span>
                    </div>
                    <div className="flex">
                      <div className="pl-4 w-4/5 text-base">
                        Booking Time (&gt;24 hrs)
                      </div>
                      <span className="text-base">
                        ₹<b>{bike.bookingPrice ?? 30}</b>/hr
                      </span>
                    </div>
                  </div>
                  <div>
                    <h5 className="m-2.5">Fri-Sun</h5>
                    <div className="flex">
                      <div className="pl-4 w-4/5 text-base">
                        Booking Time (&gt;24 hrs)
                      </div>
                      <span className="text-base">
                        ₹<b>{bike.bookingPrice ?? 30}</b>/hr
                      </span>
                    </div>
                  </div>
                  <div>
                    <h5 className="m-2.5">Extras</h5>
                    <div className="flex">
                      <div className="pl-4 w-4/5 text-base">Km limit</div>
                      <span className="text-base">
                        <b>{bike.kmLimit}</b>/hr
                      </span>
                    </div>
                    <div className="flex">
                      <div className="pl-4 w-4/5 text-base">
                        Excess km charges
                      </div>
                      <span className="text-base">
                        ₹<b>{bike.excessKmCharges}</b>/hr
                      </span>
                    </div>
                  </div>
                </div>
                <Link href={`/summary/${bike.id}`} className="no-underline">
                  <div className="flex text-center">
                    <button
                      type="button"
                      className="p-2 border-0 rounded-b bg-[rgb(218,199,34)] text-black cursor-pointer text-[15px] w-full"
                    >
                      BOOK NOW
                    </button>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
