"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { loginFormSchema, type LoginFormValues } from "@/lib/schema";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [visibility, setVisibility] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onLogin(data: LoginFormValues) {
    setError("");
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });
      if (signInError) throw signInError;
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  }

  const inputClass =
    "w-[250px] text-[15px] p-3 border-0 rounded-sm bg-[rgb(241,241,241)] outline-none";

  return (
    <form onSubmit={handleSubmit(onLogin)}>
      <div>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <div className="flex flex-col content-center">
          <div className="flex flex-col mt-10 mx-auto">
            <label className="text-xl mb-2.5">Email</label>
            <input className={inputClass} type="email" {...register("email")} />
            {errors.email && (
              <p className="text-red-600 text-sm mt-0.5">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="flex flex-col my-10 mx-auto">
            <label className="text-xl mb-2.5">Password</label>
            <div className="flex">
              <input
                className="w-53.75 text-[15px] p-3 border-0 rounded-sm bg-[rgb(241,241,241)] outline-none"
                type={visibility ? "text" : "password"}
                {...register("password")}
              />
              <button
                className="py-0 px-1.5 border-0 rounded-sm text-zinc-400 cursor-pointer hover:bg-zinc-200"
                type="button"
                onClick={() => setVisibility((v) => !v)}
              >
                {visibility ? (
                  <EyeSlashIcon className="size-5" />
                ) : (
                  <EyeIcon className="size-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-600 text-sm mt-0.5">
                {errors.password.message}
              </p>
            )}
          </div>
        </div>
        <div className="pb-2.5">
          <button
            className="p-3 border-0 rounded bg-[rgb(218,199,34)] cursor-pointer text-[15px] w-79.5 disabled:opacity-70"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Log In"}
          </button>
        </div>
      </div>
    </form>
  );
}
