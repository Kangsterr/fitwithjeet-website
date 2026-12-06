"use client";

import { useState, type FormEvent } from "react";
import { goals, site } from "@/content/site";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-ink";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Main goal: ${data.get("goal")}`,
      "",
      `${data.get("message")}`,
    ].join("\n");

    if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        "Coaching enquiry",
      )}&body=${encodeURIComponent(body)}`;
    } else {
      window.open(site.bookingUrl, "_blank", "noopener,noreferrer");
    }
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center">
        <p className="text-2xl font-bold">Thank you!</p>
        <p className="mt-2 text-muted">Jeet will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl bg-white/60 p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name
          <input name="name" required className={`${field} mt-1.5`} placeholder="Your name" />
        </label>
        <label className="block text-sm font-medium">
          Phone number
          <input
            name="phone"
            type="tel"
            required
            className={`${field} mt-1.5`}
            placeholder="+91 ..."
          />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Main goal
        <select name="goal" className={`${field} mt-1.5`} defaultValue={goals[0]}>
          {goals.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea
          name="message"
          rows={4}
          className={`${field} mt-1.5`}
          placeholder="Tell me a little about where you are now"
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-ink py-3.5 text-sm font-semibold text-paper hover:bg-ink/85"
      >
        Send
      </button>
    </form>
  );
}
