"use client";

import { useState, type FormEvent } from "react";
import { DOCTORS, SITE, SPECIALITIES, whatsappLink } from "@/lib/data";
import { useBooking } from "./BookingContext";

/* Book appointment / request a call back (brief §10).
   Until a backend is connected (front-desk email + alert + admin list),
   the request opens in WhatsApp addressed to the hospital. */
export default function AppointmentForm() {
  const { speciality, doctor, setBooking } = useBooking();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean; consent?: boolean }>({});
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  const doctors = DOCTORS.filter((d) => !speciality || d.spec === speciality);
  const today = new Date().toISOString().split("T")[0];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = {
      name: name.trim().length < 2,
      phone: !/^[6-9]\d{9}$/.test(phone),
      consent: !consent,
    };
    setErrors(errs);
    if (errs.name || errs.phone || errs.consent) {
      setNote({ ok: false, text: "Please enter your full name, a valid 10-digit mobile number and tick the consent box." });
      return;
    }
    const lines = [
      "Appointment / call-back request – Amartya Hospital",
      `Name: ${name.trim()}`,
      `Mobile: ${phone}`,
      speciality && `Speciality: ${speciality}`,
      doctor && `Preferred doctor: ${doctor}`,
      date && `Preferred date: ${date}`,
      message.trim() && `Message: ${message.trim()}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
    setNote({ ok: true, text: "Thank you. Our team will call you to confirm." });
    setName(""); setPhone(""); setDate(""); setMessage(""); setConsent(false);
    setBooking();
  };

  return (
    <section className="section appointment" id="appointment">
      <div className="container appt-grid">
        <div className="appt-copy">
          <p className="eyebrow eyebrow-light">Book Appointment · Request a Call Back</p>
          <h2 className="h-display light">
            Our team will call you <br />
            <strong>to confirm.</strong>
          </h2>
          <p className="light-text">
            Share a few details and our patient care team will get in touch to fix a convenient time with the right specialist.
          </p>
          <div className="appt-emergency">
            <span className="pulse-dot" aria-hidden="true" />
            <div>
              <strong>Medical emergency?</strong>
              <span>
                Don’t wait – call <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a> or{" "}
                <a href={`tel:${SITE.phone2}`}>{SITE.phone2Label}</a> (24×7)
              </span>
            </div>
          </div>
        </div>

        <form className="appt-form" onSubmit={submit} noValidate>
          <div className={`field${errors.name ? " invalid" : ""}`}>
            <label htmlFor="f-name">Full name <span className="req">*</span></label>
            <input id="f-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="field-row">
            <div className={`field${errors.phone ? " invalid" : ""}`}>
              <label htmlFor="f-phone">Mobile number <span className="req">*</span></label>
              <input
                id="f-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="10-digit mobile"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="f-date">Preferred date</label>
              <input id="f-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="f-spec">Speciality</label>
              <select id="f-spec" value={speciality} onChange={(e) => setBooking(e.target.value)}>
                <option value="">Select speciality</option>
                {SPECIALITIES.map((s) => <option key={s.slug}>{s.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-doc">Preferred doctor <span className="opt">(optional)</span></label>
              <select id="f-doc" value={doctor} onChange={(e) => setBooking(speciality, e.target.value)}>
                <option value="">{doctors.length ? "Any doctor" : "Our team will suggest a doctor"}</option>
                {doctors.map((d) => <option key={d.slug}>{d.name}</option>)}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-msg">Message <span className="opt">(optional)</span></label>
            <textarea
              id="f-msg"
              rows={3}
              placeholder="Please do not share detailed medical records here."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <label className={`consent${errors.consent ? " invalid" : ""}`}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
            <span>I agree to be contacted by Amartya Hospital about this request.</span>
          </label>
          <button type="submit" className="btn btn-gold btn-block">Request Appointment</button>
          <p className={`form-note${note ? (note.ok ? " ok" : " err") : ""}`} role="status" aria-live="polite">
            {note?.text}
          </p>
        </form>
      </div>
    </section>
  );
}
