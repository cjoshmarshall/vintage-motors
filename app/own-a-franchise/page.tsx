"use client";

import { useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function OwnAFranchise() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div>
        <div className="h-125 bg-cover bg-center bg-no-repeat bg-[url('/images/ownAFranchise_image.jpg')]">
          <div className="w-[49%] text-white text-3xl py-27.5 px-12.5">
            <div className="w-125">
              <h1 className="m-0 text-white font-bold">
                Partner with Vintage Motors Rentals
              </h1>
            </div>
          </div>
        </div>
        <div className="mx-auto text-center text-lg pt-15 w-[70%]">
          <h1 className="m-0 text-black font-bold">What is in store for you</h1>
          <div>
            <div className="mt-37.5">
              <h3 className="py-3.75">A Brand trusted by many</h3>
              <div className="text-zinc-600 leading-7.5">
                Our consistency in quality can be seen by good reviews
                we&apos;ve received across all social channels.
              </div>
            </div>
            <div className="my-50 mx-auto">
              <h3 className="py-3.75">Leverage our strength for your gains</h3>
              <div className="text-zinc-600 leading-7.5">
                Our team is constantly looking to add more locations and expand
                in different geographical areas that have a promising future in
                the bike-rental domain.
              </div>
            </div>
            <div className="mt-50">
              <h3 className="py-3.75">
                Technology-driven approach to optimize efficiency
              </h3>
              <div className="text-zinc-600 leading-7.5">
                Our team has built highly sophisticated operational tools that
                help in easing out our end to end operations. Our analytical
                tools determine the demand and supply through which we regulate
                our inventory time and again.
              </div>
              <div className="my-25 mx-auto mb-12.5">
                <Link href="/contact-us">
                  <button
                    type="button"
                    className="p-3.75 border-transparent rounded text-black bg-[rgb(218,199,34)] cursor-pointer text-2xl w-100 max-w-full"
                  >
                    Apply for Franchise
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
