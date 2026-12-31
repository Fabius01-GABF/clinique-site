"use client";

import { useSearchParams } from "next/navigation";
import { AppointmentBooking } from "@/components/AppointmentBooking";

export function BookingClientWrapper() {
  const params = useSearchParams();
  const motif = params.get("motif") ?? undefined;
  return <AppointmentBooking preselectedMotif={motif} />;
}
