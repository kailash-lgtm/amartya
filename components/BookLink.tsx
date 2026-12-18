"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useBooking } from "./BookingContext";

/* Link to the appointment form that pre-selects speciality / doctor.
   Booking state lives in the root layout, so it survives navigation
   from /specialities/* and /doctors/* back to the home page. */
export default function BookLink({
  speciality,
  doctor,
  className,
  children,
}: {
  speciality?: string;
  doctor?: string;
  className?: string;
  children: ReactNode;
}) {
  const { setBooking } = useBooking();
  return (
    <Link href="/#appointment" className={className} onClick={() => setBooking(speciality, doctor)}>
      {children}
    </Link>
  );
}
