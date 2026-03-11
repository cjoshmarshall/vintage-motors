"use client";

import { useState, useEffect, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

/**
 * Auth hook: user, loading, logout. Login/signup logic lives on the login and signup pages.
 */
function toAppUser(u: User | null) {
  if (!u) return null;
  return {
    id: u.id,
    name: (u.user_metadata?.name as string) ?? u.email ?? "User",
    email: u.email ?? undefined,
  };
}

export function useAuth() {
  const [user, setUser] = useState<ReturnType<typeof toAppUser>>(null);
  const [loading, setLoading] = useState(true);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(toAppUser(session?.user ?? null));
      setLoading(false);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(toAppUser(session?.user ?? null));
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    if (typeof window !== "undefined") window.location.href = "/";
  };

  return { user, loading, logout };
}
