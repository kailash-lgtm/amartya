/* =========================================================
   Amartya Multi Super Speciality Hospital – site content
   Source: Website Content & Build Brief (Dec 2026), overview deck,
   Brand Guidelines 2026. Edit content here; components read from it.
   ========================================================= */

import type { IconId } from "@/components/Icon";

export const SITE = {
  name: "Amartya Multi Super Speciality Hospital",
  legal: "Amartya Medicare Pvt Ltd",
  promise: "Hope • Trust • Excellence",
  beds: 150,
  phone: "+919430400007",
  phoneLabel: "+91 94304 00007",
  phone2: "+919430400077",
  phone2Label: "+91 94304 00077",
  // TODO: hospital WhatsApp number still to be confirmed (brief §13).
  whatsapp: "919430400007",
  addressLines: ["616A, Daudbigha, Kankarbagh Main Road,", "Kumhrar, Patna, Bihar 800026"],
  address: "616A, Daudbigha, Kankarbagh Main Road, Kumhrar, Patna, Bihar 800026",
  locality: "Kankarbagh, Patna",
  mapsUrl: "https://maps.app.goo.gl/TEXzT9nXk9odgomE6",
  mapEmbed: "https://maps.google.com/maps?q=25.6007606,85.1775629&z=16&output=embed",
  geo: { lat: 25.6007606, lng: 85.1775629 },
  heroSlideMs: 4000,
  centreSlideMs: 5000,
};

/* Social profiles – TODO: paste the hospital's real page links (brief §13).
   Empty href = icon shown but link points to "#" until confirmed. */
export const SOCIAL: { id: IconId; name: string; href: string }[] = [
  { id: "facebook", name: "Facebook", href: "" },
  { id: "instagram", name: "Instagram", href: "" },
  { id: "youtube", name: "YouTube", href: "" },
  { id: "linkedin", name: "LinkedIn", href: "" },
];

