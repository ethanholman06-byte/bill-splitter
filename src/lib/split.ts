export const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function parseAmount(s: string): number {
  const n = parseFloat(String(s).replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function parsePeople(s: string): number {
  return clamp(Math.round(parseAmount(s)) || 1, 1, 50);
}

export const money = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);

/** Splits in whole cents so every share adds up to the exact total. */
export function splitBill(billInput: string, tipInput: string, peopleInput: string) {
  const billCents = Math.round(parseAmount(billInput) * 100);
  const tipPercent = clamp(parseAmount(tipInput), 0, 100);
  const tipCents = Math.round((billCents * tipPercent) / 100);
  const totalCents = billCents + tipCents;
  const people = parsePeople(peopleInput);
  const base = Math.floor(totalCents / people);
  const extra = totalCents % people; // this many people pay 1¢ more
  return {
    billCents,
    tipPercent,
    tipCents,
    totalCents,
    people,
    base,
    extra,
    perPersonCents: extra ? base + 1 : base,
  };
}
