import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 pb-1">
        {/* Hero Section */}
        <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop mb-stack-lg">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h1 className="text-display-xl text-primary mb-6">
                Expert Medical Care Designed Around You
              </h1>
              <p className="text-body-lg text-secondary mb-8 leading-relaxed">
                Experience a new standard in healthcare. Apollo Clinic combines clinical excellence with compassionate service across a wide spectrum of specialized medical departments in Pune.
              </p>
              <div className="flex gap-4">
                <a
                  href="#departments"
                  className="bg-primary text-on-primary px-8 py-3.5 rounded-full font-label-md text-label-md shadow-md hover:shadow-lg transition-all"
                >
                  Explore Departments
                </a>
                <Link
                  href="/about"
                  className="border border-primary text-primary px-8 py-3.5 rounded-full font-label-md text-label-md hover:bg-primary/5 transition-all"
                >
                  Our Standards
                </Link>
              </div>
            </div>

            {/* Visual Column */}
            <div className="lg:w-1/2 relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-level-2">
              <Image
                className="object-cover"
                alt="A clean, bright clinical environment featuring state-of-the-art medical equipment"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXlmqtpmWEmGbqCYIOLtNIPv9MQEvtfn6QFHfT2LrPUjsRdPx3TDTimDsEgqdHbW7XQlVVlbFyQEG-2aXk_kVMPcQBcLSoQGSD3DcjNHuCZovK4QjoZNCjQcJ2s059e4Lyh1nuQXPSYHD-WE_3ToLVjsyM3zZv4LKiSPTQ2YAPA6iegOr9ylA7eionkGnPtJVosYErK0ousyOLNd42vmoWq-WXWLG_REacjqUHv5CV8BjnxvFg1hGn26BYP5NXHwMv9NIXbj4hpqs"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl shadow-level-2 max-w-[250px] hidden sm:block">
                <div className="flex items-center gap-2 mb-2 text-primary font-bold">
                  <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                  <span className="font-label-md">Accredited Excellence</span>
                </div>
                <p className="text-[13px] leading-snug text-secondary">
                  Voted #1 for Patient Satisfaction in the Tri-State Area for 2023.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Bento Grid */}
        <section id="departments" className="bg-surface-container-low py-stack-lg border-y border-outline-variant/30">
          <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
            <div className="text-center mb-16">
              <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">
                Medical Specialties
              </span>
              <h2 className="text-headline-lg text-on-surface">
                Comprehensive Clinical Services
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* General Practice - Large Span */}
              <div className="lg:col-span-8 group relative overflow-hidden bg-white rounded-3xl p-8 shadow-level-1 hover:shadow-level-2 transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-8 h-full">
                  <div className="md:w-1/2 flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                        <span className="material-symbols-outlined text-2xl">medical_services</span>
                      </div>
                      <h3 className="text-headline-md text-primary mb-4 font-semibold">
                        General Practice
                      </h3>
                      <p className="text-secondary text-sm leading-relaxed">
                        Our family-oriented approach focuses on preventative care, routing consults, and long-term wellness for patients of all ages.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="mt-8 flex items-center gap-2 text-primary font-bold group-hover:gap-3 transition-all"
                    >
                      Book Consult <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </Link>
                  </div>
                  <div className="md:w-1/2 relative w-full h-[220px] md:h-auto rounded-2xl overflow-hidden shadow-sm">
                    <Image
                      className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                      alt="A diverse team of professional doctors in a modern hallway"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-GBfouR1eQCOHtXAwCLTZnezCu1avPV2hWlOU84FhCOujjM0bBF722BSPLbscr5u8y3vMcjwWmUkCqkVQQPla6ZCNkl-Q3Ar4Ase1yRmdwoIxD61rGlHDqNNLEY48DSCfjqfaA1AtKNva8Yx48GmA55YnRY23H__wmU6vo9fwIxtbhttZES3w7RSvXHoqi70NsM1cMP1l_RPE3K4pSZRCfUDT5k7STVYoa97qWM8UzQ3mcAnQqduJZuFUQRLqw6Tx-IKUXBR7MFE"
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                  </div>
                </div>
              </div>

              {/* Cardiology - Vertical Span */}
              <div className="lg:col-span-4 group bg-white rounded-3xl p-8 shadow-level-1 hover:shadow-level-2 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <span className="material-symbols-outlined text-2xl">monitor_heart</span>
                  </div>
                  <h3 className="text-headline-md text-primary mb-4 font-semibold">
                    Cardiology
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed mb-6">
                    Cutting-edge diagnostics and personalized treatment plans for heart health and cardiovascular recovery.
                  </p>
                </div>
                <div className="relative w-full h-48 rounded-xl overflow-hidden mb-6 shadow-sm">
                  <Image
                    className="object-cover"
                    alt="Close-up detail of high-tech medical heart monitoring equipment"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAATXg_dDGwwcbPX6cszQYmltr14QcATAYlUdPBSC_Vb8KgSUB3fXuFbIzdnwL4ub8xUQEgUNm-45qU6-s82l8H8h73vtY6CQ1i3kZSmSjRAgr-jiA6OFZdT7Ty5nksI4K5RMup9lQcItFnY69J8SpczY_20yRyEopSnivvFW5bsoUp0018Fu2IZMiwy9D056_5Um7Jgh_ixUk1sPS7WuhCtd0gadq3MCSqmXBcy7M7ZIILz3HG0ChESolEfEBjwGZ2tedqJJ9WvTc"
                    fill
                    sizes="(max-width: 1024px) 100vw, 300px"
                  />
                </div>
                <Link href="/contact" className="text-primary font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  View Details <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </Link>
              </div>

              {/* Pediatrics */}
              <div className="lg:col-span-4 group bg-white rounded-3xl p-8 shadow-level-1 hover:shadow-level-2 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <span className="material-symbols-outlined text-2xl">child_care</span>
                  </div>
                  <h3 className="text-headline-md text-primary mb-4 font-semibold">
                    Pediatrics
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed mb-6">
                    Specialized care for infants, children, and adolescents in a warm, child-friendly clinic environment.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-2 text-sm text-secondary">
                      <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                      Routine Immunizations
                    </li>
                    <li className="flex items-center gap-2 text-sm text-secondary">
                      <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                      Growth &amp; Development Monitoring
                    </li>
                  </ul>
                </div>
                <Link href="/contact" className="text-primary font-bold flex items-center gap-1">
                  Book Pediatrician <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </Link>
              </div>

              {/* Neurology */}
              <div className="lg:col-span-4 group bg-white rounded-3xl p-8 shadow-level-1 hover:shadow-level-2 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <span className="material-symbols-outlined text-2xl">psychology</span>
                  </div>
                  <h3 className="text-headline-md text-primary mb-4 font-semibold">
                    Neurology
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed mb-6">
                    Expert treatment for complex disorders of the nervous system, combining advanced diagnostic imaging with patient care.
                  </p>
                  <div className="bg-surface-container rounded-xl p-4 flex items-center gap-3 border border-outline-variant/30 mb-6">
                    <span className="material-symbols-outlined text-primary text-[24px]">biotech</span>
                    <span className="text-xs text-primary font-bold">Advanced EEG &amp; Imaging</span>
                  </div>
                </div>
                <Link href="/contact" className="text-primary font-bold flex items-center gap-1">
                  View Specialist Profile <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </Link>
              </div>

              {/* Ophthalmology */}
              <div className="lg:col-span-4 group bg-white rounded-3xl p-8 shadow-level-1 hover:shadow-level-2 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <span className="material-symbols-outlined text-2xl">visibility</span>
                  </div>
                  <h3 className="text-headline-md text-primary mb-4 font-semibold">
                    Ophthalmology
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed mb-6">
                    Vision health specialists offering everything from routine eye checkups to surgical visual interventions.
                  </p>
                </div>
                <div>
                  <Link
                    href="/contact"
                    className="w-full block text-center py-3 bg-secondary-container text-primary rounded-xl font-bold hover:bg-primary hover:text-white transition-all shadow-sm"
                  >
                    Book Eye Exam
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Left Content */}
            <div className="lg:w-1/2">
              <h2 className="text-display-lg text-on-surface mb-8">
                Why Choose Apollo Clinic?
              </h2>
              <div className="space-y-10">
                {/* Pillar 1 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-md">
                    <span className="material-symbols-outlined text-3xl">clinical_notes</span>
                  </div>
                  <div>
                    <h4 className="text-headline-md text-primary mb-2 font-semibold">
                      Integrated Care Model
                    </h4>
                    <p className="text-secondary text-sm leading-relaxed">
                      Our specialists work in seamless coordination, sharing diagnostic data securely to ensure your treatment plan is holistic and consistent.
                    </p>
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-md">
                    <span className="material-symbols-outlined text-3xl">speed</span>
                  </div>
                  <div>
                    <h4 className="text-headline-md text-primary mb-2 font-semibold">
                      Patient-First Efficiency
                    </h4>
                    <p className="text-secondary text-sm leading-relaxed">
                      We value your time. Our streamlined booking and check-in processes minimize wait times, letting you focus on your recovery.
                    </p>
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-md">
                    <span className="material-symbols-outlined text-3xl">workspace_premium</span>
                  </div>
                  <div>
                    <h4 className="text-headline-md text-primary mb-2 font-semibold">
                      World-Class Facilities
                    </h4>
                    <p className="text-secondary text-sm leading-relaxed">
                      Equipped with the latest diagnostic technology, our clinics offer hospital-grade capability in a warm, boutique setting.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Images Bento Grid */}
            <div className="lg:w-1/2 grid grid-cols-2 gap-4 w-full">
              <div className="relative h-64 w-full rounded-3xl overflow-hidden shadow-sm">
                <Image
                  className="object-cover"
                  alt="A brightly lit, modern hospital reception area"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-sQfa__0u2jlLZUSSFSMhemHLdoO66Gm193GQHmkJ6UuTRgQaInVtMKnNVFNiqDMw5nFgPhvyG8t_0kWzwiMTaCobI0Stq199yt2cR8XQ20tVvJXFtNHxbakOgKmpNLMXyJzhyedUJUFNJRbCcz-EV9ylNBWKDsJSKAcQwE5dVgx4i09_04YHQxfBbXHYqOoXlEX-cam8_W7CnV5BOUL7TyhOqXUlN9AqtdboFBDzYfkx8T1KX-_FyF60npJlJwqqyBW4--STNsA"
                  fill
                  sizes="250px"
                />
              </div>
              <div className="relative h-80 w-full rounded-3xl overflow-hidden shadow-sm mt-12">
                <Image
                  className="object-cover"
                  alt="A focused medical professional reviewing clinical data on a tablet"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGcuOMZUvoqy3TzXBr7ndBxYqOHgGR06yhJv2CxcdxJStxMujN1ewbxvTpRaPUiBfZCF4ILTtNYw5oIrw_dUmN7v6bAQVuoZ3OD7jxBy5THBVJRJdo9utal8-pCtigl_gLJlQOV8QpvGGeG5JDAS4oJh4VBKk5g1oYB4vq_uiLFLlifFXI6slHsaw8T7a0dv2vLH3cTyfFulXkm-aBlUOqsJX_Pyw638l4MoYglnBGX631-q_0zAxg8rXhnLbXB7ij8xeFEtaO0V4"
                  fill
                  sizes="250px"
                />
              </div>
              <div className="relative h-72 w-full rounded-3xl overflow-hidden shadow-sm -mt-12">
                <Image
                  className="object-cover"
                  alt="Detail of a state-of-the-art MRI machine in scanning room"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3Rl4fsyW1ZNWD7nDqK8wynmgNjHHTfcUB2CkEsEyp_x8bPrZxmgLJIH3wPgYzEQN_bAp39Ir2enR3MZXtfhBmorD_6S8T45INnri1Rkt-6OuMfGS8Yxv4haK0UXqGYZxdm4XV5BHOrMhKUA5iosTJPQJJdhCpdR-BN7ooVCijnEzbH_4CE-0PK0qXt2pj_X1_pvwgHPTUqUHF7tpCK4grZKB3oMQBsBnTfzhmzGhhmbbMQlRoAldEvXvBhQQJ9HlapLWe1aC2Hhk"
                  fill
                  sizes="250px"
                />
              </div>
              <div className="relative h-64 w-full rounded-3xl overflow-hidden shadow-sm">
                <Image
                  className="object-cover"
                  alt="Doctor reassuring a patient"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9iTxuZUYXPRQvEoMHn3Rz95ZmSw3gop9z28Xx-EGByGwbYtSs4-QbHT0M_ra08b3tUUL_KITxtSDiXKOxlWWpW_Blgm4BZAX7nLWU91csiCEgxgwwLqtzI7ijGGSYpI_CImRRbC_6JiliNzMxgjQERONF-vtXCmBNypaghCcmcoCZCD8eYmkpbEeIw4fulR5UudwcTH1OCUjL1yinzlL00hJo-w5MNqlCsdtoxPGVG0_lq93HLw4QOBUwrWBtD5_p5ZiW8XvmMyo"
                  fill
                  sizes="250px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop mb-24">
          <div className="bg-primary rounded-[40px] p-12 md:p-24 relative overflow-hidden text-center text-white shadow-level-3">
            <div className="relative z-10">
              <h2 className="text-display-lg mb-6 text-white leading-tight">
                Ready to prioritize your health?
              </h2>
              <p className="text-body-lg text-primary-fixed mb-12 max-w-2xl mx-auto opacity-90">
                Schedule a consultation with our world-class specialists in Pune today and experience healthcare designed around you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="bg-white text-primary px-10 py-4 rounded-full font-bold shadow-md hover:bg-surface-container transition-all"
                >
                  Book Online Now
                </Link>
                <Link
                  href="/contact"
                  className="border border-white/40 text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
                >
                  Contact Our Clinic
                </Link>
              </div>
            </div>
            {/* Background patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48 blur-3xl"></div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
