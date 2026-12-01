"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useSession } from "./useSession";

export default function Header() {
  const session = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setDark(!dark);
  }

  async function logOut() {
    await supabase?.auth.signOut();
    router.push("/login");
  }

  return (
    <header className="site-header">
      <Link href="/" className="brand">Bill Splitter</Link>
      <nav aria-label="Main">
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Split</Link>
        <Link href="/history" aria-current={pathname === "/history" ? "page" : undefined}>History</Link>
        {session ? (
          <button type="button" className="link-button" onClick={logOut}>Log out</button>
        ) : (
          <Link href="/login" aria-current={pathname === "/login" ? "page" : undefined}>Log in</Link>
        )}
        <button
          type="button"
          className="theme-toggle"
          aria-pressed={dark}
          aria-label="Dark mode"
          onClick={toggleTheme}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
