"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CalendarCheck2,
  Check,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { branches } from "@/data/branches";
import { bookingServiceOptions } from "@/data/services";
import { siteConfig } from "@/data/site";
import { useReducedMotionPreference } from "@/lib/useMediaPreferences";

interface FormState {
  name: string;
  phone: string;
  branch: string;
  service: string;
  date: string;
  time: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
];

const STEPS = [
  { id: 1, shortTitle: "Service", mobileTitle: "Service", label: "01 · Service" },
  {
    id: 2,
    shortTitle: "Branch, Date & Time",
    mobileTitle: "Date & Studio",
    label: "02 · Branch, Date & Time",
  },
  {
    id: 3,
    shortTitle: "Name & Phone",
    mobileTitle: "Details",
    label: "03 · Name & Phone",
  },
] as const;

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const emptySubscribe = () => () => {};

export function BookingForm({
  initialService,
  initialBranch,
}: {
  initialService?: string;
  initialBranch?: string;
}) {
  const shouldReduceMotion = useReducedMotionPreference();
  const todayString = useSyncExternalStore(
    emptySubscribe,
    getTodayDateString,
    () => ""
  );

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState<1 | -1>(1);

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    branch:
      initialBranch && branches.some((b) => b.shortName === initialBranch)
        ? initialBranch
        : branches[0].shortName,
    service:
      initialService && bookingServiceOptions.includes(initialService)
        ? initialService
        : bookingServiceOptions[0],
    date: "",
    time: "11:00 AM",
  });

  const activeDate = form.date || todayString;

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    referenceId?: string;
    whatsappUrl?: string;
  } | null>(null);

  const validateStep = (targetStep: 1 | 2 | 3): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (targetStep === 1) {
      if (!form.service) {
        nextErrors.service = "Select a service.";
      }
      return nextErrors;
    }

    if (targetStep === 2) {
      if (!form.branch) {
        nextErrors.branch = "Select a Bangalore branch.";
      }
      if (!activeDate) {
        nextErrors.date = "Choose a preferred date.";
      }
      if (!form.time) {
        nextErrors.time = "Choose a preferred time.";
      }
      return nextErrors;
    }

    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    }
    return nextErrors;
  };

  const validateAllClient = (): FieldErrors => ({
    ...validateStep(1),
    ...validateStep(2),
    ...validateStep(3),
  });

  const goToStep = (nextStep: 1 | 2 | 3) => {
    if (nextStep === step) return;
    setStatusMessage(null);
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  };

  const handleNext = () => {
    setStatusMessage(null);
    const stepErrors = validateStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepErrors }));
      setStatusMessage({
        type: "error",
        text: "Please complete the highlighted fields before continuing.",
      });
      return;
    }
    setErrors({});
    if (step < 3) {
      setDirection(1);
      setStep((step + 1) as 2 | 3);
    }
  };

  const handleBack = () => {
    setStatusMessage(null);
    if (step > 1) {
      setDirection(-1);
      setStep((step - 1) as 1 | 2);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      handleNext();
      return;
    }

    setStatusMessage(null);
    const clientErrors = validateAllClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      if (clientErrors.service) goToStep(1);
      else if (clientErrors.branch || clientErrors.date || clientErrors.time)
        goToStep(2);

      setStatusMessage({
        type: "error",
        text: "Please check the highlighted fields before submitting.",
      });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, date: activeDate }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
          if (data.errors.service) goToStep(1);
          else if (data.errors.branch || data.errors.date || data.errors.time)
            goToStep(2);
        }
        setStatusMessage({
          type: "error",
          text:
            data.message ||
            "Could not submit your booking request. Please try again.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: data.message,
        referenceId: data.referenceId,
        whatsappUrl: data.whatsappUrl,
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your request. Please call 9620471719 directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const progressPercentage = (step / 3) * 100;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-logo-mauve/55 bg-ivory p-5 shadow-lg sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-logo-mauve/40 pb-4">
        <div>
          <h3 className="font-display text-2xl font-medium text-plum">
            Request an Appointment
          </h3>
          <p className="mt-1 text-[13px] text-plum">
            Open {siteConfig.hours} · Personalised consultation included with every visit
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-[4px] bg-blush px-3 py-1 text-[13px] font-semibold text-plum">
            Step {step} of 3
          </span>
          <CalendarCheck2
            className="h-5 w-5 text-mauve"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* 3-Step Progress Bar */}
      <div className="mt-5">
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-blush"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={3}
          aria-label={`Booking step ${step} of 3`}
        >
          <div
            data-booking-progress=""
            style={{
              width: `${progressPercentage}%`,
              transition: shouldReduceMotion
                ? "none"
                : "width 380ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="h-full rounded-full bg-gradient-to-r from-mauve to-logo-mauve"
          />
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {STEPS.map((s) => {
            const isActive = step === s.id;
            const isCompleted = step > s.id;
            const canJump = s.id <= step;

            return (
              <button
                key={s.id}
                type="button"
                disabled={!canJump}
                onClick={() => canJump && goToStep(s.id)}
                className={`flex items-center justify-center gap-1.5 rounded-[4px] border px-2 py-2 text-center text-[13px] font-semibold transition-colors sm:px-3 ${
                  isActive
                    ? "border-mauve bg-mauve text-ivory"
                    : isCompleted
                      ? "border-gold bg-white text-plum hover:border-mauve"
                      : "cursor-default border-logo-mauve/40 bg-white/60 text-plum/60"
                }`}
              >
                {isCompleted ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-mauve" aria-hidden="true" />
                ) : (
                  <span>0{s.id}</span>
                )}
                <span className="sm:hidden">{s.mobileTitle}</span>
                <span className="hidden truncate sm:inline">{s.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status Alert */}
      {statusMessage && (
        <div
          role={statusMessage.type === "error" ? "alert" : "status"}
          className={`mt-5 rounded-2xl border p-4 text-sm ${
            statusMessage.type === "success"
              ? "border-emerald-700/25 bg-emerald-50 text-emerald-950"
              : "border-rose-700/30 bg-rose-50 text-rose-950"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {statusMessage.type === "success" ? (
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-rose-700"
                aria-hidden="true"
              />
            )}
            <div className="space-y-2">
              <p className="font-medium">{statusMessage.text}</p>
              {statusMessage.whatsappUrl && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={statusMessage.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] bg-mauve px-4 py-2 text-[13px] font-semibold text-ivory transition-colors hover:bg-plum-soft"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5 text-ivory"
                      aria-hidden="true"
                    />
                    <span>Send Summary on WhatsApp</span>
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-plum underline underline-offset-4"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call {siteConfig.phone}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3-Step Sliding Body */}
      <div className="mt-6 overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={step}
            data-booking-step={step}
            custom={direction}
            initial={
              shouldReduceMotion
                ? false
                : { x: direction * 28, opacity: 1 }
            }
            animate={{ x: 0, opacity: 1 }}
            exit={
              shouldReduceMotion
                ? undefined
                : { x: -direction * 28, opacity: 1 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve"
                  >
                    Service *
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => {
                      setErrors((prev) => ({ ...prev, service: undefined }));
                      setForm({ ...form, service: e.target.value });
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className="mt-2 w-full rounded-[4px] border border-logo-mauve/70 bg-white px-4 py-3.5 text-base text-plum focus:border-mauve focus:outline-none"
                  >
                    {bookingServiceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-[13px] text-rose-700">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-gold bg-white p-4 text-sm text-plum">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve">
                    Selected Consultation
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-plum">
                    {form.service}
                  </p>
                  <p className="mt-1 text-[13px] text-plum">
                    Next step: choose your Bangalore studio branch, preferred
                    date, and time slot.
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-branch"
                    className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve"
                  >
                    Bangalore Branch *
                  </label>
                  <select
                    id="booking-branch"
                    name="branch"
                    value={form.branch}
                    onChange={(e) => {
                      setErrors((prev) => ({ ...prev, branch: undefined }));
                      setForm({ ...form, branch: e.target.value });
                    }}
                    aria-invalid={Boolean(errors.branch)}
                    className="mt-2 w-full rounded-[4px] border border-logo-mauve/70 bg-white px-4 py-3 text-base text-plum focus:border-mauve focus:outline-none"
                  >
                    {branches.map((b) => (
                      <option key={b.id} value={b.shortName}>
                        {b.shortName}
                      </option>
                    ))}
                  </select>
                  {errors.branch && (
                    <p className="mt-1.5 text-[13px] text-rose-700">
                      {errors.branch}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    min={todayString}
                    required
                    value={activeDate}
                    onChange={(e) => {
                      setErrors((prev) => ({ ...prev, date: undefined }));
                      setForm({ ...form, date: e.target.value });
                    }}
                    aria-invalid={Boolean(errors.date)}
                    className="mt-2 w-full rounded-[4px] border border-logo-mauve/70 bg-white px-4 py-3 text-base text-plum focus:border-mauve focus:outline-none"
                  />
                  {errors.date && (
                    <p className="mt-1.5 text-[13px] text-rose-700">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve"
                  >
                    Preferred Time *
                  </label>
                  <select
                    id="booking-time"
                    name="time"
                    value={form.time}
                    onChange={(e) => {
                      setErrors((prev) => ({ ...prev, time: undefined }));
                      setForm({ ...form, time: e.target.value });
                    }}
                    aria-invalid={Boolean(errors.time)}
                    className="mt-2 w-full rounded-[4px] border border-logo-mauve/70 bg-white px-4 py-3 text-base text-plum focus:border-mauve focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.time && (
                    <p className="mt-1.5 text-[13px] text-rose-700">
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-gold bg-white p-4 text-sm text-plum">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve">
                    Appointment Summary
                  </p>
                  <p className="mt-1 font-medium text-plum">
                    {form.service} · {form.branch}
                  </p>
                  <p className="mt-0.5 text-[13px]">
                    {activeDate} at {form.time}
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                        setForm({ ...form, name: e.target.value });
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 w-full rounded-[4px] border border-logo-mauve/70 bg-white px-4 py-3 text-base text-plum placeholder:text-plum/45 focus:border-mauve focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[13px] text-rose-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-mauve"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                        setForm({ ...form, phone: e.target.value });
                      }}
                      placeholder="e.g. 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-2 w-full rounded-[4px] border border-logo-mauve/70 bg-white px-4 py-3 text-base text-plum placeholder:text-plum/45 focus:border-mauve focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[13px] text-rose-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Step Controls & Direct WhatsApp */}
      <div className="mt-7 flex flex-col gap-3 border-t border-logo-mauve/40 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {step > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-logo-mauve bg-white px-5 text-base font-semibold text-plum transition-colors hover:bg-blush"
            >
              Back
            </button>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-[4px] bg-mauve px-7 text-base font-semibold tracking-[0.02em] text-ivory transition-colors hover:bg-plum-soft sm:flex-initial"
            >
              Continue Booking
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-[4px] bg-mauve px-7 text-base font-semibold tracking-[0.02em] text-ivory transition-colors hover:bg-plum-soft disabled:opacity-60 sm:flex-initial"
            >
              {submitting ? "Sending Request..." : "Book Your Appointment"}
            </button>
          )}
        </div>

        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-mauve/40 bg-white px-5 py-2.5 text-[13px] font-semibold text-mauve transition-colors hover:border-mauve hover:bg-blush"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp {siteConfig.whatsappNumber}</span>
        </a>
      </div>
    </form>
  );
}
