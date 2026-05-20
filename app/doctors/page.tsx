"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Doctor {
  name: string;
  specialty: string;
  role: string;
  rating: number;
  experience: string;
  bio: string;
  badges: string[];
  imageUrl: string;
}

export default function DoctorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");

  const doctors: Doctor[] = [
    {
      name: "Dr. Sameer Deshmukh",
      role: "General Practitioner",
      specialty: "General Practice",
      rating: 4.9,
      experience: "15+ years",
      bio: "Over 15 years of experience in preventative care and internal medicine, focusing on holistic patient wellness in Pune.",
      badges: ["Internal Medicine", "Wellness"],
      imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=380&auto=format&fit=crop",
    },
    {
      name: "Dr. Priya Kulkarni",
      role: "Diagnostic Specialist",
      specialty: "Diagnostics",
      rating: 5.0,
      experience: "12+ years",
      bio: "Expert in advanced medical imaging and complex pathology analysis. Leading our innovative diagnostic division.",
      badges: ["Pathology", "Radiology"],
      imageUrl: "https://plus.unsplash.com/premium_photo-1661766718556-13c2efac1388?q=80&w=380&auto=format&fit=crop",
    },
    {
      name: "Dr. Anjali Sharma",
      role: "Family Medicine Specialist",
      specialty: "Family Medicine",
      rating: 4.8,
      experience: "10+ years",
      bio: "Dedicated to comprehensive care for patients of all ages, from pediatrics to geriatric health maintenance.",
      badges: ["Pediatrics", "Geriatrics"],
      imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=380&auto=format&fit=crop",
    },
    {
      name: "Dr. Ravi Patel",
      role: "Chief Cardiologist",
      specialty: "Cardiology",
      rating: 4.9,
      experience: "18+ years",
      bio: "Internationally trained cardiac care specialist. Expert in minimally invasive cardiology treatments.",
      badges: ["Cardiology", "Heart Health"],
      imageUrl: "https://plus.unsplash.com/premium_photo-1681995326880-9fb7fc48bfa9?q=80&w=380&auto=format&fit=crop",
    },
    {
      name: "Dr. Vikram Joshi",
      role: "Chief Neurologist",
      specialty: "Neurology",
      rating: 4.7,
      experience: "14+ years",
      bio: "Providing state-of-the-art neurological consults and neuro-imaging interpretations for brain health.",
      badges: ["Neurology", "Neuro-Science"],
      imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=380&auto=format&fit=crop",
    },
    {
      name: "Dr. Amit Singh",
      role: "Internal Medicine Expert",
      specialty: "General Practice",
      rating: 4.8,
      experience: "20+ years",
      bio: "Highly experienced in managing chronic metabolic conditions and adult primary medical consultations.",
      badges: ["Internal Medicine", "Adult Care"],
      imageUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=380&auto=format&fit=crop",
    },
  ];

  // Filtering logic
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.badges.some((b) => b.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesSpecialty =
      selectedSpecialty === "All Specialties" || doc.specialty === selectedSpecialty;

    return matchesSearch && matchesSpecialty;
  });

  return (
    <>
      <Navbar />

      <main className="pt-32 pb-24">
        {/* Header Title */}
        <header className="max-w-container-max mx-auto px-6 md:px-margin-desktop mb-12 text-center">
          <h1 className="text-display-xl text-on-surface mb-4">Our Medical Experts</h1>
          <p className="text-body-lg text-secondary max-w-2xl mx-auto">
            Meet our team of dedicated physicians committed to providing world-class, empathetic healthcare with surgical precision and clinical excellence.
          </p>
        </header>

        {/* Search & Filter Bar */}
        <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop mb-12">
          <div className="bg-surface-container-low rounded-xl p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center border border-outline-variant/30">
            {/* Input search */}
            <div className="relative w-full md:flex-1">
              <span className="absolute left-4 top-3 text-outline">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-outline-variant/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm text-on-surface placeholder-on-surface-variant/60"
                placeholder="Search doctors by name, specialty, or biography..."
              />
            </div>
            {/* Specialty filter dropdown */}
            <div className="flex gap-2 w-full md:w-auto">
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="bg-white border border-outline-variant/30 rounded-lg py-3 px-4 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary flex-1 md:w-48 text-on-surface"
              >
                <option value="All Specialties">All Specialties</option>
                <option value="General Practice">General Practice</option>
                <option value="Diagnostics">Diagnostics</option>
                <option value="Family Medicine">Family Medicine</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
              </select>
              
              {/* Clear button if active filters */}
              {(searchQuery !== "" || selectedSpecialty !== "All Specialties") && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedSpecialty("All Specialties");
                  }}
                  className="bg-secondary-container text-primary px-4 py-3 rounded-lg text-xs font-bold hover:bg-outline-variant/30 transition flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                  Clear
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Doctors Grid */}
        <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDoctors.map((doc, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl overflow-hidden hover:shadow-level-2 hover:-translate-y-1 transition-all duration-300 border border-outline-variant/30 flex flex-col h-full shadow-sm"
                >
                  {/* Photo container */}
                  <div className="relative h-80 w-full overflow-hidden bg-surface-container">
                    <Image
                      alt={doc.name}
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      src={doc.imageUrl}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                    />
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <span className="bg-primary/95 text-on-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase backdrop-blur-sm shadow-sm">
                        {doc.role}
                      </span>
                    </div>
                  </div>

                  {/* Body content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-headline-md text-on-surface font-semibold">
                        {doc.name}
                      </h3>
                      <div className="flex items-center text-accent">
                        <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                        <span className="text-xs font-bold ml-1 text-on-surface">{doc.rating}</span>
                      </div>
                    </div>
                    
                    <span className="text-xs text-primary font-bold mb-4 block">
                      Experience: {doc.experience}
                    </span>
                    <p className="text-sm text-secondary mb-4 flex-grow leading-relaxed">
                      {doc.bio}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {doc.badges.map((badge, bIdx) => (
                        <span
                          key={bIdx}
                          className="bg-secondary-container px-3 py-1 rounded-full text-[11px] text-primary font-bold"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-outline-variant/20 pt-4 mt-auto">
                      <div className="flex gap-3 text-outline">
                        <a href="#" className="hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-[20px]">mail</span>
                        </a>
                        <a href="#" className="hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-[20px]">link</span>
                        </a>
                      </div>
                      <Link
                        href="/contact"
                        className="text-primary font-bold text-xs hover:underline"
                      >
                        Book Appointment
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-24 text-center border border-dashed border-outline-variant rounded-2xl">
              <span className="material-symbols-outlined text-5xl text-outline mb-4">search_off</span>
              <p className="text-lg font-bold text-on-surface mb-2">No Doctors Found</p>
              <p className="text-sm text-secondary max-w-sm mx-auto">
                We couldn&apos;t find any doctors matching &quot;{searchQuery}&quot; in our &quot;{selectedSpecialty}&quot; list. Please try adjusting your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSpecialty("All Specialties");
                }}
                className="mt-6 bg-primary text-on-primary px-6 py-2 rounded-full text-xs font-bold hover:bg-primary-container transition"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* CTA Section */}
        <section className="mt-24 max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="bg-primary text-on-primary rounded-3xl p-12 text-center relative overflow-hidden shadow-level-2">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            <h2 className="text-display-lg mb-6 relative z-10 text-white leading-tight">
              Can&apos;t find the right specialist?
            </h2>
            <p className="text-body-lg mb-8 max-w-xl mx-auto opacity-90 relative z-10 text-primary-fixed">
              Our clinic care coordinators are available to help you find the perfect physician for your specific health needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Link
                href="/contact"
                className="bg-white text-primary px-8 py-3.5 rounded-full font-bold shadow-md hover:bg-surface-container transition-all active:scale-95 duration-200"
              >
                Talk to a Coordinator
              </Link>
              <Link
                href="/services"
                className="border-2 border-white text-white px-8 py-3.5 rounded-full font-bold hover:bg-white/10 transition-all active:scale-95 duration-200"
              >
                Browse All Specialties
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
