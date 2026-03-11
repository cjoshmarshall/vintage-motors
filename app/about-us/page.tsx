"use client";
import Rea, { useEffect } from "react";
import Footer from "@/components/Footer";

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div>
        <div className="h-160 bg-cover bg-center bg-no-repeat bg-[url('/images/aboutUs_image.jpg')]">
          <div className="flex flex-col justify-end mx-auto h-135.25 w-[49%] text-center text-white py-12.5 text-[19px]">
            <h1 className="mb-5 text-white">About Us</h1>
            <div>
              <div>
                At Vintage Motors, we believe everyone should have access to
                mobility.
              </div>
              <div>
                A simple solution to the most complex challenges of the world.
              </div>
            </div>
          </div>
        </div>
        <div className="my-12.5 mx-auto w-[70%] text-center text-lg text-zinc-600">
          <div className="[&>div]:leading-7.5">
            <div>
              Transportation and mobility solutions is one of the least
              understood and most unorganized markets. We see this as an
              unexplored opportunity to build a system that can be trusted by
              everyone beyond barriers.
            </div>
            <div>
              We have no limitations when it comes to two wheelers and enjoy
              serving everything from a scooter to a superbike available on both
              website and mobile application.
            </div>
            <div>
              We are obsessed with the concept of{" "}
              <span className="font-bold">
                &apos;Why buy when you can rent&apos;
              </span>
              .
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
