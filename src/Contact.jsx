import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook, Send, CheckCircle, XCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const contactInfo = [
    { icon: Mail, title: 'Email', value: 'contact@techy.com', color: 'text-emerald-400' },
    { icon: Phone, title: 'Phone', value: '+1 (555) 123-4567', color: 'text-blue-400' },
    { icon: MapPin, title: 'Location', value: 'Silicon Valley, CA', color: 'text-purple-400' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, color: 'hover:bg-blue-600' },
    { name: 'Twitter', icon: Twitter, color: 'hover:bg-sky-500' },
    { name: 'Instagram', icon: Instagram, color: 'hover:bg-pink-600' },
    { name: 'Facebook', icon: Facebook, color: 'hover:bg-blue-700' },
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-semibold">
              Contact Us
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Let's Start a
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"> Conversation</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Have a project in mind? We're here to bring your ideas to life with cutting-edge solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 md:p-10 rounded-3xl shadow-2xl">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3.5 rounded-xl bg-slate-900/50 text-white border ${
                        errors.name ? 'border-red-500' : 'border-slate-600/50'
                      } focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all`}
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="mt-2 text-sm text-red-400 flex items-center gap-1"><XCircle size={14} />{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3.5 rounded-xl bg-slate-900/50 text-white border ${
                        errors.email ? 'border-red-500' : 'border-slate-600/50'
                      } focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="mt-2 text-sm text-red-400 flex items-center gap-1"><XCircle size={14} />{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3.5 rounded-xl bg-slate-900/50 text-white border ${
                      errors.subject ? 'border-red-500' : 'border-slate-600/50'
                    } focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all`}
                    placeholder="What can we help you with?"
                  />
                  {errors.subject && <p className="mt-2 text-sm text-red-400 flex items-center gap-1"><XCircle size={14} />{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`w-full px-4 py-3.5 rounded-xl bg-slate-900/50 text-white border ${
                      errors.message ? 'border-red-500' : 'border-slate-600/50'
                    } focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all resize-none`}
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                  {errors.message && <p className="mt-2 text-sm text-red-400 flex items-center gap-1"><XCircle size={14} />{errors.message}</p>}
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-white flex items-center justify-center gap-2 ${
                    isSubmitting
                      ? 'bg-emerald-600 opacity-70 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/25'
                  } transition-all`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>

                {submitStatus && (
                  <div
                    className={`p-4 rounded-xl text-sm font-medium flex items-center gap-3 ${
                      submitStatus === 'success'
                        ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                        : 'bg-red-500/10 border border-red-500/20 text-red-400'
                    }`}
                  >
                    {submitStatus === 'success' ? (
                      <>
                        <CheckCircle size={20} />
                        Message sent successfully! We'll get back to you soon.
                      </>
                    ) : (
                      <>
                        <XCircle size={20} />
                        Something went wrong. Please try again.
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-2xl hover:border-slate-600 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 bg-slate-900/50 rounded-xl ${info.color}`}>
                        <IconComponent size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-slate-400 mb-1">{info.title}</h3>
                        <p className="text-white font-medium">{info.value}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-2xl">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                Connect With Us
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <button
                      key={index}
                      className={`bg-slate-900/50 border border-slate-700/50 p-4 rounded-xl ${social.color} transition-all cursor-pointer flex flex-col items-center justify-center gap-2 group`}
                    >
                      <IconComponent size={24} className="text-slate-400 group-hover:text-white transition-colors" />
                      <span className="text-xs text-slate-400 group-hover:text-white font-medium transition-colors">{social.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 p-6 rounded-2xl">
              <h3 className="text-lg font-semibold text-white mb-2">Quick Response</h3>
              <p className="text-sm text-slate-400">
                We typically respond within 24 hours during business days. For urgent matters, please call us directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;