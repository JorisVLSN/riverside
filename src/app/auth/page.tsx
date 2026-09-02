"use client";

import { FormEvent, useState } from "react";
import { Hotel } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export default function AuthPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function sendCode(event: FormEvent) {
    event.preventDefault();
    const client = createClient();
    if (!client) {
      setMessage("This site is not configured yet. The administrator must connect Supabase.");
      return;
    }

    setLoading(true);
    setMessage("");
    const { error } = await client.auth.signInWithOtp({
      email: email.trim(),
      options: { shouldCreateUser: true },
    });
    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setCodeSent(true);
    setMessage("We sent a 6-digit sign-in code to your email address.");
  }

  async function verifyCode(event: FormEvent) {
    event.preventDefault();
    const client = createClient();
    if (!client) {
      setMessage("This site is not configured yet. The administrator must connect Supabase.");
      return;
    }

    setLoading(true);
    setMessage("");
    const { error } = await client.auth.verifyOtp({
      email: email.trim(),
      token: code.trim(),
      type: "email",
    });
    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    router.replace("/");
    router.refresh();
  }

  function changeEmail() {
    setCodeSent(false);
    setCode("");
    setMessage("");
  }

  return (
    <div className="grid min-h-screen place-items-center bg-slate-900 p-5">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-2xl">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-500 text-white">
          <Hotel />
        </span>
        <h1 className="mt-6 font-serif text-3xl font-black">Clock in to Riverside.</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          {codeSent ? `Enter the code sent to ${email}.` : "Continue your hotel journey on any device."}
        </p>

        {codeSent ? (
          <form onSubmit={verifyCode}>
            <label htmlFor="sign-in-code" className="mt-7 block text-xs font-black uppercase tracking-wider text-slate-500">
              6-digit sign-in code
            </label>
            <input
              id="sign-in-code"
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              required
              autoFocus
              placeholder="123456"
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-center text-xl font-black tracking-[0.35em] outline-none focus:border-orange-500"
            />
            <Button type="submit" disabled={loading || code.length !== 6} className="mt-4 w-full">
              {loading ? "Checking code..." : "Sign in"}
            </Button>
            <button type="button" onClick={changeEmail} className="mt-4 w-full text-sm font-bold text-slate-500 hover:text-slate-900">
              Use a different email address
            </button>
          </form>
        ) : (
          <form onSubmit={sendCode}>
            <label htmlFor="email" className="mt-7 block text-xs font-black uppercase tracking-wider text-slate-500">
              Work or school email
            </label>
            <input
              id="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-orange-500"
            />
            <Button type="submit" disabled={loading} className="mt-4 w-full">
              {loading ? "Sending code..." : "Send sign-in code"}
            </Button>
          </form>
        )}

        {message && <p className="mt-4 rounded-xl bg-slate-100 p-3 text-sm text-slate-600">{message}</p>}
      </div>
    </div>
  );
}
