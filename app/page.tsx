import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div>
      <div className="h-143.25 bg-cover bg-center bg-no-repeat bg-[url('/images/home_image1.png')]">
        <div className="flex flex-col items-center text-white text-4xl w-[60%] py-30 mx-auto">
          <h1 className="m-0 font-bold text-white">Rent.</h1>
          <h1 className="m-0 font-bold text-white">Ride.</h1>
          <div className="pt-2.5">
            <Link href="/tariff">
              <button
                type="button"
                className="p-3 border-0 rounded text-black bg-[rgb(218,199,34)] cursor-pointer text-2xl w-75 hover:opacity-90"
              >
                Book a ride now
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex justify-evenly text-xl my-12.5 mx-auto">
        <div className="flex flex-col text-center w-[27%] max-md:w-full max-md:px-4">
          <h2 className="py-5">Sanitized Vehicles</h2>
          <div>
            Before your rental, we&apos;ll take extra care to clean the vehicle
            with disinfectant and sanitizer for your protection.
          </div>
        </div>
        <div className="flex flex-col text-center w-[27%] max-md:w-full max-md:px-4">
          <h2 className="py-5">Home Delivery</h2>
          <div>
            RB fleet executives, wearing protective gear, will drop the vehicle
            at your doorstep through no contact delivery.
          </div>
        </div>
      </div>

      <div className="flex justify-evenly my-17.5 mx-auto text-xl max-md:flex-col max-md:items-center max-md:gap-4">
        <div className="flex items-center">
          <Image src="/images/home_icon1.png" alt="" width={48} height={48} />
          <div className="pl-2.5">Vehicle Insurance</div>
        </div>
        <div className="flex items-center">
          <Image src="/images/home_icon2.png" alt="" width={48} height={48} />
          <div className="pl-2.5">24/7 Roadside Assistance</div>
        </div>
        <div className="flex items-center">
          <Image src="/images/home_icon2.png" alt="" width={48} height={48} />
          <div className="pl-2.5">Bike Management</div>
        </div>
      </div>

      <img className="w-full" src="/images/home_image2.jpg" alt="" />

      <div className="my-8 mx-auto text-center">
        <h2 className="text-2xl">WE BELIEVE IN QUALITY</h2>
      </div>

      <div className="flex items-center justify-evenly mb-12.5 max-md:flex-col max-md:gap-8">
        <div className="flex flex-col text-center w-[27%] max-md:w-full max-md:px-4">
          <h2 className="py-5">Ready to serve you</h2>
          <div>
            The next time you are planning on exploring the city, know that your
            means of transport is sorted by Vintage Motors Rentals.
          </div>
        </div>
        <div className="flex flex-col text-center w-[27%] max-md:w-full max-md:px-4">
          <h2 className="py-5">
            Bikes maintained so good that you will feel it as brand new
          </h2>
          <div>
            We are obsessed on giving you the best possible experience. This is
            not only with well served bikes but also with the 24/7 support team
            available just a call away.
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
