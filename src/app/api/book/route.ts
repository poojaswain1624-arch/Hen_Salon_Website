import { NextResponse } from "next/server";
import { branches } from "@/data/branches";
import { bookingServiceOptions, } from "@/data/services";
import { siteConfig } from "@/data/site";

export interface BookingPayload {
  name: string;
  phone: string;
  branch: string;
  service: string;
  date: string;
  time: string;
}

const VALID_BRANCHES = new Set(branches.map((b) => b.shortName));
const VALID_SERVICES = new Set(bookingServiceOptions);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<BookingPayload>;
    const errors: Partial<Record<keyof BookingPayload, string>> = {};

    const name = (body.name ?? "").trim();
    const rawPhone = (body.phone ?? "").trim();
    const digits = rawPhone.replace(/\D/g, "");
    const branch = (body.branch ?? "").trim();
    const service = (body.service ?? "").trim();
    const date = (body.date ?? "").trim();
    const time = (body.time ?? "").trim();

    if (name.length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }

    if (digits.length < 10 || digits.length > 13) {
      errors.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (!branch || !VALID_BRANCHES.has(branch)) {
      errors.branch = "Please select one of our Bangalore branches.";
    }

    if (!service || !VALID_SERVICES.has(service)) {
      errors.service = "Please choose a service or consultation.";
    }

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      errors.date = "Please choose a preferred appointment date.";
    } else {
      const selected = new Date(`${date}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(selected.getTime()) || selected < today) {
        errors.date = "Appointment date cannot be in the past.";
      }
    }

    if (!time) {
      errors.time = "Please select a time slot between 10 am and 8 pm.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields below.",
          errors,
        },
        { status: 400 }
      );
    }

    const referenceId = `HEN-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    // Forward to optional webhook if configured in environment
    const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          name,
          phone: rawPhone,
          branch,
          service,
          date,
          time,
          submittedAt: new Date().toISOString(),
        }),
      });
    }

    const whatsappMessage = encodeURIComponent(
      `Hello HEN Salon, I submitted an appointment request (${referenceId}):\nName: ${name}\nPhone: ${rawPhone}\nBranch: ${branch}\nService: ${service}\nDate: ${date}\nTime: ${time}`
    );

    return NextResponse.json({
      ok: true,
      referenceId,
      message: `Thank you, ${name}. Your appointment request (${referenceId}) for ${service} at ${branch} on ${date} at ${time} has been recorded.`,
      whatsappUrl: `https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessage}`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not process your request right now. Please call 9620471719 or try again.",
      },
      { status: 500 }
    );
  }
}
