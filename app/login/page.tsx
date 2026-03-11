"use client";

import { useEffect, useState } from "react";
import LoginForm from "@/components/LoginForm";
import SignupForm from "@/components/SignupForm";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";

function LoginPage() {
  const [login, setLogin] = useState("LOGIN");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="flex flex-col items-center mb-12.5">
        <div className="py-8 text-2xl">Rent . Ride</div>
        <div className="h-fit items-center border-2 border-[#eeeeee] rounded">
          <div className="flex border-b-2 border-[#eeeeee] text-center font-bold text-black">
            {["LOGIN", "SIGN UP"].map((item) => (
              <button
                key={item}
                type="button"
                className={cn(
                  "flex grow text-center justify-center py-4.5 px-14 h-fit border-0 border-b-4 bg-transparent cursor-pointer text-[15px] focus:outline-none",
                  login === item
                    ? "border-b-[rgb(218,199,34)] font-bold text-black"
                    : "border-b-transparent font-normal text-gray-500",
                )}
                onClick={() => setLogin(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-col items-center w-83.75 border-t-0 p-4">
            {login === "LOGIN" ? <LoginForm /> : <SignupForm />}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default LoginPage;
