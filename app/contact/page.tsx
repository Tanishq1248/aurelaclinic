"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "General Practice",
    date: "",
    time: "Morning (8:00 AM - 12:00 PM)",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        specialty: "General Practice",
        date: "",
        time: "Morning (8:00 AM - 12:00 PM)",
        message: "",
      });
    }, 4000);
  };

  return (
    <>
      <Navbar />

      <main className="pt-32 pb-24">
        {/* Header */}
        <header className="max-w-container-max mx-auto px-6 md:px-margin-desktop mb-16 text-center">
          <h1 className="text-display-xl text-primary mb-4 font-normal">Get in Touch</h1>
          <p className="text-body-lg text-secondary max-w-2xl mx-auto">
            We are here to answer your questions and assist with appointments. Contact us via phone, email, or fill out our secure messaging form below.
          </p>
        </header>

        {/* Contact Grid */}
        <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Info Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-level-1 border border-outline-variant/30">
                <h3 className="text-headline-md text-primary mb-6 font-semibold">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <p className="text-xs text-outline font-bold uppercase tracking-wider">Phone</p>
                      <p className="text-on-surface font-bold mt-0.5">+91 98765 43210</p>
                      <p className="text-xs text-secondary mt-1">Mon - Fri: 8:00 AM - 8:00 PM</p>
                      <p className="text-xs text-secondary">Sat - Sun: 9:00 AM - 4:00 PM</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <p className="text-xs text-outline font-bold uppercase tracking-wider">Email</p>
                      <p className="text-on-surface font-bold mt-0.5">contact@apolloclinicpune.in</p>
                      <p className="text-xs text-secondary mt-1">General: info@apolloclinicpune.in</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <p className="text-xs text-outline font-bold uppercase tracking-wider">Address</p>
                      <p className="text-on-surface font-bold mt-0.5 leading-snug">
                        14, Main Baner Road, Near Balewadi High Street,<br />
                        Baner, Pune, MH 411045
                      </p>
                      <p className="text-xs text-secondary mt-1">Landmark: Opposite Westend Mall</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Travel Directions Card */}
              <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/30">
                <h4 className="font-bold text-on-surface mb-3">Pune Clinic Guide</h4>
                <ul className="space-y-3 text-xs text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">local_parking</span>
                    <span>Free basement parking available for patients on production of appointment pass.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">directions_bus</span>
                    <span>5-minute walk from Aundh Bus Station. Multiple routes connect directly.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">wheelchair_pickup</span>
                    <span>Full wheelchair accessibility at both entry ramps and elevator services.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Appointment Form */}
            <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl shadow-level-2 border border-outline-variant/30">
              <h3 className="text-2xl font-bold mb-2 text-on-surface">Book a Consultation Slot</h3>
              <p className="text-sm text-outline mb-8">
                Fill in the details below to request a secure slot. We will confirm your appointment via SMS.
              </p>

              {formSubmitted ? (
                <div className="p-8 text-center bg-success-container/30 border border-success/30 rounded-2xl text-success font-semibold flex flex-col items-center gap-3 animate-in fade-in duration-300">
                  <span className="material-symbols-outlined text-4xl">check_circle</span>
                  <p className="text-lg">Slot Requested Successfully!</p>
                  <p className="text-sm text-on-surface-variant font-normal">
                    Thank you. We have received your slot request. A clinic representative will contact you shortly to finalize your date and time.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-secondary mb-1">Full Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition"
                      placeholder="Enter your name"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-secondary mb-1">Email</label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-secondary mb-1">Phone</label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition"
                        placeholder="+91 99999 99999"
                      />
                    </div>
                  </div>

                  {/* Specialty & Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-secondary mb-1">Medical Specialty</label>
                      <select
                        value={formData.specialty}
                        onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                        className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition text-on-surface"
                      >
                        <option>General Practice</option>
                        <option>Cardiology</option>
                        <option>Pediatrics</option>
                        <option>Neurology</option>
                        <option>Ophthalmology</option>
                        <option>Diagnostics</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-secondary mb-1">Preferred Date</label>
                      <input
                        required
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition text-on-surface"
                      />
                    </div>
                  </div>

                  {/* Preferred Time Slot */}
                  <div>
                    <label className="block text-xs font-bold text-secondary mb-1">Preferred Time Block</label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition text-on-surface"
                    >
                      <option>Morning (8:00 AM - 12:00 PM)</option>
                      <option>Afternoon (12:00 PM - 4:00 PM)</option>
                      <option>Evening (4:00 PM - 8:00 PM)</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-secondary mb-1">Additional details (Optional)</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none transition"
                      placeholder="Briefly share symptoms, previous diagnosis, or special assistance needed..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold hover:bg-primary-container transition active:scale-95 duration-200 shadow-md"
                  >
                    Submit Booking Request
                  </button>
                </form>
              )}
            </div>

          </div>
        </section>

        {/* Map Placeholder/Visual Guide */}
        <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="bg-surface-container-low rounded-3xl p-8 border border-outline-variant/30">
            <h3 className="text-xl font-bold text-on-surface mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">map</span>
              Find Us in Pune
            </h3>
            <div className="bg-white rounded-2xl h-80 flex flex-col items-center justify-center border border-outline-variant/20 shadow-inner relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-4 shadow-md">
                  <span className="material-symbols-outlined text-3xl">location_on</span>
                </div>
                <h4 className="font-bold text-on-surface text-lg">Apollo Clinic Pune</h4>
                <p className="text-secondary text-sm max-w-sm mt-1 mb-6">
                  14, Main Baner Road, Near Balewadi High Street, Baner, Pune, Maharashtra 411045
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-primary text-on-primary px-6 py-2 rounded-full text-xs font-bold hover:bg-primary-container shadow-sm transition"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
