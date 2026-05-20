"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [searchLocation, setSearchLocation] = useState("Pune, MH");
  const [searchQuery, setSearchQuery] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const faqs = [
    {
      question: "How do I book an appointment?",
      answer:
        "You can book directly using our online booking form below, or call our clinic desk. Same-day appointments are often available for urgent concerns, and we'll confirm your slot within the hour.",
    },
    {
      question: "Do you accept major health insurance plans?",
      answer:
        "Yes, Apollo Clinic Pune works with leading insurance providers in India. Please bring your insurance card on your first visit, or call us to pre-verify your policy's coverage.",
    },
    {
      question: "How do I receive my diagnostic or lab test results?",
      answer:
        "All lab reports and test results are securely uploaded to our online Patient Portal within 24-48 hours. You will receive an SMS and email notification once they are ready to view.",
    },
    {
      question: "Can I choose to see the same doctor for follow-ups?",
      answer:
        "Absolutely. We encourage continuity of care. You can select your preferred primary physician or specialist when booking your appointments.",
    },
    {
      question: "What should I do in case of a medical emergency?",
      answer:
        "For immediate, life-threatening emergencies, please call our 24/7 emergency hotline at +91 98765 43210 or visit the nearest emergency care department.",
    },
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
    }, 4000);
  };

  return (
    <>
      <Navbar />

      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center pt-20 pb-24 px-6 md:px-margin-desktop overflow-hidden bg-surface-container-low">
          {/* Full-bleed background image with Next.js Image component */}
          <div className="absolute inset-0 z-0">
            <Image
              alt="Apollo Clinic Pune modern medical hallway representing clinical excellence"
              className="object-cover"
              src="/hero.jpg"
              fill
              priority
              sizes="100vw"
            />
            {/* Ambient overlay to ensure contrast and readability of the form and text */}
            {/* <div className="absolute inset-0 bg-gradient-to-r from-surface-container-low/95 via-surface-container-low/80 to-transparent"></div> */}
          </div>

          <div className="max-w-container-max mx-auto relative z-10 w-full">
            {/* Left Content */}
            <div className="flex flex-col items-start max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-3 py-1.5 rounded-full text-xs font-semibold text-primary mb-6 border border-outline-variant/30 shadow-sm">
                <span className="bg-primary text-on-primary px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                  Trusted
                </span>
                Best Medical Service in Pune
              </div>
              <h1 className="text-display-xl text-white font-normal leading-tight mb-8">
                Healthcare that <br />
                listens to you
              </h1>

              <div className="flex gap-4 mb-12">
                <Link
                  href="/contact"
                  className="bg-primary text-on-primary px-8 py-3.5 rounded-full font-bold hover:bg-primary-container hover:shadow-md transition duration-200 active:scale-95"
                >
                  Book now
                </Link>
                <Link
                  href="/about"
                  className="bg-white text-secondary border border-outline-variant px-8 py-3.5 rounded-full font-bold hover:bg-surface-container-low transition duration-200"
                >
                  Learn more
                </Link>
              </div>

              {/* Search Card */}
              <div className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-level-3 border border-outline-variant/20 w-full max-w-xl">
                <p className="text-sm font-bold text-on-surface mb-4">
                  Find Doctor
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Location Selector */}
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-primary">
                      <span className="material-symbols-outlined text-[20px]">
                        location_on
                      </span>
                    </span>
                    <select
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-none rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary text-on-surface"
                    >
                      <option value="Pune, MH">Pune, MH</option>
                      <option value="Aundh, Pune">Aundh, Pune</option>
                      <option value="Koregaon Park, Pune">Koregaon Park</option>
                      <option value="Baner, Pune">Baner, Pune</option>
                    </select>
                  </div>
                  {/* Query Input */}
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-outline">
                      <span className="material-symbols-outlined text-[20px]">
                        search
                      </span>
                    </span>
                    <input
                      type="text"
                      placeholder="Search doctors, disease..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-none rounded-lg text-sm focus:ring-2 focus:ring-primary text-on-surface placeholder-on-surface-variant/60"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-bold text-outline uppercase tracking-widest mb-3">
                    Quick Search
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Cardiology",
                      "Neurology",
                      "Pediatrics",
                      "General Medicine",
                    ].map((spec) => (
                      <button
                        key={spec}
                        onClick={() => setSearchQuery(spec)}
                        className="px-3 py-1 bg-surface-container-low hover:bg-primary-fixed hover:text-on-primary-fixed rounded text-xs text-secondary font-medium transition cursor-pointer"
                      >
                        {spec}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-16 bg-white px-6 md:px-margin-desktop text-center border-b border-outline-variant/20">
          <p className="text-secondary font-bold text-xs uppercase tracking-wider mb-10">
            Trusted by Leading Insurance Providers &amp; Organizations
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16  transition duration-500">
            <div className="flex items-center gap-2 font-bold text-xl text-indigo-900">
              <span className="text-primary">*</span>Tata AIG
            </div>
            <div className="flex items-center gap-2 font-bold text-xl text-primary">
              <span>+</span>digihealth
            </div>
            <div className="flex items-center gap-2 font-bold text-xl text-primary-container">
              <span>B</span>Bajaj Healthcare
            </div>
            <div className="flex items-center gap-2 font-bold text-xl text-slate-800">
              <span>LIC</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-xl text-accent">
              <span>Star</span>Star Health
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-white px-6 md:px-margin-desktop">
          <div className="max-w-container-max mx-auto text-center mb-16">
            <h2 className="text-display-lg text-primary mb-4">
              Comprehensive Medical Services
            </h2>
            <p className="text-secondary max-w-2xl mx-auto font-body-md text-body-md">
              We offer a wide range of medical specialties to ensure you receive
              the best care possible under one roof.
            </p>
          </div>

          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* General Practice */}
            <Link
              href="/services"
              className="p-8 rounded-2xl border border-outline-variant/30 hover:shadow-level-2 transition duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition">
                  <span className="material-symbols-outlined text-2xl">
                    medical_services
                  </span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-3 font-semibold group-hover:text-primary transition">
                  General Practice
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  Comprehensive care for you and your family, including checkups
                  and health screenings.
                </p>
              </div>
              <span className="text-primary font-bold text-xs mt-6 flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more{" "}
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Cardiology */}
            <Link
              href="/services"
              className="p-8 rounded-2xl border border-outline-variant/30 hover:shadow-level-2 transition duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition">
                  <span className="material-symbols-outlined text-2xl">
                    monitor_heart
                  </span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-3 font-semibold group-hover:text-primary transition">
                  Cardiology
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  Expert heart care with state-of-the-art diagnostics and
                  patient-tailored treatment plans.
                </p>
              </div>
              <span className="text-primary font-bold text-xs mt-6 flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more{" "}
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Pediatrics */}
            <Link
              href="/services"
              className="p-8 rounded-2xl border border-outline-variant/30 hover:shadow-level-2 transition duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-6 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition">
                  <span className="material-symbols-outlined text-2xl">
                    child_care
                  </span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-3 font-semibold group-hover:text-primary transition">
                  Pediatrics
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  Compassionate, gentle healthcare for infants, children, and
                  growing adolescents.
                </p>
              </div>
              <span className="text-primary font-bold text-xs mt-6 flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more{" "}
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Neurology */}
            <Link
              href="/services"
              className="p-8 rounded-2xl border border-outline-variant/30 hover:shadow-level-2 transition duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition">
                  <span className="material-symbols-outlined text-2xl">
                    psychology
                  </span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-3 font-semibold group-hover:text-primary transition">
                  Neurology
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  Advanced neurological diagnostics and specialist treatments
                  for nervous system conditions.
                </p>
              </div>
              <span className="text-primary font-bold text-xs mt-6 flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more{" "}
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Ophthalmology */}
            <Link
              href="/services"
              className="p-8 rounded-2xl border border-outline-variant/30 hover:shadow-level-2 transition duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition">
                  <span className="material-symbols-outlined text-2xl">
                    visibility
                  </span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-3 font-semibold group-hover:text-primary transition">
                  Ophthalmology
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  Complete eye care services, from vision testing to surgical
                  ophthalmology.
                </p>
              </div>
              <span className="text-primary font-bold text-xs mt-6 flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more{" "}
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Diagnostics */}
            <Link
              href="/services"
              className="p-8 rounded-2xl border border-outline-variant/30 hover:shadow-level-2 transition duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition">
                  <span className="material-symbols-outlined text-2xl">
                    biotech
                  </span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-3 font-semibold group-hover:text-primary transition">
                  Diagnostics
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  High-precision laboratory testing, MRI/X-Ray services, and
                  ultrasound scans.
                </p>
              </div>
              <span className="text-primary font-bold text-xs mt-6 flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more{" "}
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </span>
            </Link>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-24 bg-surface-container-low px-6 md:px-margin-desktop">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-display-lg text-primary mb-6">
                Why Choose Apollo Clinic Pune?
              </h2>
              <p className="text-secondary mb-10 leading-relaxed font-body-lg text-body-lg">
                We combine advanced medical technology with a compassionate,
                human-centered approach to healthcare, ensuring you feel
                reassured at every step.
              </p>
              <div className="space-y-6">
                {/* 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      verified
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">
                      Certified Specialists
                    </h4>
                    <p className="text-sm text-secondary">
                      Our medical team includes highly experienced,
                      board-certified physicians.
                    </p>
                  </div>
                </div>
                {/* 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      schedule
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">
                      Minimal Wait Times
                    </h4>
                    <p className="text-sm text-secondary">
                      We value your time. Our workflow scheduler gets you to
                      your doctor promptly.
                    </p>
                  </div>
                </div>
                {/* 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      healing
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">
                      Personalized Care
                    </h4>
                    <p className="text-sm text-secondary">
                      We customize health diagnostics and treatments to fit your
                      biology and history.
                    </p>
                  </div>
                </div>
                {/* 4 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      volunteer_activism
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">
                      Patient-First Approach
                    </h4>
                    <p className="text-sm text-secondary">
                      Your physical comfort and mental peace are our highest
                      priorities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Visual Column */}
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-level-2">
              <Image
                alt="Apollo Clinic Medical Team collaborating"
                className="object-cover"
                src="/whychoseus.jpg"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
              />
            </div>
          </div>
        </section>

        {/* Our Doctors Section */}
        <section className="py-24 bg-white px-6 md:px-margin-desktop">
          <div className="max-w-container-max mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <h2 className="text-display-lg text-primary mb-2">Our Doctors</h2>
              <p className="text-secondary font-body-md">
                Experienced physicians dedicated to your health and wellbeing.
              </p>
            </div>
            <Link
              href="/doctors"
              className="border border-primary text-primary px-6 py-2.5 rounded-full font-label-md hover:bg-primary/5 transition-all text-center"
            >
              View All Doctors
            </Link>
          </div>

          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Doctor 1 */}
            <div className="group cursor-pointer">
              <div className="rounded-2xl overflow-hidden mb-6 bg-surface-container-low aspect-[4/5] relative">
                <Image
                  alt="Dr. Sameer Deshmukh"
                  className="object-cover transition duration-500"
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=380&auto=format&fit=crop"
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                />
              </div>
              <h4 className="text-xl font-bold text-on-surface">
                Dr. Sameer Deshmukh
              </h4>
              <p className="text-secondary text-sm mb-4">
                General practitioner
              </p>
              <div className="flex gap-4 text-outline">
                <a href="#" className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    alternate_email
                  </span>
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    link
                  </span>
                </a>
              </div>
            </div>

            {/* Doctor 2 */}
            <div className="group cursor-pointer">
              <div className="rounded-2xl overflow-hidden mb-6 bg-surface-container-low aspect-[4/5] relative">
                <Image
                  alt="Dr. Priya Kulkarni"
                  className="object-cover transition duration-500"
                  src="https://plus.unsplash.com/premium_photo-1661766718556-13c2efac1388?q=80&w=380&auto=format&fit=crop"
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                />
              </div>
              <h4 className="text-xl font-bold text-on-surface">
                Dr. Priya Kulkarni
              </h4>
              <p className="text-secondary text-sm mb-4">
                Diagnostic specialist
              </p>
              <div className="flex gap-4 text-outline">
                <a href="#" className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    alternate_email
                  </span>
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    link
                  </span>
                </a>
              </div>
            </div>

            {/* Doctor 3 */}
            <div className="group cursor-pointer">
              <div className="rounded-2xl overflow-hidden mb-6 bg-surface-container-low aspect-[4/5] relative">
                <Image
                  alt="Dr. Anjali Sharma"
                  className="object-cover grayscale group-hover:grayscale-0 transition duration-500"
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=380&auto=format&fit=crop"
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                />
              </div>
              <h4 className="text-xl font-bold text-on-surface">
                Dr. Anjali Sharma
              </h4>
              <p className="text-secondary text-sm mb-4">Family medicine</p>
              <div className="flex gap-4 text-outline">
                <a href="#" className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    alternate_email
                  </span>
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    link
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Patient Stories Section */}
        <section className="py-24 bg-surface-container-low px-6 md:px-margin-desktop">
          <div className="max-w-container-max mx-auto text-center mb-16">
            <h2 className="text-display-lg text-primary mb-4">
              Patient Stories
            </h2>
            <p className="text-secondary mb-6">
              Real experiences from people who trust us with their health.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white px-4 py-2 rounded-full border border-outline-variant/30 shadow-sm">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span className="text-sm font-semibold text-on-surface">
                Google Verified Reviews
              </span>
              <div className="flex text-amber-400">
                <span className="material-symbols-outlined  text-[18px]">
                  star
                </span>
                <span className="material-symbols-outlined text-[18px]">
                  star
                </span>
                <span className="material-symbols-outlined text-[18px]">
                  star
                </span>
                <span className="material-symbols-outlined text-[18px]">
                  star
                </span>
                <span className="material-symbols-outlined text-[18px]">
                  star
                </span>
              </div>
              <span className="text-sm font-bold text-on-surface ml-1">
                5.0
              </span>
            </div>
          </div>

          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-level-1 border border-outline-variant/20 flex flex-col justify-between relative">
              <div className="absolute top-8 right-8">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <div>
                <div className="text-primary-container mb-6 text-5xl opacity-40 font-serif leading-none">“</div>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-8 italic">
                  &quot;The level of care I received at Apollo Clinic Pune was exceptional. Dr. Sameer took the time to explain everything clearly and made me feel completely at ease.&quot;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image alt="Rajesh Patil profile portrait" fill src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Rajesh Patil</h5>
                  <p className="text-[10px] text-outline">Patient</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-level-1 border border-outline-variant/20 flex flex-col justify-between relative">
              <div className="absolute top-8 right-8">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <div>
                <div className="text-primary-container mb-6 text-5xl opacity-40 font-serif leading-none">“</div>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-8 italic">
                  &quot;Every visit is streamlined and clean. The doctors are highly professional and they value scheduling. I highly recommend their diagnostic wing in Baner.&quot;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image alt="Sneha Desai profile portrait" fill src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Sneha Desai</h5>
                  <p className="text-[10px] text-outline">Patient</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-level-1 border border-outline-variant/20 flex flex-col justify-between relative">
              <div className="absolute top-8 right-8">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <div>
                <div className="text-primary-container mb-6 text-5xl opacity-40 font-serif leading-none">“</div>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-8 italic">
                  &quot;Exceptional clinical service. The staff is polite, the medical facilities feel like a premium boutique clinic, and the diagnostics are incredibly fast.&quot;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image alt="Amit Joshi profile portrait" fill src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=150&auto=format&fit=crop" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Amit Joshi</h5>
                  <p className="text-[10px] text-outline">Patient</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Request Section */}
        <section id="book" className="py-24 bg-white px-6 md:px-margin-desktop">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-display-lg text-primary mb-6">
                Book Your Appointment Today
              </h2>
              <p className="text-secondary mb-12 font-body-md">
                Take the first step towards better health. Fill out the form and
                our clinic coordinators will get back to you within 24 hours to
                confirm your consultation visit.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                <div className="flex items-center gap-3">
                  <div className="text-primary">
                    <span className="material-symbols-outlined text-[24px]">
                      timer
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-on-surface">
                    Fast response time
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-primary">
                    <span className="material-symbols-outlined text-[24px]">
                      chat
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-on-surface">
                    Clear communication
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-primary">
                    <span className="material-symbols-outlined text-[24px]">
                      health_and_safety
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-on-surface">
                    Respect &amp; dignity
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-primary">
                    <span className="material-symbols-outlined text-[24px]">
                      badge
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-on-surface">
                    Trusted professionals
                  </span>
                </div>
              </div>

              <div className="bg-surface-container-low p-6 rounded-2xl flex items-start gap-4 border border-outline-variant/30">
                <div className="bg-white p-3 rounded-xl shadow-level-1 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">
                    calendar_month
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">
                    Flexible Scheduling
                  </h4>
                  <p className="text-sm text-secondary">
                    Morning and evening slots available to fit your busy life in
                    Pune.
                  </p>
                </div>
              </div>
            </div>

            {/* Appointment Form */}
            <div className="bg-white p-8 rounded-3xl shadow-level-3 border border-outline-variant/30">
              <h3 className="text-2xl font-bold mb-2 text-on-surface">
                Request Appointment
              </h3>
              <p className="text-sm text-outline mb-8">
                Please enter your details below.
              </p>

              {bookingSubmitted ? (
                <div className="p-8 text-center bg-success-container/30 border border-success/30 rounded-2xl text-success font-semibold flex flex-col items-center gap-3 animate-in fade-in duration-300">
                  <span className="material-symbols-outlined text-4xl">
                    check_circle
                  </span>
                  <p className="text-lg">Thank you!</p>
                  <p className="text-sm text-on-surface-variant font-normal">
                    Your appointment request has been sent. A care
                    representative will call you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-secondary mb-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-secondary mb-1">
                        Email
                      </label>
                      <input
                        required
                        type="email"
                        className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-secondary mb-1">
                        Phone
                      </label>
                      <input
                        required
                        type="tel"
                        className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition"
                        placeholder="0400 000 000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-secondary mb-1">
                      Select Specialty
                    </label>
                    <select className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition">
                      <option>General Practice</option>
                      <option>Cardiology</option>
                      <option>Pediatrics</option>
                      <option>Neurology</option>
                      <option>Ophthalmology</option>
                      <option>Diagnostics</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-secondary mb-1">
                      Additional Notes
                    </label>
                    <textarea
                      rows={4}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition"
                      placeholder="Briefly describe your symptoms or reason for visit..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold hover:bg-primary-container transition active:scale-95 duration-200 shadow-md"
                  >
                    Make Appointment
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-24 px-6 md:px-margin-desktop">
          <div className="max-w-container-max mx-auto bg-gradient-to-r from-primary to-primary-container rounded-[2.5rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-level-3">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif leading-tight">
                Ready to Prioritize Your <br />
                Health?
              </h2>
              <p className="text-on-primary-container max-w-2xl mx-auto mb-10 text-sm md:text-base opacity-90">
                Join thousands of satisfied patients who trust Apollo Clinic Pune
                for their medical needs. Schedule your diagnostic or
                consultation visit today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-surface transition flex items-center justify-center gap-2 shadow-md hover:scale-[1.02] duration-200 active:scale-95"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    calendar_month
                  </span>
                  Book Appointment Now
                </Link>
                <Link
                  href="/services"
                  className="bg-primary/20 backdrop-blur text-white border border-white/30 px-8 py-4 rounded-full font-bold hover:bg-white/10 transition flex items-center justify-center gap-2 hover:scale-[1.02] duration-200 active:scale-95"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    visibility
                  </span>
                  View Specialties
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-white px-6 md:px-margin-desktop border-t border-outline-variant/20">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-display-lg text-primary mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-secondary mb-8">
                Everything you need to know about visiting the Apollo Clinic Pune.
              </p>
              <Link
                href="/contact"
                className="px-6 py-2.5 border border-outline text-primary rounded-full text-sm font-semibold hover:bg-primary/5 transition"
              >
                Contact desk
              </Link>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div
                    key={index}
                    className="border-b border-outline-variant/30 pb-4"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="w-full flex justify-between items-center text-left py-4 focus:outline-none group"
                    >
                      <span className="font-bold text-on-surface group-hover:text-primary transition">
                        {faq.question}
                      </span>
                      <span
                        className={`material-symbols-outlined text-outline transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : ""}`}
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <div className="text-sm text-on-surface-variant leading-relaxed pb-2 animate-in fade-in duration-300">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
