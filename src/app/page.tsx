"use client";

import Link from "next/link";
import { useState } from "react";
import SetupNotice from "@/components/SetupNotice";
import { useSession } from "@/components/useSession";
import { clamp, money, parsePeople, splitBill } from "@/lib/split";
import { supabase } from "@/lib/supabase";

const TIPS = [15, 18, 20, 25];

export default function SplitPage() {
  const session = useSession();
  const [total, setTotal] = useState("");
  const [tip, setTip] = useState("20");
  const [people, setPeople] = useState("2");
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const s = splitBill(total, tip, people);

  function changePeople(delta: number) {
    setPeople(String(clamp(parsePeople(people) + delta, 1, 50)));
  }

  async function save() {
    if (!supabase || !session) return;
    if (s.billCents === 0) {
      setStatus({ kind: "error", text: "Enter a bill total before saving." });
      return;
    }
    setSaving(true);
    setStatus(null);
    const { error } = await supabase.from("splits").insert({
      bill_total: s.billCents / 100,
      tip_percent: s.tipPercent,
      people: s.people,
      tip_amount: s.tipCents / 100,
      total_with_tip: s.totalCents / 100,
      per_person: s.perPersonCents / 100,
    });
    setSaving(false);
    setStatus(
      error
        ? { kind: "error", text: `Couldn't save: ${error.message}` }
        : { kind: "ok", text: "Saved to your history." },
    );
  }

  return (
    <>
      <SetupNotice />

      <section className="card big">
        <label htmlFor="total">Bill total</label>
        <div className="money">
          <span aria-hidden="true">$</span>
          <input id="total" name="total" type="text" inputMode="decimal" autoComplete="off"
            placeholder="45.00…" value={total} onChange={(e) => { setTotal(e.target.value); setStatus(null); }} />
        </div>
      </section>

      <section className="card big">
        <span className="label" id="tip-label">Tip</span>
        <div className="chips" role="group" aria-labelledby="tip-label">
          {TIPS.map((t) => (
            <button key={t} type="button" className="chip" aria-pressed={s.tipPercent === t}
              onClick={() => setTip(String(t))}>{t}%</button>
          ))}
        </div>
        <label htmlFor="tip" className="label sublabel">Custom tip %</label>
        <input id="tip" name="tip" type="text" inputMode="decimal" autoComplete="off"
          value={tip} onChange={(e) => setTip(e.target.value)} />
      </section>

      <section className="card big">
        <label htmlFor="people">Number of people</label>
        <div className="stepper">
          <button type="button" aria-label="Remove a person" onClick={() => changePeople(-1)}>−</button>
          <input id="people" name="people" type="text" inputMode="numeric" autoComplete="off"
            value={people} onChange={(e) => setPeople(e.target.value)}
            onBlur={() => setPeople(String(parsePeople(people)))} />
          <button type="button" aria-label="Add a person" onClick={() => changePeople(1)}>+</button>
        </div>
      </section>

      <section className="card result" aria-live="polite">
        <div className="label">Each person pays</div>
        <div className="per">{money(s.perPersonCents)}</div>
        <div className="rows">
          <span>Tip</span><b>{money(s.tipCents)}</b>
          <span>Total with tip</span><b>{money(s.totalCents)}</b>
        </div>
        <div className="note">
          {s.extra > 0 &&
            `${s.extra} ${s.extra === 1 ? "person pays" : "people pay"} ${money(s.base + 1)}, ` +
            `${s.people - s.extra} ${s.people - s.extra === 1 ? "pays" : "pay"} ${money(s.base)}.`}
        </div>
      </section>

      {session ? (
        <>
          <button type="button" className="btn" onClick={save} disabled={saving}>
            {saving ? "Saving…" : "Save split"}
          </button>
          <p className={`status ${status?.kind ?? ""}`} role="status">
            {status?.text}{" "}
            {status?.kind === "ok" && <Link href="/history">View history</Link>}
          </p>
        </>
      ) : session === null ? (
        <p className="status"><Link href="/login">Log in</Link> to save this split to your history.</p>
      ) : null}
    </>
  );
}
