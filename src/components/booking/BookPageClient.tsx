"use client";

import { useSearchParams } from "next/navigation";
import { BookingForm } from "./BookingForm";

export function BookPageClient() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? undefined;
  const initialBranch = searchParams.get("branch") ?? undefined;

  return (
    <BookingForm
      key={`${initialService ?? ""}-${initialBranch ?? ""}`}
      initialService={initialService}
      initialBranch={initialBranch}
    />
  );
}
