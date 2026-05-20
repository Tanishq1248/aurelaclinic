import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface pt-20 pb-8 px-6 md:px-margin-desktop border-t border-outline-variant/10">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand & Description */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Apollo Clinic</span>
          </div>
          <p className="text-sm text-outline-variant leading-relaxed">
            Providing compassionate, world-class healthcare to Pune&apos;s community. Your health and wellbeing is our primary mission.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary-fixed-dim hover:text-white transition-all">
              <span className="material-symbols-outlined text-[20px]">public</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary-fixed-dim hover:text-white transition-all">
              <span className="material-symbols-outlined text-[20px]">share</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="font-bold mb-6 text-lg text-white">Quick Links</h5>
          <ul className="space-y-4 text-sm text-outline-variant">
            <li>
              <Link href="/" className="hover:text-primary-fixed-dim transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-primary-fixed-dim transition-colors">Services</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-primary-fixed-dim transition-colors">About Us</Link>
            </li>
            <li>
              <Link href="/doctors" className="hover:text-primary-fixed-dim transition-colors">Our Doctors</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary-fixed-dim transition-colors">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Medical Services */}
        <div>
          <h5 className="font-bold mb-6 text-lg text-white">Our Specialties</h5>
          <ul className="space-y-4 text-sm text-outline-variant">
            <li>
              <Link href="/services" className="hover:text-primary-fixed-dim transition-colors">General Practice</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-primary-fixed-dim transition-colors">Cardiology</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-primary-fixed-dim transition-colors">Pediatrics</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-primary-fixed-dim transition-colors">Neurology</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-primary-fixed-dim transition-colors">Ophthalmology</Link>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h5 className="font-bold mb-6 text-lg text-white">Contact Clinic</h5>
          <ul className="space-y-4 text-sm text-outline-variant">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary-fixed-dim flex-shrink-0 mt-0.5">location_on</span>
              <span>14, Main Baner Road, Near Balewadi High Street,<br />Baner, Pune, Maharashtra 411045</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-fixed-dim flex-shrink-0">call</span>
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-fixed-dim flex-shrink-0">mail</span>
              <span>contact@apolloclinicpune.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-container-max mx-auto pt-8 border-t border-outline-variant/10 text-center text-xs text-outline-variant flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>© {new Date().getFullYear()} Apollo Clinic Pune. All rights reserved.</span>
        <span>Designed with care for Pune&apos;s community.</span>
      </div>
    </footer>
  );
}
