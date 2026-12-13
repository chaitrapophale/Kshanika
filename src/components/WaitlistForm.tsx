"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export function WaitlistForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email }),
      });

      const payload = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          payload.error || "Unable to reserve your place. Please try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        payload.message ||
          "Your place in time has been reserved. Watch your inbox for launch access."
      );
      setFullName("");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error while connecting to the waitlist. Please retry.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-xl space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="text-left">
          <label
            htmlFor="waitlist-full-name"
            className="mb-2 block text-xs font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Full Name
          </label>
          <input
            id="waitlist-full-name"
            name="fullName"
            type="text"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            placeholder="Elena Vance"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-400/50"
          />
        </div>

        <div className="text-left">
          <label
            htmlFor="waitlist-email"
            className="mb-2 block text-xs font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Email Address
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="elena@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-400/50"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="electric-glow inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-blue-500 px-8 py-4 text-xs font-semibold tracking-[0.2em] text-slate-950 uppercase transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>
          {status === "submitting"
            ? "Reserving Your Place..."
            : "RESERVE MY PLACE IN TIME"}
        </span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-sky-400/30 bg-sky-500/10 p-4 text-left text-sm text-sky-100"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-sky-400"
            aria-hidden="true"
          />
          <div>
            <p className="font-medium text-white">Reservation Confirmed</p>
            <p className="mt-0.5 text-slate-300">{feedback}</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-left text-sm text-rose-100"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-rose-400"
            aria-hidden="true"
          />
          <p>{feedback}</p>
        </div>
      )}
    </form>
  );
}
