import type { MetadataRoute } from "next";

/* Installable web app: "Add to Home Screen" opens full-screen like an app */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Amartya Multi Super Speciality Hospital",
    short_name: "Amartya",
    description: "Book appointments, find doctors and call 24×7 emergency – Amartya Hospital, Kankarbagh, Patna.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#5D1932",
    orientation: "portrait",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Book Appointment", url: "/#appointment" },
      { name: "Find a Doctor", url: "/#doctors" },
    ],
  };
}
