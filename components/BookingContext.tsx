"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/* Shared state so any "Book" / "View doctors" link can pre-fill the
   appointment form or filter the doctor finder. */
type Booking = {
  speciality: string;
  doctor: string;
  setBooking: (speciality?: string, doctor?: string) => void;
  filter: string;
  setFilter: (spec: string) => void;
  query: string;
  setQuery: (q: string) => void;
  centreRequest: { index: number; n: number };
  showCentre: (index: number) => void;
};

const Ctx = createContext<Booking | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [speciality, setSpeciality] = useState("");
  const [doctor, setDoctor] = useState("");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [centreRequest, setCentreRequest] = useState({ index: 0, n: 0 });

  const setBooking = useCallback((spec?: string, doc?: string) => {
    setSpeciality(spec ?? "");
    setDoctor(doc ?? "");
  }, []);
  const showCentre = useCallback((index: number) => setCentreRequest((r) => ({ index, n: r.n + 1 })), []);

  const value = useMemo(
    () => ({ speciality, doctor, setBooking, filter, setFilter, query, setQuery, centreRequest, showCentre }),
    [speciality, doctor, setBooking, filter, query, centreRequest, showCentre],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBooking() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
