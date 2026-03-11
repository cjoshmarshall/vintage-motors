"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { trpc } from "@/lib/trpc/client";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { signupFormSchema, type SignupFormValues } from "@/lib/schema";

export default function SignupForm() {
  const router = useRouter();
  const supabase = createClient();

  const [visibility, setVisibility] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const { mutateAsync: createUser } = trpc.user.createUser.useMutation();

  async function onSignup(values: SignupFormValues) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: { data: { name: values.name } },
      });
      if (error) throw new Error(error.message);
      if (data?.user?.id) {
        await createUser({
          id: data?.user?.id,
          name: values.name,
          email: values.email,
          phone: values.phone,
        });
      }
      router.push("/");
    } catch (err) {
      console.log(err);
      // setError(err instanceof Error ? err?.message : "Signup failed");
    }
  }

  const inputClass =
    "w-[250px] text-[15px] p-3 border-0 rounded-sm bg-[rgb(241,241,241)] outline-none";
  const errorClass = "text-red-600 text-sm mt-0.5";

  return (
    <form onSubmit={handleSubmit(onSignup)}>
      <div>
        <div className="flex flex-col content-center">
          <div className="flex flex-col mt-8 mx-auto">
            <label className="text-xl mb-2.5">Name</label>
            <input className={inputClass} type="text" {...register("name")} />
            {errors.name && <p className={errorClass}>{errors.name.message}</p>}
          </div>
          <div className="flex flex-col mt-8 mx-auto">
            <label className="text-xl mb-2.5">Email</label>
            <input className={inputClass} type="email" {...register("email")} />
            {errors.email && (
              <p className={errorClass}>{errors.email.message}</p>
            )}
          </div>
          <div className="flex flex-col mt-8 mx-auto">
            <label className="text-xl mb-2.5">Phone</label>
            <input className={inputClass} type="tel" {...register("phone")} />
            {errors.phone && (
              <p className={errorClass}>{errors.phone.message}</p>
            )}
          </div>
          <div className="flex flex-col mt-8 mx-auto">
            <label className="text-xl mb-2.5">Password</label>
            <input
              className={inputClass}
              type="password"
              {...register("password")}
            />
            {errors.password && (
              <p className={errorClass}>{errors.password.message}</p>
            )}
          </div>
          <div className="flex flex-col mt-8 mx-auto">
            <label className="text-xl mb-2.5">Confirm Password</label>
            <div className="flex">
              <input
                className="w-53.75 text-[15px] p-3 border-0 rounded-sm bg-[rgb(241,241,241)] outline-none"
                type={visibility ? "text" : "password"}
                {...register("confirmPassword")}
              />
              <button
                className="py-0 px-1.5 border-0 rounded-sm text-zinc-400 cursor-pointer"
                type="button"
                onClick={() => setVisibility((v) => !v)}
              >
                {visibility ? <EyeSlashIcon className="size-5" /> : <EyeIcon className="size-5" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className={errorClass}>{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>
        <div className="mt-9 py-2.5">
          <button
            className="p-3 border-0 rounded bg-[rgb(218,199,34)] cursor-pointer text-[15px] w-79.5 disabled:opacity-70"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing up..." : "Sign Up"}
          </button>
        </div>
      </div>
    </form>
  );
}
