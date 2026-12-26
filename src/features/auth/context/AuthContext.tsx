import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";

import { supabase } from "../../../lib/supabase";
import { checkIsAdmin } from "../services/adminService";
import { AuthContext } from "./auth-context";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const adminUserIdRef = useRef<string | null>(null);
  const adminCheckIdRef = useRef(0);

  useEffect(() => {
    let isMounted = true;

    const loadSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        if (!isMounted) return;

        const currentSession = data.session;
        setSession(currentSession);

        if (!currentSession) {
          adminUserIdRef.current = null;
          setIsAdmin(false);
          return;
        }

        const userId = currentSession.user.id;
        adminUserIdRef.current = userId;

        const checkId = ++adminCheckIdRef.current;
        const adminStatus = await checkIsAdmin();

        if (isMounted && checkId === adminCheckIdRef.current) {
          setIsAdmin(adminStatus);
        }
      } catch (error) {
        console.error("Gagal memeriksa autentikasi:", error);

        if (isMounted) {
          adminUserIdRef.current = null;
          setSession(null);
          setIsAdmin(false);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, newSession) => {
      if (!isMounted) return;

      setSession(newSession);

      if (event === "SIGNED_OUT" || !newSession) {
        adminCheckIdRef.current += 1;
        adminUserIdRef.current = null;
        setIsAdmin(false);
        setIsLoading(false);
        return;
      }

      // Token refresh tidak membutuhkan pemeriksaan admin ulang.
      if (event !== "SIGNED_IN") {
        return;
      }

      const userId = newSession.user.id;

      // Jangan periksa ulang jika user masih sama.
      if (adminUserIdRef.current === userId) {
        return;
      }

      adminUserIdRef.current = userId;

      const checkId = ++adminCheckIdRef.current;

      setIsLoading(true);

      // Hindari menjalankan operasi Supabase di dalam callback auth.
      window.setTimeout(() => {
        void checkIsAdmin()
          .then((adminStatus) => {
            if (isMounted && checkId === adminCheckIdRef.current) {
              setIsAdmin(adminStatus);
            }
          })
          .catch((error: unknown) => {
            console.error("Gagal memeriksa hak Admin:", error);

            if (isMounted && checkId === adminCheckIdRef.current) {
              setIsAdmin(false);
            }
          })
          .finally(() => {
            if (isMounted && checkId === adminCheckIdRef.current) {
              setIsLoading(false);
            }
          });
      }, 0);
    });

    return () => {
      isMounted = false;
      adminCheckIdRef.current += 1;
      subscription.unsubscribe();
    };
  }, []);

  const value = {
    session,
    user: session?.user ?? null,
    isAdmin,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
