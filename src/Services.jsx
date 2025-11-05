import React from 'react';
import { Lightbulb, Headphones, BookOpen, Zap, Settings, TrendingUp, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Technology Consulting',
      description: 'Strategic guidance to accelerate your digital transformation and drive business growth',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/20',
      hoverBg: 'group-hover:bg-yellow-500/5',
      icon: Lightbulb,
      features: ['Digital Strategy', 'Tech Roadmaps', 'Innovation Labs']
    },
    {
      title: '24/7 Technical Support',
      description: 'Round-the-clock assistance to keep your systems running smoothly and efficiently',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20',
      hoverBg: 'group-hover:bg-emerald-500/5',
      icon: Headphones,
      features: ['Live Chat', 'Emergency Response', 'Monitoring']
    },
    {
      title: 'Software Training',
      description: 'Comprehensive programs to empower your team with cutting-edge technical skills',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      hoverBg: 'group-hover:bg-blue-500/5',
      icon: BookOpen,
      features: ['Workshops', 'Certifications', 'E-Learning']
    },
    {
      title: 'System Implementation',
      description: 'Seamless deployment of enterprise solutions tailored to your business needs',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      hoverBg: 'group-hover:bg-purple-500/5',
      icon: Zap,
      features: ['Quick Deploy', 'Integration', 'Migration']
    },
    {
      title: 'Maintenance & Updates',
      description: 'Proactive care to keep your software optimized and secure at all times',
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20',
      hoverBg: 'group-hover:bg-red-500/5',
      icon: Settings,
      features: ['Regular Updates', 'Bug Fixes', 'Security Patches']
    },
    {
      title: 'Performance Optimization',
      description: 'Enhance speed, efficiency, and user experience across all your platforms',
      color: 'from-indigo-500 to-blue-500',
      bgColor: 'bg-indigo-500/10',
      borderColor: 'border-indigo-500/20',
      hoverBg: 'group-hover:bg-indigo-500/5',
      icon: TrendingUp,
      features: ['Speed Boost', 'Load Testing', 'Analytics']
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-semibold">
              What We Offer
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Comprehensive
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"> Tech Solutions</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            End-to-end services designed to support and elevate your technology journey at every stage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-slate-600 transition-all duration-300 overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative">
                  {/* Icon with gradient background */}
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} text-white mb-6 shadow-lg shadow-black/20`}>
                    <IconComponent size={28} strokeWidth={2} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:bg-gradient-to-r group-hover:from-emerald-400 group-hover:to-cyan-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-400 leading-relaxed mb-6 text-sm">
                    {service.description}
                  </p>

                  {/* Features list */}
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-500">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More Link */}
                  <button className="flex items-center gap-2 text-sm font-semibold text-slate-400 group-hover:text-emerald-400 transition-colors duration-300">
                    Learn More
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>

                  {/* Bottom accent line */}
                  <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r ${service.color} transition-all duration-500`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-2xl">
            <div className="text-left">
              <h3 className="text-lg font-semibold text-white mb-1">Need a custom solution?</h3>
              <p className="text-sm text-slate-400">Let's discuss how we can help your business thrive</p>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 rounded-xl font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all whitespace-nowrap flex items-center gap-2">
              Get Started
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;