import Hero from "@/components/Hero";
import QuickActions from "@/components/QuickActions";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Specialities from "@/components/Specialities";
import Centres from "@/components/Centres";
import DoctorFinder from "@/components/DoctorFinder";
import PatientsGuide from "@/components/PatientsGuide";
import AppointmentForm from "@/components/AppointmentForm";
import { Contact, CtaBand, Facilities, Leadership, Services } from "@/components/Sections";
import { Preloader, Reveal } from "@/components/Effects";

export default function Home() {
  return (
    <>
      <Preloader />
      <Hero />
      <QuickActions />
      <About />
      <Stats />
      <Specialities />
      <Centres />
      <DoctorFinder />
      <Leadership />
      <Facilities />
      <Services />
      <PatientsGuide />
      <AppointmentForm />
      <Contact />
      <CtaBand />
      <Reveal />
    </>
  );
}
