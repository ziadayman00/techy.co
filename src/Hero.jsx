import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/10" />
      
      {/* Decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large circle top right */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
        
        {/* Medium circle bottom left */}
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
        
        {/* Geometric shapes */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 border-4 border-emerald-500/30 rotate-45" />
        <div className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-emerald-500/10 rounded-full" />
        <div className="absolute top-1/2 right-1/4 w-16 h-16 border-4 border-blue-500/30 rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Transform Your
              <span className="block text-emerald-400">Digital Future</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10">
              Cutting-edge technology solutions designed to scale your business and drive measurable results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <button className="bg-emerald-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-600 transition-colors">
                Start Now
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-slate-900 transition-all">
                View Solutions
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-12 pt-8 border-t border-slate-700">
              <div>
                <div className="text-4xl font-bold text-white">12K+</div>
                <div className="text-slate-400 mt-1">Active Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white">600+</div>
                <div className="text-slate-400 mt-1">Projects</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white">99.9%</div>
                <div className="text-slate-400 mt-1">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Visual Design */}
          <div className="relative hidden lg:flex items-center justify-center">
            {/* Main container with icons */}
            <div className="relative w-full max-w-lg h-[500px]">
              {/* Center large circle with icon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/50 z-10">
                <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>

              {/* Orbiting icons */}
              {/* Top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center border-2 border-emerald-500/50 shadow-lg">
                <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>

              {/* Right */}
              <div className="absolute top-1/2 right-0 -translate-y-1/2 w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center border-2 border-blue-500/50 shadow-lg">
                <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>

              {/* Bottom */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center border-2 border-purple-500/50 shadow-lg">
                <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>

              {/* Left */}
              <div className="absolute top-1/2 left-0 -translate-y-1/2 w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center border-2 border-cyan-500/50 shadow-lg">
                <svg className="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>

              {/* Decorative lines connecting icons */}
              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                <line x1="50%" y1="15%" x2="50%" y2="50%" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="2" strokeDasharray="5,5" />
                <line x1="50%" y1="50%" x2="85%" y2="50%" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="2" strokeDasharray="5,5" />
                <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="rgba(168, 85, 247, 0.2)" strokeWidth="2" strokeDasharray="5,5" />
                <line x1="50%" y1="50%" x2="15%" y2="50%" stroke="rgba(6, 182, 212, 0.2)" strokeWidth="2" strokeDasharray="5,5" />
              </svg>

              {/* Floating geometric shapes */}
              <div className="absolute -top-8 -right-8 w-24 h-24 border-4 border-emerald-500/20 rounded-full animate-pulse" />
              <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-blue-500/10 rotate-45" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;