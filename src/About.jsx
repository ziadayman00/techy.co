import React from 'react';
import { Zap, Globe, Cpu, Sparkles, Users, Target, Award, TrendingUp } from 'lucide-react';

const About = () => {
  const milestones = [
    { 
      year: '2015', 
      title: 'Company Founded', 
      description: 'Started with a vision to revolutionize tech and empower businesses globally',
      icon: Zap,
      gradient: 'from-yellow-400 to-orange-500'
    },
    { 
      year: '2018', 
      title: 'Global Expansion', 
      description: 'Expanded operations to 5 continents, serving diverse markets worldwide',
      icon: Globe,
      gradient: 'from-blue-400 to-cyan-500'
    },
    { 
      year: '2020', 
      title: 'AI Integration', 
      description: 'Launched AI-powered solutions that transformed industry standards',
      icon: Cpu,
      gradient: 'from-purple-400 to-pink-500'
    },
    { 
      year: '2023', 
      title: 'Market Leader', 
      description: 'Recognized as industry innovator and thought leader in technology',
      icon: Sparkles,
      gradient: 'from-emerald-400 to-green-500'
    },
  ];

  const stats = [
    { 
      number: '12K+', 
      label: 'Active Users',
      gradient: 'from-blue-500 to-cyan-500',
      icon: Users
    },
    { 
      number: '600+', 
      label: 'Projects Completed',
      gradient: 'from-emerald-500 to-green-500',
      icon: Target
    },
    { 
      number: '50+', 
      label: 'Countries Served',
      gradient: 'from-purple-500 to-pink-500',
      icon: Globe
    },
    { 
      number: '99.9%', 
      label: 'Client Satisfaction',
      gradient: 'from-orange-500 to-red-500',
      icon: Award
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-cyan-200/30 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-full text-sm font-semibold shadow-lg">
              Our Story
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Building the Future,
            <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent"> One Innovation at a Time</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We're passionate about turning ideas into reality through innovative software solutions. 
            Our mission is to empower businesses worldwide with cutting-edge technology that drives real results.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={index} 
                className="relative group"
              >
                {/* Background card */}
                <div className="absolute inset-0 bg-gradient-to-br from-white to-slate-50 rounded-2xl border-2 border-slate-200 group-hover:border-slate-300 transition-all duration-300" />
                
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                
                {/* Content */}
                <div className="relative p-8 text-center">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.gradient} text-white mb-4 shadow-lg`}>
                    <IconComponent size={24} strokeWidth={2} />
                  </div>
                  <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-slate-600 font-semibold text-sm">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Journey Timeline */}
        <div className="max-w-6xl mx-auto mb-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-slate-700 text-sm font-semibold mb-4">
              <TrendingUp size={16} />
              Our Journey
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">
              Milestones That Define Us
            </h3>
          </div>

          {/* Timeline with connecting line */}
          <div className="relative">
            {/* Vertical line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-200 via-cyan-200 to-emerald-200" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => {
                const IconComponent = milestone.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <div 
                    key={index} 
                    className={`relative flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Content card */}
                    <div className={`w-full md:w-5/12 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="group bg-white p-8 rounded-2xl border-2 border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-300">
                        <div className={`flex items-center gap-3 mb-4 ${isEven ? 'md:flex-row-reverse md:justify-end' : 'justify-start'}`}>
                          <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${milestone.gradient} text-white shadow-lg`}>
                            <IconComponent size={24} strokeWidth={2} />
                          </div>
                          <span className={`text-2xl font-bold bg-gradient-to-r ${milestone.gradient} bg-clip-text text-transparent`}>
                            {milestone.year}
                          </span>
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                          {milestone.title}
                        </h4>
                        <p className="text-slate-600 leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Center dot */}
                    <div className="hidden md:flex w-2/12 justify-center">
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${milestone.gradient} shadow-lg border-4 border-white`} />
                    </div>
                    
                    {/* Empty space for alternating layout */}
                    <div className="hidden md:block w-5/12" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          
          <div className="relative">
            <div className="inline-block mb-6">
              <div className="px-5 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-emerald-400 text-sm font-semibold">
                Join Our Mission
              </div>
            </div>
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h3>
            <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of businesses worldwide who trust us to deliver innovative solutions that drive growth and success
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 rounded-xl font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2 group">
                Start Your Journey
                <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/10 hover:bg-white/20 border-2 border-white/20 rounded-xl font-semibold text-white backdrop-blur-sm transition-all">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;