import React from "react";
import Image from "next/image";

export default function AdminServicesPage() {
  return (
    <main className="flex-1 flex flex-col pt-6">
      <div className="px-8 pb-8 flex-1">
        
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Service Management</h1>
            <p className="text-sm text-gray-500 mt-1">Manage and monitor hospital clinical departments.</p>
          </div>
          <button className="bg-[#00647d] hover:bg-[#005166] text-white px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add New Service
          </button>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col justify-between h-[120px]">
             <div className="flex justify-between items-start">
               <div className="w-8 h-8 rounded bg-[#eef4ff] flex items-center justify-center text-[#00647d]">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
               </div>
               <span className="text-xs font-semibold text-green-500">+12%</span>
             </div>
             <div>
               <p className="text-xs text-gray-400 font-medium mb-0.5">Total Bookings</p>
               <h3 className="text-2xl font-bold text-gray-900">1,482</h3>
             </div>
          </div>
          
          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col justify-between h-[120px]">
             <div className="flex justify-between items-start">
               <div className="w-8 h-8 rounded bg-[#eef4ff] flex items-center justify-center text-[#00647d]">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               </div>
               <span className="text-[10px] font-semibold text-[#00647d] bg-[#eef4ff] px-2 py-0.5 rounded-full">Optimal</span>
             </div>
             <div>
               <p className="text-xs text-gray-400 font-medium mb-0.5">Active Specialists</p>
               <h3 className="text-2xl font-bold text-gray-900">84</h3>
             </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col justify-between h-[120px]">
             <div className="flex justify-between items-start">
               <div className="w-8 h-8 rounded bg-[#eef4ff] flex items-center justify-center text-[#00647d]">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
               </div>
               <span className="text-xs font-semibold text-red-500">92%</span>
             </div>
             <div>
               <p className="text-xs text-gray-400 font-medium mb-0.5">Resource Allocation</p>
               <h3 className="text-xl font-bold text-gray-900 leading-tight">Near<br/>Capacity</h3>
             </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col justify-between h-[120px]">
             <div className="flex justify-between items-start">
               <div className="w-8 h-8 rounded bg-[#eef4ff] flex items-center justify-center text-[#00647d]">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               </div>
               <span className="text-[10px] font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">Fast</span>
             </div>
             <div>
               <p className="text-xs text-gray-400 font-medium mb-0.5">Avg. Wait Time</p>
               <h3 className="text-2xl font-bold text-gray-900">12.4 min</h3>
             </div>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (List) */}
          <div className="lg:col-span-2 space-y-4">
            {/* Search & Filters */}
            <div className="flex gap-3 mb-6">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <input
                  type="text"
                  placeholder="Search services or departments..."
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#00647d]"
                />
              </div>
              <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 bg-white font-medium hover:bg-gray-50 flex-shrink-0">
                All Categories <span className="ml-1 text-[10px] text-gray-400">▼</span>
              </button>
              <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 bg-white font-medium hover:bg-gray-50 flex-shrink-0">
                Visibility: All <span className="ml-1 text-[10px] text-gray-400">▼</span>
              </button>
            </div>

            {/* List Items */}
            {/* Service 1 */}
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col md:flex-row gap-5 hover:border-gray-200 transition-colors">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 relative">
                <Image src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=150&h=150&fit=crop" alt="General Practice" fill className="object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">General Practice</h3>
                    <span className="inline-block px-2 py-0.5 mt-1 bg-[#eef4ff] text-[#00647d] text-[10px] rounded font-medium">Diagnostic & Consult</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <button className="hover:text-gray-600 p-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                    <button className="hover:text-gray-600 p-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg></button>
                  </div>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div className="w-1/3">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-1">Demand</p>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#00647d] w-[85%] rounded-full"></div>
                    </div>
                  </div>
                  <div className="px-4">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-0.5">Staffing</p>
                    <p className="text-sm font-medium text-gray-900">12 active</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-0.5">Revenue</p>
                    <p className="text-sm font-medium text-gray-900">$24.5k <span className="text-xs text-gray-400 font-normal">/ mo</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col md:flex-row gap-5 hover:border-gray-200 transition-colors">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 relative">
                <Image src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=150&h=150&fit=crop" alt="Cardiology" fill className="object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Cardiology</h3>
                    <span className="inline-block px-2 py-0.5 mt-1 bg-[#eef4ff] text-[#00647d] text-[10px] rounded font-medium">Specialized Care</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <button className="hover:text-gray-600 p-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                    <button className="hover:text-gray-600 p-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg></button>
                  </div>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div className="w-1/3">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-1">Demand</p>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#00647d] w-[65%] rounded-full"></div>
                    </div>
                  </div>
                  <div className="px-4">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-0.5">Staffing</p>
                    <p className="text-sm font-medium text-gray-900">4 active</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-0.5">Revenue</p>
                    <p className="text-sm font-medium text-gray-900">$56.2k <span className="text-xs text-gray-400 font-normal">/ mo</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col md:flex-row gap-5 hover:border-gray-200 transition-colors">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 relative">
                <Image src="https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=150&h=150&fit=crop" alt="Pediatrics" fill className="object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Pediatrics</h3>
                    <span className="inline-block px-2 py-0.5 mt-1 bg-[#eef4ff] text-[#00647d] text-[10px] rounded font-medium">Consultation</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <button className="hover:text-gray-600 p-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                    <button className="hover:text-gray-600 p-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg></button>
                  </div>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div className="w-1/3">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-1">Demand</p>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#00647d] w-[40%] rounded-full"></div>
                    </div>
                  </div>
                  <div className="px-4">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-0.5">Staffing</p>
                    <p className="text-sm font-medium text-gray-900">8 active</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-0.5">Revenue</p>
                    <p className="text-sm font-medium text-gray-900">$18.9k <span className="text-xs text-gray-400 font-normal">/ mo</span></p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            
            {/* Widget 1: Resource Allocation */}
            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Resource Allocation</h3>
              
              <div className="space-y-5 mb-6">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-sm text-gray-600 font-medium">Diagnostic Lab</p>
                    <span className="text-xs font-bold text-red-600">94%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-600 w-[94%] rounded-full"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-sm text-gray-600 font-medium">Nursing Staff</p>
                    <span className="text-xs font-bold text-[#00647d]">72%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                     <div className="h-full bg-[#00647d] w-[72%] rounded-full"></div>
                   </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-sm text-gray-600 font-medium">Operating Theaters</p>
                    <span className="text-xs font-bold text-gray-500">45%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                     <div className="h-full bg-gray-400 w-[45%] rounded-full"></div>
                   </div>
                </div>
              </div>
              
              <button className="w-full py-2.5 border border-gray-200 rounded-full text-sm font-medium text-gray-600 hover:text-gray-900 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                Manage Shifts
              </button>
            </div>

            {/* Widget 2: Weekly Insight */}
            <div className="bg-[#00647d] rounded-2xl p-6 shadow-md text-white">
              <h3 className="font-bold text-lg mb-4 text-white">Weekly Insight</h3>
              <p className="text-sm leading-relaxed text-[#fafdff] mb-6 opacity-90">
                &quot;Cardiology demand is up 15%. Consider re-allocating 2 junior doctors from General Practice on Thursdays.&quot;
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                </div>
                <span className="text-sm font-semibold">Smart Recommendation</span>
              </div>
            </div>

            {/* Widget 3: Service Popularity */}
            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Service Popularity</h3>
              
              <div className="space-y-6">
                {/* Line 1 */}
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-400 font-mono mt-0.5">01</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">General Practice</p>
                    <p className="text-[10px] text-gray-500">412 appointments</p>
                  </div>
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                </div>
                {/* Line 2 */}
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-400 font-mono mt-0.5">02</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">Physiotherapy</p>
                    <p className="text-[10px] text-gray-500">284 appointments</p>
                  </div>
                  <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                </div>
                {/* Line 3 */}
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-400 font-mono mt-0.5">03</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">Laboratory</p>
                    <p className="text-[10px] text-gray-500">201 appointments</p>
                  </div>
                  <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
