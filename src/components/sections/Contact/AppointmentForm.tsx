"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { REDUCE, fadeUp } from "@/lib/animations";

// ===== الخطوة 1: الخانات =====
const FIELDS = [
  { label: "Your name", name: "name", type: "text", placeholder: "Full name", autoComplete: "name", required: true },
  { label: "Phone number", name: "phone", type: "tel", placeholder: "With the country code", autoComplete: "tel", required: true },
  { label: "Preferred day and time", name: "preferredTime", type: "text", placeholder: "Sunday evening, for example", autoComplete: "off", required: false },
];

// ===== الخطوة 2: شكل الزرار في كل حالة، زي الـ variants في Framer =====
const BUTTON_STATES = {
  idle: { label: "Request appointment", className: "bg-petrol hover:bg-petrol-deep" },
  sending: { label: "Sending…", className: "bg-petrol opacity-70" },
  sent: { label: "Request sent", className: "bg-[#2f6b4f]" },
  error: { label: "Not sent, try again", className: "bg-clay" },
};

export default function AppointmentForm() {
  const [status, setStatus] = useState<keyof typeof BUTTON_STATES>("idle");
  const button = BUTTON_STATES[status];

  // ===== الخطوة 3: الإرسال. لو فشل، الكلام المكتوب بيفضل مكانه =====
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("sending");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  // أول ما الزائر يكتب تاني، الزرار يرجع لشكله العادي
  const handleChange = () => {
    if (status === "sent" || status === "error") setStatus("idle");
  };

  // ===== الخطوة 4: الرسم =====
  return (
    <motion.form
      onSubmit={handleSubmit}
      onChange={handleChange}
      className={`flex w-full min-w-0 flex-col gap-6 rounded-xl bg-white p-6 min-[810px]:p-10 min-[1200px]:flex-1 ${REDUCE}`}
      {...fadeUp({ amount: 0.1 })}
    >
      {FIELDS.map(({ label, ...input }) => (
        <label key={input.name} className="flex flex-col gap-2">
          <span className="type-label text-ink">{label}</span>
          <input
            {...input}
            className="h-13.5 w-full rounded-lg bg-paper px-4 text-[16px] leading-[1.2] text-ink inset-ring inset-ring-[#8fa5a6] outline-none placeholder:text-[#5d7276] focus:inset-ring-2 focus:inset-ring-petrol"
          />
        </label>
      ))}

      <p className="type-small text-muted">Please keep medical details for the visit itself.</p>

      <button
        type="submit"
        disabled={status === "sending"}
        className={`type-label h-13.5 w-full cursor-pointer rounded-lg px-6 text-white transition duration-200 ease-soft ${button.className}`}
      >
        <span aria-live="polite">{button.label}</span>
      </button>
    </motion.form>
  );
}
