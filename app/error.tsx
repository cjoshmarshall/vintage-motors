"use client";

import Image from "next/image";
import Footer from "@/components/Footer";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div>
      <div className="flex flex-col h-135">
        <Image
          className="m-auto"
          src="/images/notFound_image.png"
          alt="Not found"
          width={400}
          height={300}
        />
        <button
          type="button"
          onClick={reset}
          className="mx-auto mt-4 px-4 py-2 bg-zinc-800 text-white rounded"
        >
          Try again
        </button>
      </div>
      <Footer />
    </div>
  );
}
