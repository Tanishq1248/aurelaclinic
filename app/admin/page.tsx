"use client";

import React from "react";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Content Body */}
      <div className="px-8 pb-8 flex-1">
        {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-2">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100/50 flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-400 font-semibold tracking-wider uppercase mb-1">Total Patients</p>
                <h3 className="text-3xl font-bold text-gray-800">1,284</h3>
                <p className="text-xs text-green-500 font-medium mt-1 leading-tight flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                  12% vs last month
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100/50 flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-[#E0F2FE] flex items-center justify-center text-blue-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-400 font-semibold tracking-wider uppercase mb-1">Today&apos;s Appointments</p>
                <h3 className="text-3xl font-bold text-gray-800">42</h3>
                <p className="text-xs text-gray-400 mt-1 leading-tight">
                  8 confirmed, 3 pending
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100/50 flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-400 font-semibold tracking-wider uppercase mb-1">Clinic Revenue</p>
                <h3 className="text-3xl font-bold text-gray-800">$14,250</h3>
                <p className="text-xs text-green-500 font-medium mt-1 leading-tight flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                  8.4% growth
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Appointment Requests (Takes 2 columns) */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center px-1">
                <h2 className="text-lg font-bold text-gray-900">Appointment Requests</h2>
                <Link href="#" className="font-medium text-primary hover:text-primary/80 transition-colors">View All</Link>
              </div>

              <div className="bg-white rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100/50 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="py-4 px-6 font-medium text-gray-500 font-sans">Patient</th>
                      <th className="py-4 px-6 font-medium text-gray-500">Service</th>
                      <th className="py-4 px-6 font-medium text-gray-500">Date & Time</th>
                      <th className="py-4 px-6 font-medium text-gray-500">Status</th>
                      <th className="py-4 px-6 font-medium text-gray-500 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {/* Row 1 */}
                    <tr className="hover:bg-gray-50/50 transition-colors group">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                            JD
                          </div>
                          <span className="font-medium text-gray-800">John Doe</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600">Cardiology Consult</td>
                      <td className="py-4 px-6 text-gray-600">
                        <span className="block">Oct 24, 10:30</span>
                        <span className="block text-gray-400 text-xs mt-0.5">AM</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                          Confirmed
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button className="text-gray-400 hover:text-gray-600">
                          <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
                        </button>
                      </td>
                    </tr>
                    {/* Row 2 */}
                    <tr className="hover:bg-gray-50/50 transition-colors group">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">
                            AS
                          </div>
                          <span className="font-medium text-gray-800">Alice Smith</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        <span className="block">General</span>
                        <span className="block">Checkup</span>
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        <span className="block">Oct 24, 11:45</span>
                        <span className="block text-gray-400 text-xs mt-0.5">AM</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                          Pending
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button className="text-gray-400 hover:text-gray-600">
                          <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
                        </button>
                      </td>
                    </tr>
                    {/* Row 3 */}
                    <tr className="hover:bg-gray-50/50 transition-colors group">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                            MK
                          </div>
                          <span className="font-medium text-gray-800">Michael Knight</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600">Neurology Exam</td>
                      <td className="py-4 px-6 text-gray-600">
                        <span className="block">Oct 25, 09:00</span>
                        <span className="block text-gray-400 text-xs mt-0.5">AM</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                          Cancelled
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button className="text-gray-400 hover:text-gray-600">
                          <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Clinic Schedule (Takes 1 column) */}
            <div className="space-y-4">
              <div className="flex justify-between items-center px-1">
                <h2 className="text-lg font-bold text-gray-900">Clinic Schedule</h2>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100/50 flex flex-col h-[calc(100%-2rem)]">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-bold text-gray-800">October 24, 2024</span>
                  <div className="flex gap-2">
                    <button className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <button className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                  </div>
                </div>

                <div className="flex-1 relative">
                  {/* Vertical Line */}
                  <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gray-200 line"></div>

                  <div className="space-y-6 relative">
                    {/* Item 1 */}
                    <div className="flex gap-4">
                      <div className="w-[15px] h-[15px] rounded-full bg-primary border-4 border-white mt-0.5 relative z-10 box-content flex-shrink-0"></div>
                      <div>
                        <p className="text-xs font-bold text-gray-800 mb-0.5">09:00 AM</p>
                        <p className="font-medium text-gray-800">Staff Briefing</p>
                        <p className="text-xs text-gray-500">Conference Room A</p>
                      </div>
                    </div>
                    {/* Item 2 */}
                    <div className="flex gap-4">
                      <div className="w-[15px] h-[15px] rounded-full bg-gray-400 border-4 border-white mt-0.5 relative z-10 box-content flex-shrink-0"></div>
                      <div>
                        <p className="text-xs font-bold text-gray-800 mb-0.5">10:30 AM</p>
                        <p className="font-medium text-gray-800">Cardiology Round</p>
                        <p className="text-xs text-gray-500">Dr. Sarah Vance</p>
                      </div>
                    </div>
                    {/* Item 3 */}
                    <div className="flex gap-4">
                      <div className="w-[15px] h-[15px] rounded-full bg-blue-400 border-4 border-white mt-0.5 relative z-10 box-content flex-shrink-0"></div>
                      <div>
                        <p className="text-xs font-bold text-gray-800 mb-0.5">01:00 PM</p>
                        <p className="font-medium text-gray-800">Patient Outreach</p>
                        <p className="text-xs text-gray-500">Admin Team</p>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="mt-8 w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  Add Task
                </button>
              </div>
            </div>
          </div>

          {/* Recent Patient Activity */}
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center px-1">
              <h2 className="text-lg font-bold text-gray-900">Recent Patient Activity</h2>
              <div className="flex gap-4">
                <button className="px-4 py-1.5 rounded-full bg-[#EDF2F7] text-gray-700 font-medium text-xs">All</button>
                <button className="px-4 py-1.5 rounded-full text-gray-500 hover:bg-gray-100 font-medium text-xs transition">New Admissions</button>
                <button className="px-4 py-1.5 rounded-full text-gray-500 hover:bg-gray-100 font-medium text-xs transition">Follow-ups</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {/* Patient Card 1 */}
              <div className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center flex-shrink-0 text-gray-500 text-xs font-mono font-bold">
                  img
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Robert King</h4>
                  <p className="text-xs text-gray-400">Patient ID: #8821</p>
                </div>
              </div>
              {/* Patient Card 2 */}
              <div className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 font-bold">
                  EM
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Elena Morel</h4>
                  <p className="text-xs text-gray-400">Patient ID: #9012</p>
                </div>
              </div>
              {/* Patient Card 3 */}
              <div className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center flex-shrink-0 text-gray-500 text-xs font-mono font-bold">
                  img
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Jane Cooper</h4>
                  <p className="text-xs text-gray-400">Patient ID: #8845</p>
                </div>
              </div>
              {/* Patient Card 4 */}
              <div className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 font-bold">
                  TR
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Tom Rogers</h4>
                  <p className="text-xs text-gray-400">Patient ID: #7712</p>
                </div>
              </div>
            </div>
          </div>
        </div>
    </main>
  );
}
