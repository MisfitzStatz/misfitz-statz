"use client";

import { usePathname } from "next/navigation";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getCurrentAccount, SuspendedAccountError, type Account } from "@/lib/auth";
import { onAuthInvalid } from "@/lib/authEvents";

type AuthContextValue = {
  loggedIn: boolean;
  account: Account | null;
  loading: boolean;
  suspended: boolean;
  setAuth: (account: Account | null) => void;
  clearAuth: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);
  const [suspended, setSuspended] = useState(false);
  const [maintenance, setMaintenance] = useState(false);

  const clearAuth = useCallback(() => {
    setAccount(null);
  }, []);

  const setAuth = useCallback((nextAccount: Account | null) => {
    setAccount(nextAccount);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function initializeAuth() {
      try {
        // A previously confirmed suspension is persistent. Do not send another
        // login validation request until the local disclaimer is cleared.
        let storedDisclaimer: string | null = null;
        try {
          storedDisclaimer = window.localStorage.getItem("login_disclaimer_v2");
        } catch {
          // If storage is unavailable, continue with normal authentication.
        }

        if (storedDisclaimer === "true") {
          if (!cancelled) {
            setSuspended(true);
            setAccount(null);
          }
          return;
        }

        // A 503 response blocks further API requests for 15 minutes.
        // Once the stored Unix timestamp has passed, clear it and retry normally.
        let serverBackIn: string | null = null;
        try {
          serverBackIn = window.localStorage.getItem("server_back_in");
        } catch {
          // If storage is unavailable, continue with a normal server request.
        }

        if (serverBackIn !== null) {
          const retryAt = Number(serverBackIn);
          if (Number.isFinite(retryAt) && retryAt > Math.floor(Date.now() / 1000)) {
            if (!cancelled) {
              setMaintenance(true);
              setAccount(null);
            }
            return;
          }

          try {
            window.localStorage.removeItem("server_back_in");
          } catch {
            // Continue with the connection attempt even if storage cannot be cleared.
          }
        }

        const currentAccount = await getCurrentAccount();

        if (!cancelled) {
          setAccount(currentAccount);
        }
      } catch (error) {
        if (error instanceof SuspendedAccountError) {
          try {
            window.localStorage.setItem("login_disclaimer_v2", "true");
          } catch {
            // The overlay still appears for this session if storage is unavailable.
          }

          if (!cancelled) {
            setSuspended(true);
            setAccount(null);
          }
        } else if (error instanceof Error && (/code 503\.?$/.test(error.message) || /Server unavailable/i.test(error.message))) {
          const retryAt = Math.floor(Date.now() / 1000) + 15 * 60;
          try {
            window.localStorage.setItem("server_back_in", String(retryAt));
          } catch {
            // The maintenance overlay still appears for this session.
          }

          if (!cancelled) {
            setMaintenance(true);
            setAccount(null);
          }
        } else {
          console.error("AUTH INITIALIZATION ERROR:", error);

          if (!cancelled) {
            setAccount(null);
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    initializeAuth();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handleMaintenance = () => {
      setMaintenance(true);
      setAccount(null);
    };

    window.addEventListener("misfitz:maintenance", handleMaintenance);
    return () => {
      window.removeEventListener("misfitz:maintenance", handleMaintenance);
    };
  }, []);

  useEffect(() => {
    return onAuthInvalid(() => {
      setAccount(null);
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      loggedIn: account !== null,
      account,
      loading,
      suspended,
      setAuth,
      clearAuth,
    }),
    [account, loading, suspended, setAuth, clearAuth]
  );

  const legalRoutes = ["/about", "/legal", "/privacy", "/terms", "/settings", "/antiherohelper"];
  const isLegalRoute = legalRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  return (
    <AuthContext.Provider value={value}>
      {maintenance && !isLegalRoute ? (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            minHeight: "100svh",
            overflowY: "auto",
            backgroundColor: "#0b0f19",
            color: "#ffffff",
            fontFamily: "Arial, Helvetica, sans-serif",
          }}
        >
          <section
            aria-labelledby="maintenance-title"
            style={{
              position: "relative",
              display: "flex",
              minHeight: "max(620px, 100svh)",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              padding: "5rem 1.5rem",
              backgroundColor: "#0b0f19",
              backgroundImage:
                'linear-gradient(180deg, rgb(3 8 17 / 42%) 0%, rgb(3 8 17 / 58%) 55%, rgb(3 8 17 / 72%) 100%), url("/zeros_home.png")',
              backgroundSize: "cover",
              backgroundPosition: "center center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div
              style={{
                position: "relative",
                zIndex: 1,
                width: "min(100%, 920px)",
                textAlign: "center",
                textShadow: "0 2px 18px rgb(0 0 0 / 70%)",
              }}
            >
              <h1
                id="maintenance-title"
                style={{
                  margin: 0,
                  color: "#ffffff",
                  fontSize: "clamp(2.4rem, 7vw, 5.8rem)",
                  fontWeight: 900,
                  lineHeight: 0.98,
                  letterSpacing: "-0.045em",
                  textTransform: "uppercase",
                }}
              >
                Maintenance Break
              </h1>
              <p
                style={{
                  margin: "1.25rem 0 0",
                  color: "#7cff00",
                  fontSize: "clamp(1.05rem, 3.5vw, 2.2rem)",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  lineHeight: 1.2,
                  textTransform: "uppercase",
                }}
              >
                We will be back soon
              </p>
              <p
                style={{
                  margin: "0 auto",
                  maxWidth: 620,
                  color: "#e5e7eb",
                  fontSize: "clamp(1rem, 2vw, 1.25rem)",
                  lineHeight: 1.7,
                }}
              >
                MisfitzStatz is temporarily unavailable due to scheduled maintenance.
                <br />
                <br />
                Thank you for your patience.
              </p>
              <nav
                aria-label="Legal information"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "0.5rem 1rem",
                  marginTop: "1.5rem",
                  fontSize: "0.875rem",
                }}
              >
                <a href="/about" style={{ color: "#7cff00" }}>About</a>
                <a href="/legal" style={{ color: "#7cff00" }}>Legal Notice</a>
                <a href="/privacy" style={{ color: "#7cff00" }}>Privacy Policy</a>
                <a href="/terms" style={{ color: "#7cff00" }}>Terms of Service</a>
              </nav>
            </div>
          </section>
        </div>
      ) : suspended && !isLegalRoute ? (
        <main className="fixed inset-0 z-[99999] flex min-h-screen items-center justify-center overflow-y-auto bg-black/70 px-6 py-12 text-white backdrop-blur-sm">
          <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111827] p-6 text-left shadow-2xl">
            <h1 className="mb-4 text-2xl font-bold">
              Access restricted
            </h1>

            <p className="mb-6 text-sm leading-6 text-white/70">
              You broke our terms. As a result, your account has been suspended. If you believe this is a mistake, please contact {<a href="mailto:contact@misfitzstatz.com" style={{ color: "#00D9FF" }}>contact@misfitzstatz.com</a>}.
            </p>

            <div className="border-t border-white/10 pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/50">
                Legal information
              </p>
              <nav aria-label="Legal information" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <a href="/about" className="text-[#7CFF00] hover:underline">About</a>
                <a href="/legal" className="text-[#7CFF00] hover:underline">Legal Notice</a>
                <a href="/privacy" className="text-[#7CFF00] hover:underline">Privacy Policy</a>
                <a href="/terms" className="text-[#7CFF00] hover:underline">Terms of Service</a>
              </nav>
            </div>
          </section>
        </main>
      ) : children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}