export const whatsappLink =(text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export type Speciality = {
  slug: string;
  name: string;
  icon: IconId;
  tile: string;
  tagline: string;
  summary: string;
  services: string[];
};

/* Always in this order (brief §7) */
export const SPECIALITIES: Speciality[] = [
  {
    slug: "gastroenterology-hepatology",
    name: "Gastroenterology & Hepatology",
    icon: "liver",
    tile: "Endoscopy, colonoscopy, ERCP, variceal banding, FibroScan, liver and pancreas care",
    tagline: "Stomach, liver and pancreas care",
    summary: "Therapeutic endoscopy and colonoscopy, ERCP for bile duct stones and blockages, variceal banding, FibroScan and advanced liver and pancreas care.",
    services: ["Diagnostic and therapeutic endoscopy", "Colonoscopy", "ERCP for bile duct stones and blockages", "Variceal banding", "FibroScan liver assessment", "Pancreatitis, fatty liver, reflux, ulcers", "24×7 care for GI bleeding"],
  },
  {
    slug: "cardiology",
    name: "Cardiology",
    icon: "heart",
    tile: "Primary angioplasty, atherectomy, BMV, pacemaker, ICD and CRT, heart failure care",
    tagline: "Heart care, from diagnosis to device",
    summary: "Complex and primary angioplasty for heart attack, atherectomy for calcified arteries, BMV, pacemaker, ICD and CRT implants, heart failure care.",
    services: ["Radial angiography", "Primary angioplasty for heart attack", "Complex coronary interventions", "Atherectomy for calcified arteries", "BMV", "Pacemaker, ICD and CRT implants", "Heart failure and rhythm disorders", "Peripheral vascular disease, cardiac emergencies"],
  },
  {
    slug: "hematology-hemato-oncology-bmt",
    name: "Hematology, Hemato-Oncology & BMT",
    icon: "droplet",
    tile: "Leukaemia, lymphoma, myeloma, thalassaemia, chemotherapy, bone marrow transplant",
    tagline: "Blood disorders and blood cancers, treated in Patna",
    summary: "Leukaemia, lymphoma and myeloma, thalassaemia and aplastic anaemia, chemotherapy, autologous and allogeneic bone marrow transplant.",
    services: ["Thalassaemia and sickle cell disease", "Aplastic anaemia", "Low platelets and bleeding disorders", "Leukaemia, lymphoma, myeloma", "MDS", "Autologous and allogeneic transplant", "HEPA-filtered isolation rooms", "Stem cell collection by apheresis", "Day-care chemotherapy"],
  },
  {
    slug: "neurology",
    name: "Neurology",
    icon: "brain",
    tile: "Stroke, epilepsy, Parkinson’s, headache, neuropathy, EEG, EMG and NCS",
    tagline: "Care for the brain, nerves and muscles",
    summary: "Acute stroke care, epilepsy, Parkinson’s and movement disorders, headache, neuropathy, with EEG, EMG and nerve conduction studies.",
    services: ["Stroke and paralysis", "Epilepsy and seizures", "Headache and migraine", "Parkinson’s and movement disorders", "Multiple sclerosis", "Neuropathy and muscle disease", "Memory problems and vertigo", "Tests: EEG, EMG, nerve conduction studies, CT scan"],
  },
  {
    slug: "anesthesia-critical-care",
    name: "Anesthesia & Critical Care",
    icon: "monitor",
    tile: "Ventilator-ready ICU, sepsis and multi-organ support, safe anaesthesia",
    tagline: "Safe surgery and round-the-clock intensive care",
    summary: "Ventilator-ready ICU, sepsis and multi-organ support, safe anaesthesia for cardiac, endoscopic and surgical procedures.",
    services: ["General, spinal and regional anaesthesia", "Anaesthesia for cath lab, endoscopy and surgery", "Pain management after surgery", "Ventilator-ready ICU beds", "Cardiac care unit beside the cath lab", "Sepsis, trauma and post-operative care", "Round-the-clock monitoring"],
  },
  {
    slug: "general-laparoscopic-surgery",
    name: "General & Laparoscopic Surgery",
    icon: "scissors",
    tile: "Keyhole surgery for gallbladder, hernia and appendix, GI and emergency surgery",
    tagline: "Keyhole surgery, faster recovery",
    summary: "Keyhole surgery for gallbladder, hernia and appendix, GI and emergency surgery, with less pain and faster recovery.",
    services: ["Gallbladder stones", "Hernia and appendix", "GI and emergency surgery", "Keyhole (laparoscopic) surgery"],
  },
  {
    slug: "gastro-surgery",
    name: "Gastro Surgery",
    icon: "stomach",
    tile: "Stomach, intestine, liver, gallbladder and pancreas surgery",
    tagline: "Surgery of the digestive system",
    summary: "Surgery of the stomach, intestines, liver, gallbladder and pancreas, including laparoscopic GI procedures.",
    services: ["Stomach and intestine surgery", "Liver, gallbladder and pancreas surgery", "Laparoscopic GI procedures"],
  },
  {
    slug: "orthopaedics-joint-replacement",
    name: "Orthopaedics & Joint Replacement",
    icon: "bone",
    tile: "Knee and hip replacement, fractures and trauma, arthroscopy, sports injuries",
    tagline: "Bones, joints and injuries",
    summary: "Total knee and hip replacement, fracture fixation and trauma care, arthroscopy and sports injury treatment.",
    services: ["Fractures and trauma", "Knee and hip replacement", "Arthroscopy", "Spine and sports injuries"],
  },
  {
    slug: "nephrology",
    name: "Nephrology",
    icon: "kidney",
    tile: "Chronic and acute kidney disease, dialysis support, electrolyte disorders",
    tagline: "Kidney care",
    summary: "Chronic and acute kidney disease, dialysis support, kidney-related high blood pressure and electrolyte disorders.",
    services: ["Chronic and acute kidney disease", "Dialysis support", "Kidney-related high blood pressure", "Electrolyte problems"],
  },
  {
    slug: "internal-medicine",
    name: "Internal Medicine",
    icon: "stetho",
    tile: "Fevers, diabetes, BP, thyroid, lifestyle disorders and health check-ups",
    tagline: "Everyday medicine, managed by experts",
    summary: "Fevers and infections, diabetes, blood pressure, thyroid and lifestyle disorders, with preventive health check-ups.",
    services: ["Fevers and infections", "Diabetes and long-term diabetes care", "Blood pressure, thyroid and lifestyle disorders", "Health check-up packages", "Early screening for heart, liver and kidney disease", "Diet and lifestyle guidance", "Referral to the right specialist under one roof"],
  },
];

export type Doctor = {
  slug: string;
  name: string;
  photo: string;
  spec: string;
  qual: string;
  role: string;
  focus: string;
};

/* Order of brief §8 – grouped by speciality order, Dr. Tauseef Nissar last */
export const DOCTORS: Doctor[] = [
  { slug: "dr-sanjeev-kumar-thakur", name: "Dr. Sanjeev Kumar Thakur", photo: "sthakur", spec: "Gastroenterology & Hepatology", qual: "MBBS, MD (General Medicine), DM (Gastroenterology)", role: "Chairman & Co-founder", focus: "Liver care, FibroScan, diagnostic and therapeutic endoscopy" },
  { slug: "dr-ameet-kumar-banka", name: "Dr. Ameet Kumar Banka", photo: "ameet", spec: "Gastroenterology & Hepatology", qual: "MBBS, MD (General Medicine), DM (Gastroenterology) · G.B. Pant Hospital, New Delhi", role: "Co-founder & Director", focus: "Pancreatitis, fatty liver, reflux, ulcers, GI bleeding, ERCP" },
  { slug: "dr-sanjeev-kumar", name: "Dr. Sanjeev Kumar", photo: "sverma", spec: "Gastroenterology & Hepatology", qual: "MD (Internal Medicine)", role: "Co-founder & Director", focus: "Digestive and liver disorders" },
  { slug: "dr-vikas-singh", name: "Dr. Vikas Singh", photo: "vikas", spec: "Cardiology", qual: "MBBS, MD, DM, FACC, FSCAI, FAPSIC, FCSI, FICP, FACR (London), FICCMD", role: "Co-founder & Director", focus: "Complex coronary interventions, atherectomy, heart failure and rhythm disorders" },
  { slug: "dr-abhinav-bhagat", name: "Dr. Abhinav Bhagat", photo: "abhinav", spec: "Cardiology", qual: "MD, DrNB (Cardiology), FSCAI, FACC, FESC", role: "Co-founder & Director", focus: "Radial angiography, primary angioplasty, BMV, ICD and CRT" },
  { slug: "dr-rajiv-krishna", name: "Dr. Rajiv Krishna", photo: "rajiv", spec: "Cardiology", qual: "MBBS, MD (General Medicine), DNB (Cardiology), FACC, FESC", role: "Co-founder & Director", focus: "Coronary artery disease, peripheral vascular disease, cardiac emergencies" },
  { slug: "dr-avinash-kumar-singh", name: "Dr. Avinash Kumar Singh", photo: "avinash", spec: "Hematology, Hemato-Oncology & BMT", qual: "MBBS, MD (General Medicine), DM (Clinical Haematology) · AIIMS, New Delhi", role: "Co-founder & Director", focus: "Blood cancers, aplastic anaemia, thalassaemia, MDS; autologous and allogeneic BMT" },
  { slug: "dr-anwar-alam", name: "Dr. Anwar Alam", photo: "anwar", spec: "Neurology", qual: "MBBS, MD (General Medicine), DM (Neurology)", role: "Co-founder & Director", focus: "Epilepsy, migraine, stroke, Parkinson’s disease, multiple sclerosis" },
  { slug: "dr-nitish-kumar", name: "Dr. Nitish Kumar", photo: "neuro", spec: "Neurology", qual: "MBBS, MD, DM (Neurology) · KEM Hospital, Mumbai · NIMHANS, Bengaluru", role: "Co-founder & Director", focus: "Movement disorders, neuromuscular disease, stroke, headache, spine-related nerve problems" },
  { slug: "dr-dhananjay-suman", name: "Dr. Dhananjay Suman", photo: "dhananjay", spec: "Anesthesia & Critical Care", qual: "MBBS, MD (Anesthesia)", role: "Co-founder & Director", focus: "Anaesthesia for surgery and procedures, ICU and critical care" },
  { slug: "dr-kawaljit-singh-gandhi", name: "Dr. Kawaljit Singh Gandhi", photo: "kawaljit", spec: "Internal Medicine", qual: "MBBS, PGDHHM · Patna University", role: "Co-founder & Medical Director", focus: "General medicine and long-term diabetes care" },
  { slug: "dr-tauseef-nissar", name: "Dr. Tauseef Nissar", photo: "tauseef", spec: "Cardiology", qual: "MBBS, PGDCCP (NI), MBA (Hospital Management)", role: "Co-founder & Medical Superintendent", focus: "Clinical Cardio Physician · Ex. AIIMS & RML, New Delhi · Ex. PARAS HMRI, Patna" },
];

export const LEADERS = [
  { name: "Mr. Vipul Tiwary", role: "Founder & Managing Director", photo: "vipul", main: true },
  { name: "Dr. Sanjeev Kumar Thakur", role: "Chairman & Co-founder", photo: "sthakur" },
  { name: "Dr. Kawaljit Singh Gandhi", role: "Co-founder & Medical Director", photo: "kawaljit" },
  { name: "Dr. Tauseef Nissar", role: "Co-founder & Medical Superintendent", photo: "tauseef" },
];

export const VALUES = [
  { name: "Hope", line: "Confidence for every patient and family." },
  { name: "Trust", line: "Honest, transparent and ethical practice." },
  { name: "Excellence", line: "The best possible clinical outcomes." },
  { name: "Compassion", line: "Dignity and respect for every patient." },
  { name: "Accountability", line: "Every commitment honoured." },
  { name: "Accessibility", line: "Quality care, affordable for all." },
];

export const FACILITIES: { icon: IconId; name: string; line: string }[] = [
  { icon: "heart", name: "Cath Lab", line: "Angiography, angioplasty, BMV and device implants" },
  { icon: "scan-search", name: "Endoscopy & ERCP", line: "Procedure suite with a recovery bay" },
  { icon: "shield", name: "BMT Unit", line: "HEPA-filtered isolation rooms" },
  { icon: "monitor", name: "Critical Care ICU", line: "Ventilator-ready critical care beds" },
  { icon: "siren", name: "24×7 Emergency", line: "Ambulance bay and resuscitation" },
  { icon: "pulse", name: "CCU", line: "Monitored beds beside the cath lab" },
  { icon: "scissors", name: "Operation Theatres", line: "With pre-op and recovery areas" },
  { icon: "stetho", name: "OPD", line: "A chamber for every consultant" },
  { icon: "chair", name: "Day Care", line: "Chemotherapy and short stays" },
  { icon: "bed", name: "Wards", line: "Private rooms and general wards" },
  { icon: "microscope", name: "Diagnostics", line: "Laboratory, X-ray, ultrasound, CT" },
  { icon: "pill", name: "Pharmacy", line: "Open 24×7" },
];

/* Line-art for the large animated illustrations (24px grid) */
export const ART = {
  heart: { paths: ["M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"], accent: "M3.2 12h6.3l.5-1 2 4.5 2-7 1.5 3.5h5.3" },
  liver: { paths: ["M3 9c0-3 3-5 7-5 6 0 11 1.5 11 5 0 5-6 10-11 11-3 .6-4-2-4-4-1.5-.5-3-3-3-7Z"], accent: "M12 9c1 2 3 3 5 3" },
  droplet: { paths: ["M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"], accent: "M8.5 15a3.5 3.5 0 0 0 3.5 3.5" },
  brain: { paths: ["M12 5a3 3 0 1 0-6 .1 4 4 0 0 0-2.5 5.8 4 4 0 0 0 .5 6.6A4 4 0 1 0 12 18Z", "M12 5a3 3 0 1 1 6 .1 4 4 0 0 1 2.5 5.8 4 4 0 0 1-.5 6.6A4 4 0 1 1 12 18Z"], accent: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" },
};
export type ArtId = keyof typeof ART;

export const CENTRES: { name: string; spec: string; tag: string; art: ArtId; points: string[] }[] = [
  { name: "Gastroenterology & Hepatology", spec: "Gastroenterology & Hepatology", tag: "Stomach, liver and pancreas care", art: "liver", points: ["Diagnostic and therapeutic endoscopy, colonoscopy", "ERCP for bile duct stones and blockages", "FibroScan liver assessment and 24×7 care for GI bleeding"] },
  { name: "Cardiology", spec: "Cardiology", tag: "Heart care, from diagnosis to device", art: "heart", points: ["Radial angiography and primary angioplasty for heart attack", "Complex coronary interventions and atherectomy", "BMV, pacemaker, ICD and CRT implants"] },
  { name: "Hemato-Oncology & BMT", spec: "Hematology, Hemato-Oncology & BMT", tag: "Blood disorders and blood cancers, treated in Patna", art: "droplet", points: ["Leukaemia, lymphoma, myeloma and MDS", "Thalassaemia, aplastic anaemia and bleeding disorders", "Autologous and allogeneic transplant in HEPA-filtered rooms"] },
  { name: "Neurology", spec: "Neurology", tag: "Care for the brain, nerves and muscles", art: "brain", points: ["Acute stroke care, epilepsy and seizures", "Parkinson’s, movement disorders and multiple sclerosis", "EEG, EMG, nerve conduction studies and CT"] },
];

export const doctorsFor = (spec: string) => DOCTORS.filter((d) => d.spec === spec);
export const specialityByName = (name: string) => SPECIALITIES.find((s) => s.name === name);
