import { initTRPC } from "@trpc/server";
import { createSupabaseServer } from "@/lib/supabase/server";
import { db } from "@/lib/db";

export async function createTRPCContext() {
  const supabase = await createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, db, user };
}

const t = initTRPC.context<typeof createTRPCContext>().create();

export const router = t.router;
export const publicProcedure = t.procedure;
