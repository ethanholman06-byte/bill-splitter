"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SetupNotice from "@/components/SetupNotice";
import { useSession } from "@/components/useSession";
import { money } from "@/lib/split";
import { supabase, type Split } from "@/lib/supabase";

const when = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));

export default function HistoryPage() {
  const session = useSession();
  const [splits, setSplits] = useState<Split[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!supabase || !session) return;
    supabase
      .from("splits")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(`Couldn't load your history: ${error.message}`);
        else setSplits(data as Split[]);
      });
  }, [session]);

  async function remove(id: string) {
    if (!supabase) return;
    const { error } = await supabase.from("splits").delete().eq("id", id);
    if (error) setError(`Couldn't delete: ${error.message}`);
    else setSplits((list) => list?.filter((s) => s.id !== id) ?? null);
  }

  return (
    <>
      <SetupNotice />
      <h1>History</h1>

      {session === null && (
        <p className="card"><Link href="/login">Log in</Link> to see the splits you&apos;ve saved.</p>
      )}
      {error && <p className="status error" role="alert">{error}</p>}
      {session && splits === null && !error && <p className="status">Loading…</p>}
      {splits && splits.length === 0 && (
        <p className="card">No saved splits yet. <Link href="/">Split a bill</Link> and tap Save split.</p>
      )}

      {splits && splits.length > 0 && (
        <ul className="history">
          {splits.map((s) => (
            <li key={s.id} className="card">
              <span className="when">{when(s.created_at)}</span>
              <button type="button" className="delete" onClick={() => remove(s.id)}
                aria-label={`Delete split from ${when(s.created_at)}`}>Delete</button>
              <span className="amount">{money(Math.round(Number(s.per_person) * 100))} each</span>
              <span className="detail">
                {money(Math.round(Number(s.bill_total) * 100))} + {Number(s.tip_percent)}% tip,{" "}
                {s.people} {s.people === 1 ? "person" : "people"} = {money(Math.round(Number(s.total_with_tip) * 100))}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
