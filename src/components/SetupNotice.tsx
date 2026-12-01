import { supabaseConfigured } from "@/lib/supabase";

/** Shown until the Supabase URL and publishable key are in .env.local. */
export default function SetupNotice() {
  if (supabaseConfigured) return null;
  return (
    <p className="notice" role="status">
      Login and history are off until the Supabase URL and publishable key are added to{" "}
      <code>.env.local</code>, then the dev server is restarted.
    </p>
  );
}
