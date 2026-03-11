"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import Footer from "@/components/Footer";
import { DatePicker } from "antd";
import moment from "moment";
import "antd/dist/reset.css";
import { trpc } from "@/lib/trpc/client";
import { useAuth } from "@/lib/hooks/useAuth";

const RAZORPAY_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (typeof document === "undefined")
      return reject(new Error("No document"));
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) return resolve();
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Razorpay"));
    document.head.appendChild(script);
  });
}

export default function SummaryPage() {
  const params = useParams();
  const bikeId = params?.bikeId;
  const { data: tariff = [] } = trpc.tariff.list.useQuery();
  const { user } = useAuth();
  const createRazorpayOrder = trpc.orders.createRazorpayOrder.useMutation();
  const createBooking = trpc.orders.createBooking.useMutation();
  const bike = tariff.find((b) => String(b.id) === String(bikeId)) ?? null;
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [totalHours, setTotalHours] = useState(0);
  const [bookingFee, setBookingFee] = useState(0);
  const [cgst, setCgst] = useState(0);
  const [sgst, setSgst] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const hourlyRate = bike?.bookingPrice ?? 30;
  useEffect(() => {
    setBookingFee(totalHours * hourlyRate);
  }, [totalHours, hourlyRate]);

  useEffect(() => {
    setCgst(Math.floor(bookingFee / 7));
    setSgst(Math.floor(bookingFee / 7));
  }, [bookingFee]);

  useEffect(() => {
    setTotalAmount(bookingFee + cgst + sgst);
  }, [bookingFee, cgst, sgst]);

  function selectedTimeSlot(values) {
    if (!values?.[0] || !values?.[1]) return;
    setFrom(moment(values[0]).format("DD-MMM-yyyy hh:mm"));
    setTo(moment(values[1]).format("DD-MMM-yyyy hh:mm"));
    setTotalHours(values[1].diff(values[0], "hours"));
  }

  function disabledDate(current) {
    return current && current < moment().endOf("day");
  }

  function disabledRangeTime() {
    return {
      disabledHours: () => [0, 1, 2, 3, 4, 5, 6, 7, 8, 21, 22, 23],
    };
  }

  const handleBookNow = useCallback(async () => {
    if (!user?.id || !bike?.id) {
      alert("Please log in to book.");
      return;
    }
    if (!from || !to) {
      alert("Please select a time slot.");
      return;
    }
    const amountPaise = Math.round(totalAmount * 100);
    try {
      const orderData = await createRazorpayOrder.mutateAsync({
        amount: amountPaise,
        currency: "INR",
      });
      if (!orderData?.orderId || !orderData?.keyId) {
        alert("Could not create payment order.");
        return;
      }
      await loadScript(RAZORPAY_SCRIPT);
      const Razorpay = window.Razorpay;
      if (!Razorpay) {
        alert("Razorpay failed to load.");
        return;
      }
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.orderId,
        name: "Vintage Motor Rentals",
        handler: async (response) => {
          try {
            await createBooking.mutateAsync({
              razorpayPayment: {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              user: user.id,
              bike: Number(bike.id),
              totalHours,
              cgst,
              sgst,
              totalAmount,
              bookedTimeSlot: { from, to },
            });
            window.location.href = "/orders";
          } catch (err) {
            alert(err?.message || "Booking failed");
          }
        },
      };
      const rzp = new Razorpay(options);
      rzp.open();
    } catch (err) {
      alert(err?.message || "Payment setup failed");
    }
  }, [
    user?.id,
    bike?.id,
    from,
    to,
    totalHours,
    cgst,
    sgst,
    totalAmount,
    createRazorpayOrder,
    createBooking,
  ]);

  if (!bike) {
    return (
      <div className="grid grid-cols-[60%_40%] justify-stretch mb-42.5 max-[1080px]:flex max-[1080px]:flex-col">
        <p>Loading...</p>
        <Footer />
      </div>
    );
  }

  const { RangePicker } = DatePicker;

  return (
    <>
      <div className="grid grid-cols-[60%_40%] justify-stretch mb-42.5 max-[1080px]:flex max-[1080px]:flex-col">
        <div className="my-5 mx-5 ml-25 border border-black rounded max-[1080px]:mx-25 max-[1080px]:mt-5 max-[1080px]:mr-25 max-[1080px]:ml-25">
          <h2 className="font-medium my-2.5 mx-auto mb-8 ml-5">SUMMARY</h2>
          <div className="grid grid-cols-[auto_auto_auto] gap-2.5 max-[810px]:flex max-[810px]:flex-col">
            <h3 className="m-0 text-center">
              {bike.name} {bike.model}
            </h3>
            <div className="flex justify-center items-center h-62.5 col-start-1 col-end-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-62.5" src={bike.image ?? ""} alt="" />
            </div>
            <div>
              <div className="flex justify-center">
                <RangePicker
                  use12Hours
                  disabledDate={disabledDate}
                  disabledTime={disabledRangeTime}
                  showTime={{ hideDisabledOptions: true }}
                  format="DD-MMM-YY HH:mm A"
                  minuteStep={10}
                  onChange={selectedTimeSlot}
                />
              </div>
              <div className="my-8 mx-auto">
                <div className="flex justify-between my-5 mx-8 text-lg">
                  <div>Booking Time (0-24 hrs)</div>
                  <span>
                    ₹<b>{hourlyRate}</b>/hr
                  </span>
                </div>
                <div className="flex justify-between my-5 mx-8 text-lg">
                  <div>Km limit</div>
                  <span>
                    <b>{bike.kmLimit}</b>/hr
                  </span>
                </div>
                <div className="flex justify-between my-5 mx-8 text-lg">
                  <div>Excess km charges</div>
                  <span>
                    ₹<b>{bike.excessKmCharges}</b>/hr
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="my-5 mx-5 ml-1.5 w-[60%] h-fit border border-black rounded max-[1080px]:mx-25 max-[1080px]:mt-5 max-[1080px]:ml-25">
          <div className="p-2.5">
            <h2 className="font-medium m-auto ml-5">CHECKOUT</h2>
            <div>
              <div className="flex justify-between my-2.5 mx-auto text-lg">
                <div>Booking fee</div>
                <span>
                  ₹<b>{bookingFee}</b>
                </span>
              </div>
              <div className="flex justify-between my-2.5 mx-auto text-lg">
                <div>CGST(7%)</div>
                <span>
                  ₹<b>{cgst}</b>
                </span>
              </div>
              <div className="flex justify-between my-2.5 mx-auto text-lg">
                <div>SGST(7%)</div>
                <span>
                  ₹<b>{sgst}</b>
                </span>
              </div>
            </div>
            <div className="flex justify-between my-2.5 mx-auto text-lg">
              <div>
                <b>Total Payment Amount</b>
              </div>
              <span>
                <b>₹{totalAmount}</b>
              </span>
            </div>
            <button
              type="button"
              disabled={
                createRazorpayOrder.isPending || createBooking.isPending
              }
              onClick={handleBookNow}
              className="p-2 border-0 rounded text-black bg-[rgb(218,199,34)] cursor-pointer text-[15px] w-full disabled:opacity-70"
            >
              {createRazorpayOrder.isPending || createBooking.isPending
                ? "Booking..."
                : "Book Now"}
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
