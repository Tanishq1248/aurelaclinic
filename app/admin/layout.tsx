"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-sm">
      {/* Sidebar */}
      <aside className="w-[260px] bg-white border-r border-gray-100 flex flex-col fixed h-full z-20 shadow-sm">
        {/* Logo Area */}
        <div className="p-6">
          <Link href="/" className="text-2xl font-bold tracking-tight text-primary">
            Apollo Clinic
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          <Link
            href="/admin"
            className={`flex items-center gap-3 px-3 py-2.5 font-medium rounded-lg transition-colors ${
              pathname === "/admin"
                ? "bg-primary/10 text-primary"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Home
          </Link>
          <Link
            href="/admin/services"
            className={`flex items-center gap-3 px-3 py-2.5 font-medium rounded-lg transition-colors ${
              pathname === "/admin/services"
                ? "bg-primary/10 text-primary"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Services
          </Link>
          <Link
            href="/admin/doctors"
            className={`flex items-center gap-3 px-3 py-2.5 font-medium rounded-lg transition-colors ${
              pathname === "/admin/doctors"
                ? "bg-primary/10 text-primary"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Doctors
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 font-medium rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Patient Portal
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 font-medium rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Support
          </Link>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center overflow-hidden relative">
            <span className="text-gray-500 font-bold text-xs font-mono">img</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold text-gray-900 truncate">Dr. Priya Sharma</p>
            <p className="text-xs text-gray-500 truncate">Clinical Director</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-[260px] flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="h-[72px] bg-[#F8FAFC] px-8 flex items-center justify-between z-10 sticky top-0">
          {/* Search Bar */}
          <div className="relative w-full max-w-[480px]">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder={pathname === "/admin/doctors" ? "Search by name or specialty..." : "Search patients, doctors, or reports..."}
              className="w-full pl-11 pr-4 py-2.5 bg-[#EDF2F7] border-none rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 text-gray-600 placeholder-gray-400"
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-5">
            <button className="relative text-gray-500 hover:text-gray-700 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute 1 top-0 right-0 block w-2 h-2 rounded-full ring-2 ring-[#F8FAFC] bg-red-400"></span>
            </button>
            {pathname === "/admin/doctors" ? (
              <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors shadow-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                Add New Doctor
              </button>
            ) : (
              <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full font-medium flex items-center gap-2 transition-colors shadow-sm">
                Book Now
              </button>
            )}
          </div>
        </header>

        {children}

        {/* Footer */}
        <footer className="mt-auto border-t border-gray-200 bg-[#F8FAFC] py-5 px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium">
          <p>© 2024 Apollo Clinic. Professional, calm, and reassuring clinical care.</p>
          <div className="flex gap-6">
            <p className="text-gray-400">COMPANY</p>
            <Link href="#" className="hover:text-gray-800 transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-gray-800 transition">Terms of Service</Link>
            <p className="text-gray-400 ml-4">PORTAL</p>
            <Link href="#" className="hover:text-gray-800 transition">Patient Portal</Link>
            <Link href="#" className="hover:text-gray-800 transition">Support</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}