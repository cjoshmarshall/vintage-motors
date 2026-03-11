"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Footer from "@/components/Footer";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";
import { trpc } from "@/lib/trpc/client";
import { type CommentCreateInput, contactFormSchema } from "@/lib/schema";

export default function ContactUsPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", phone: "", comment: "" },
  });

  const createComment = trpc.comments.createComment.useMutation({
    onSuccess: () => reset(),
  });

  const onSubmit = async (data: CommentCreateInput) => {
    try {
      await createComment.mutateAsync(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const inputClass =
    "border-0 border-b border-black w-full text-[17px] py-2 outline-none";
  const errorClass = "text-red-600 text-sm mt-0.5";

  return (
    <>
      <div className="relative my-12.5 mx-auto min-h-[60%] w-[65%] shadow-[0_1px_4px_rgba(0,0,0,0.6)] px-4 pb-2 rounded box-border text-lg">
        <div>
          <div className="p-2.5 text-center">
            <h2 className="mt-5 mb-0 p-2.5 bg-[rgb(233,232,232)]">Reach Us</h2>
          </div>
          <div className="flex justify-evenly py-2.5 px-15 mr-37.5 ml-15">
            <MapPinIcon className="size-6 shrink-0" />
            <div>
              <div>Vintage Motors</div>
              <div>xxxxxxxxxxxx</div>
              <div>xxxxxxxx</div>
              <div>xxxx xxxx</div>
            </div>
          </div>
          <div className="flex justify-evenly py-4 px-15 mr-37.5 ml-15">
            <PhoneIcon className="size-6 shrink-0" />
            <div>+919876543210</div>
          </div>
          <div className="flex justify-evenly py-2.5 px-15 mr-37.5 ml-15">
            <EnvelopeIcon className="size-6 shrink-0" />
            <div>support@vintagemotors.com</div>
          </div>
          <div className="flex flex-col mt-15">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="flex justify-between">
                <div className="w-[30%]">
                  <label>Name</label>
                  <input
                    type="text"
                    {...register("name")}
                    className={inputClass}
                  />
                  {errors.name && (
                    <p className={errorClass}>{errors.name.message}</p>
                  )}
                </div>
                <div className="w-[30%]">
                  <label>Email</label>
                  <input
                    type="email"
                    {...register("email")}
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className={errorClass}>{errors.email.message}</p>
                  )}
                </div>
                <div className="w-[30%]">
                  <label>Phone</label>
                  <input
                    type="tel"
                    {...register("phone")}
                    className={inputClass}
                  />
                  {errors.phone && (
                    <p className={errorClass}>{errors.phone.message}</p>
                  )}
                </div>
              </div>
              <div className="justify-center mt-2.5 py-2.5">
                <div className="flex flex-col">
                  <label>Comment</label>
                  <textarea
                    {...register("comment")}
                    className={`${inputClass} resize-none`}
                  />
                  {errors.comment && (
                    <p className={errorClass}>{errors.comment.message}</p>
                  )}
                </div>
              </div>
              <div className="flex py-4 text-center">
                <button
                  type="submit"
                  disabled={createComment.isPending || isSubmitting}
                  className="p-3 border-0 rounded bg-[rgb(218,199,34)] cursor-pointer text-[15px] w-200 max-w-full disabled:opacity-70 mx-auto"
                >
                  {createComment.isPending ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
