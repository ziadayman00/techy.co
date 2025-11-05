import React from 'react';
import { Cloud, Cpu, Code2, Shield, BarChart3, Workflow, ChevronRight } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    { 
      title: 'Cloud Platform', 
      description: 'Scalable infrastructure for modern applications with enterprise-grade reliability',
      color: 'from-blue-500 to-blue-600',
      accentColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      bgGradient: 'from-blue-50 to-blue-100/50',
      icon: Cloud,
      stats: '99.9% Uptime'
    },
    { 
      title: 'AI Automation', 
      description: 'Intelligent workflows that save time and resources through machine learning',
      color: 'from-purple-500 to-purple-600',
      accentColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      bgGradient: 'from-purple-50 to-purple-100/50',
      icon: Cpu,
      stats: '70% Faster'
    },
    { 
      title: 'Custom Development', 
      description: 'Bespoke software tailored to your specific business requirements',
      color: 'from-emerald-500 to-emerald-600',
      accentColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      bgGradient: 'from-emerald-50 to-emerald-100/50',
      icon: Code2,
      stats: 'Fully Tailored'
    },
    { 
      title: 'Cybersecurity', 
      description: 'Advanced protection for your digital assets with real-time monitoring',
      color: 'from-red-500 to-red-600',
      accentColor: 'bg-red-50',
      textColor: 'text-red-600',
      bgGradient: 'from-red-50 to-red-100/50',
      icon: Shield,
      stats: '24/7 Protected'
    },
    { 
      title: 'Data Analytics', 
      description: 'Transform raw data into actionable business insights and intelligence',
      color: 'from-cyan-500 to-cyan-600',
      accentColor: 'bg-cyan-50',
      textColor: 'text-cyan-600',
      bgGradient: 'from-cyan-50 to-cyan-100/50',
      icon: BarChart3,
      stats: 'Real-time'
    },
    { 
      title: 'DevOps', 
      description: 'Streamlined development and deployment for continuous delivery',
      color: 'from-orange-500 to-orange-600',
      accentColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      bgGradient: 'from-orange-50 to-orange-100/50',
      icon: Workflow,
      stats: 'CI/CD Ready'
    },
  ];

  return (
    <section id="solutions" className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-white border-2 border-slate-200 rounded-full text-slate-700 text-sm font-semibold shadow-sm">
              Our Solutions
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Powerful Tools for
            <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent"> Modern Business</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive software solutions designed to transform and accelerate your digital operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const IconComponent = solution.icon;
            return (
              <div
                key={index}
                className="group relative bg-white p-8 rounded-3xl border-2 border-slate-200 hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${solution.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                {/* Top accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${solution.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
                
                <div className="relative">
                  {/* Icon container */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${solution.color} text-white shadow-lg`}>
                      <IconComponent size={32} strokeWidth={2} />
                    </div>
                    <div className={`px-3 py-1 rounded-full ${solution.accentColor} bg-opacity-10 border border-current ${solution.textColor} text-xs font-bold`}>
                      {solution.stats}
                    </div>
                  </div>
                  
                  <h3 className={`text-2xl font-bold text-slate-900 mb-3 group-hover:${solution.textColor} transition-colors`}>
                    {solution.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {solution.description}
                  </p>

                  {/* Learn more link */}
                  <div className={`flex items-center gap-2 ${solution.textColor} font-semibold text-sm`}>
                    <span>Explore Solution</span>
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </div>

                  {/* Bottom corner decoration */}
                  <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br ${solution.color} opacity-0 group-hover:opacity-5 rounded-tl-full transition-opacity duration-300`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
          
          <div className="relative">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
              Discover how our solutions can drive innovation and growth for your organization
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 rounded-xl font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2">
                Schedule a Demo
                <ChevronRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white/10 hover:bg-white/20 border-2 border-white/20 rounded-xl font-semibold text-white backdrop-blur-sm transition-all">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;