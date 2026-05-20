import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="pt-16 pb-1">
        {/* Hero Section */}
        <section className="relative h-[65vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              alt="Apollo Clinic Pune Hallway representing calm and reassuring clinical environment"
              className="object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnM9lxM83NcgoQLvPJJow_ZtO8DMVJFZfphaDaHyNsUVIqRj1nUP1gmIQkwv9sbHp9FNOhwdXIZqlwJ-g58k2tRN2b4wmMlF8l-QRm-ylviYeNnuXqbqKAl9837vLLgJ9PhKQxOivgbcq3jwccZHDwKil-BVOXlcVn-IJg93lfnW5EtPNhQ5DNOi6oAyhdqBeqA2Nnvi6nMJflnno7-bKcEg1IbKbdqvwhLGIX_qqObxXP0dmA1mgctWFD3LdCXS46oLySwfpj9XM"
              fill
              priority
              sizes="100vw"
            />
            {/* Soft gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/65 to-transparent"></div>
          </div>

          <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop relative z-10 w-full">
            <div className="max-w-2xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-primary font-bold text-xs uppercase tracking-wider mb-6 border border-outline-variant/30">
                Established 2012
              </span>
              <h1 className="text-display-xl text-primary mb-6">
                Rethinking healthcare with a human touch.
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-lg">
                At Apollo Clinic, we believe clinical excellence and warm empathy aren&apos;t mutually exclusive. We are building a future where every patient feels seen, heard, and valued.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story / Mission Section */}
        <section className="py-24 bg-white border-b border-outline-variant/20">
          <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
              <div className="lg:col-span-7">
                <h2 className="text-headline-lg text-primary mb-6">
                  A Legacy of Calm, Professional Care
                </h2>
                <div className="space-y-6 text-on-surface-variant text-sm md:text-base leading-relaxed">
                  <p>
                    Founded on the principle that modern medicine should be accessible, high-precision, and deeply personalized, Apollo Clinic began as a small boutique clinic in Aundh and has grown into a leading center for multidisciplinary wellness in Pune.
                  </p>
                  <p>
                    Our mission is simple: to provide a sanctuary of clinical precision. We combine cutting-edge medical technology with an environment designed for tranquility, ensuring that your path to health is as stress-free as possible.
                  </p>
                  <p>
                    Whether you&apos;re visiting for a routine check-up or a complex specialist consultation, our team is dedicated to a holistic approach that considers your lifestyle, mental well-being, and long-term vitality.
                  </p>
                </div>
              </div>

              {/* Core Values Card */}
              <div className="lg:col-span-5 lg:pl-8">
                <div className="bg-primary text-on-primary p-8 md:p-10 rounded-2xl relative overflow-hidden shadow-level-2">
                  <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                    <span className="material-symbols-outlined text-[150px]">clinical_notes</span>
                  </div>
                  <h3 className="text-headline-md mb-6 font-semibold text-white">
                    Our Core Values
                  </h3>
                  <ul className="space-y-5">
                    <li className="flex gap-4 items-start">
                      <span className="material-symbols-outlined text-primary-fixed mt-1">favorite</span>
                      <div>
                        <span className="font-bold block">Patient Empathy</span>
                        <span className="text-xs text-on-primary/80">Empathy-driven clinical decision making</span>
                      </div>
                    </li>
                    <li className="flex gap-4 items-start">
                      <span className="material-symbols-outlined text-primary-fixed mt-1">verified</span>
                      <div>
                        <span className="font-bold block">Rigorous Standards</span>
                        <span className="text-xs text-on-primary/80">Continual compliance with international clinical standards</span>
                      </div>
                    </li>
                    <li className="flex gap-4 items-start">
                      <span className="material-symbols-outlined text-primary-fixed mt-1">diversity_3</span>
                      <div>
                        <span className="font-bold block">Inclusive Health</span>
                        <span className="text-xs text-on-primary/80">Holistic healthcare tailored to our local Pune community</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pillars Section */}
        <section className="py-24 bg-surface-container-low border-b border-outline-variant/20">
          <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
            <div className="text-center mb-16">
              <h2 className="text-display-lg text-primary">Why Choose Apollo Clinic?</h2>
              <p className="text-secondary mt-2">The pillars of our patient-centered experience.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Pillar 1 */}
              <div className="bg-white p-8 rounded-2xl shadow-level-1 hover:shadow-level-2 hover:-translate-y-1 transition-all duration-300 group border border-outline-variant/20">
                <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                  <span className="material-symbols-outlined text-2xl">workspace_premium</span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-3 font-semibold">
                  Certified Specialists
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Our team consists of board-certified practitioners with over 150 years of combined medical experience across specialized specialties.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="bg-white p-8 rounded-2xl shadow-level-1 hover:shadow-level-2 hover:-translate-y-1 transition-all duration-300 group border border-outline-variant/20">
                <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                  <span className="material-symbols-outlined text-2xl">schedule</span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-3 font-semibold">
                  Minimal Wait Times
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Your time is valuable. We utilize modern clinic scheduling flows to ensure your consultation starts exactly when planned.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="bg-white p-8 rounded-2xl shadow-level-1 hover:shadow-level-2 hover:-translate-y-1 transition-all duration-300 group border border-outline-variant/20">
                <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                  <span className="material-symbols-outlined text-2xl">healing</span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-3 font-semibold">
                  Personalized Care
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  No generic templates. Every treatment plan is uniquely optimized to your personal biology, medical history, and lifestyle goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Specialists */}
        <section className="py-24 bg-white">
          <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
              <div>
                <h2 className="text-display-lg text-primary">Meet Our Directors</h2>
                <p className="text-secondary mt-2">Expert hands, compassionate hearts leading our teams.</p>
              </div>
              <Link
                href="/doctors"
                className="border border-primary text-primary px-8 py-3 rounded-full font-label-md hover:bg-primary hover:text-white transition-all"
              >
                View All Doctors
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Director 1 */}
              <div className="flex flex-col">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-surface-container relative shadow-sm group">
                  <Image
                    className="object-cover   transition-all duration-500"
                    alt="Dr. Ravi Patel portrait"
                    src="https://plus.unsplash.com/premium_photo-1681995326880-9fb7fc48bfa9?q=80&w=380&auto=format&fit=crop"
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                  />
                </div>
                <h4 className="text-lg font-bold text-on-surface">Dr. Ravi Patel</h4>
                <span className="font-label-md text-primary text-xs uppercase tracking-wider">Chief Cardiologist</span>
              </div>

              {/* Director 2 */}
              <div className="flex flex-col">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-surface-container relative shadow-sm group">
                  <Image
                    className="object-cover transition-all duration-500"
                    alt="Dr. Vikram Joshi portrait"
                    src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=380&auto=format&fit=crop"
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                  />
                </div>
                <h4 className="text-lg font-bold text-on-surface">Dr. Vikram Joshi</h4>
                <span className="font-label-md text-primary text-xs uppercase tracking-wider">Neurology Specialist</span>
              </div>

              {/* Director 3 */}
              <div className="flex flex-col">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-surface-container relative shadow-sm group">
                  <Image
                    className="object-cover  transition-all duration-500"
                    alt="Dr. Meera Nanda portrait"
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=380&auto=format&fit=crop"
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                  />
                </div>
                <h4 className="text-lg font-bold text-on-surface">Dr. Meera Nanda</h4>
                <span className="font-label-md text-primary text-xs uppercase tracking-wider">Pediatric Director</span>
              </div>

              {/* Director 4 */}
              <div className="flex flex-col">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-surface-container relative shadow-sm group">
                  <Image
                    className="object-cover transition-all duration-500"
                    alt="Dr. Amit Singh portrait"
                    src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=380&auto=format&fit=crop"
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                  />
                </div>
                <h4 className="text-lg font-bold text-on-surface">Dr. Amit Singh</h4>
                <span className="font-label-md text-primary text-xs uppercase tracking-wider">Internal Medicine</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary-container text-on-primary-container overflow-hidden relative shadow-level-2">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg height="100%" preserveAspectRatio="none" viewBox="0 0 100 100" width="100%">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white"></path>
            </svg>
          </div>
          <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop text-center relative z-10">
            <h2 className="text-display-lg text-white mb-8">
              Ready to experience better care?
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-surface-container transition-all shadow-md active:scale-95 duration-200"
              >
                Book Your First Consult
              </Link>
              <Link
                href="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all active:scale-95 duration-200"
              >
                Contact Our Desk
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
