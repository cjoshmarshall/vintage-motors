"use client";

import { useEffect } from "react";
import Link from "next/link";
import SignupForm from "@/components/SignupForm";
import Footer from "@/components/Footer";

export default function SignupPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="flex flex-col items-center mb-12.5">
        <div className="py-8 text-2xl">Rent . Ride</div>
        <div className="h-fit items-center border-2 border-[rgb(238,238,238)] rounded">
          <div className="py-4.5 px-14 border-b-2 border-[rgb(238,238,238)] text-center font-bold text-black">
            SIGN UP
          </div>
          <div className="flex flex-col items-center w-83.75 border-t-0 p-4">
            <SignupForm />
          </div>
        </div>
        <p className="mt-4 text-[15px] text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-[rgb(218,199,34)] font-medium underline"
          >
            Log in
          </Link>
        </p>
      </div>
      <Footer />
    </>
  );
}
