"use client";

import Link from "next/link";
import { ChevronDownIcon } from "lucide-react";
import { useAuth } from "@/lib/hooks/useAuth";
import { Dropdown, MenuProps } from "antd";

export default function Header() {
  const { user, logout } = useAuth();

  const profile: MenuProps["items"] = [
    {
      key: "1",
      label: <Link href="/">Account</Link>,
      disabled: true,
    },
    {
      key: "2",
      label: <Link href="/orders">Orders</Link>,
    },
    {
      key: "3",
      label: <div onClick={logout}>Logout</div>,
      danger: true,
    },
  ];

  const support: MenuProps["items"] = [
    {
      key: "1",
      label: <Link href="/contact-us">Contact Us</Link>,
    },
    {
      key: "2",
      label: <Link href="/terms-conditions">Terms & Cond.</Link>,
    },
  ];

  return (
    <div className="h-18.75 flex w-auto px-10 items-center justify-between bg-white sticky top-0 z-10 shadow-[0_4px_8px_-6px_#222] text-black">
      <Link href="/">
        <img
          className="w-22.5 object-contain cursor-pointer"
          src="/images/logo.png"
          alt="Vintage Motors"
        />
      </Link>

      <div className="flex justify-evenly cursor-pointer max-md:hidden">
        <Link href="/about-us">
          <button
            className="text-center py-0 px-6 transition-[0.3s] bg-transparent border-transparent h-13.75 text-[15px] cursor-pointer text-black hover:bg-[rgb(218,199,34)]"
            type="button"
          >
            About Us
          </button>
        </Link>
        <Link href="/tariff">
          <button
            className="text-center py-0 px-6 transition-[0.3s] bg-transparent border-transparent h-13.75 text-[15px] cursor-pointer text-black hover:bg-[rgb(218,199,34)]"
            type="button"
          >
            Tariff
          </button>
        </Link>
        <Link href="/own-a-franchise">
          <button
            className="text-center py-0 px-6 transition-[0.3s] bg-transparent border-transparent h-13.75 text-[15px] cursor-pointer text-black hover:bg-[rgb(218,199,34)]"
            type="button"
          >
            Own a Franchise
          </button>
        </Link>

        <div className="dropdown">
          <Dropdown menu={{ items: support }} trigger={["hover"]}>
            <button className="flex items-center text-center py-0 px-6 transition-[0.3s] bg-transparent border-transparent h-13.75 text-[15px] cursor-pointer text-black hover:bg-[rgb(218,199,34)]">
              <span>Support</span>
              <ChevronDownIcon />
            </button>
          </Dropdown>
        </div>
      </div>

      {user ? (
        <Dropdown menu={{ items: profile }} trigger={["hover"]}>
          <button className="min-w-18.75 px-2.5 p-1.5 h-11.25 text-[15px] bg-transparent border-transparent rounded text-zinc-600 cursor-pointer hover:bg-zinc-300 transition-[0.5s]">
            {user.name}
          </button>
        </Dropdown>
      ) : (
        <Link href="/login">
          <button
            className="w-18.75 p-1.5 h-11.25 text-[15px] bg-transparent border-transparent rounded text-zinc-600 cursor-pointer hover:bg-zinc-300 transition-[0.5s]"
            type="button"
          >
            Login
          </button>
        </Link>
      )}
    </div>
  );
}
