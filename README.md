# Amartya Multi Super Speciality Hospital – website (Next.js)

Next.js 15 (App Router) · React 19 · TypeScript. All pages are pre-rendered at build time; no database needed yet.
Deploys as-is to Vercel or any Node host (`npm run build && npm start`).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Requires Node.js 18.18+ (20 LTS recommended).

## Where to edit content

All text, doctors, specialities, phone numbers and settings live in **`lib/data.ts`**:

| What | Where in `lib/data.ts` |
|---|---|
| Phones, WhatsApp, address, map, slider timing | `SITE` |
| 10 specialities (fixed order per brief §7) | `SPECIALITIES` |
| Doctors (order per brief §8, Dr. Tauseef Nissar last) | `DOCTORS` |
| Leadership cards | `LEADERS` |
| Facilities | `FACILITIES` |
| Centres of excellence slider | `CENTRES` |

Doctor photos: `public/assets/doctors/<photo>.jpg` (square, 420×420).
Logo: `public/assets/amartya-logo.png` – master artwork only, on white/ivory (brand guidelines).

## Pages

- `/` – home (hero slider, specialities, centres, find a doctor, leadership, facilities, appointment, contact)
- `/specialities/[slug]` – one page per speciality (generated from `SPECIALITIES`)
- `/doctors/[slug]` – one profile per doctor (generated from `DOCTORS`)

## Content rules (from the client brief)

- No count of specialities or founding doctors anywhere.
- Titles: “Co-founder & Director”.
- Diagnostics: laboratory, X-ray, ultrasound, CT. **No MRI.**
- No NABH, award, “first” or “best” claims. Jay Prabha Medanta MOU not published until wording is confirmed.

## Still needed from the client

- Hospital WhatsApp number (currently the main phone – `SITE.whatsapp`)
- OPD days and timings, visiting hours
- Domain and email (update `metadataBase` in `app/layout.tsx`)
- Doctors for Gastro Surgery, General & Laparoscopic Surgery, Orthopaedics, Nephrology
- Insurance / TPA list, health-check packages
- Privacy Policy, Terms, Disclaimer text

## Appointment form

Until a backend is connected, a submitted request opens in WhatsApp addressed to the hospital.
To store requests and email the front desk, add a route handler (e.g. `app/api/appointment/route.ts`)
and call it from `components/AppointmentForm.tsx`.
