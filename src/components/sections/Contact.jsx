import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Globe, Check, Phone, MapPin } from 'lucide-react';

// Custom GitHub Icon SVG
const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Custom LinkedIn Icon SVG
const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact({ isActive }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('IDLE'); // IDLE, SENDING, SENT

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setStatus('SENDING');
    setTimeout(() => {
      setStatus('SENT');
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('IDLE'), 3500);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 md:px-24 py-16 relative">
      {/* Decorative Network Grid Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden opacity-20 pointer-events-none">
        <svg
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[120%] h-[120%] animate-pulse duration-10000"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0, 240, 255, 0.06)" strokeWidth="1" />
              <circle cx="40" cy="0" r="1.5" fill="rgba(0, 240, 255, 0.25)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-5xl w-full z-10 grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Column 1: Info (col-span-2) */}
        <div className="lg:col-span-2 flex flex-col justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hud-font text-[10px] uppercase tracking-[0.35em] text-cyber-orange font-bold block mb-2">
              // TELEMETRY SECTION 10: CONTACT
            </span>
            <h2 className="hud-font text-3xl md:text-5xl font-black tracking-widest text-white text-glow-white mb-6">
              CONNECT
            </h2>
            <div className="w-20 h-[2px] bg-cyber-orange mb-8 box-glow-orange" />

            <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light mb-4 max-w-sm">
              Initiate communication linkage. Complete the form coordinate entry to establish secure communication pipelines.
            </p>
          </motion.div>

          {/* Socials / Coordinates */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col gap-5"
          >
            {/* Mail coordinate */}
            <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 uppercase tracking-widest">
              <Mail className="w-5 h-5 text-cyber-cyan" />
              <div>
                <span className="block text-[8px] text-zinc-600">secure.channel</span>
                <a
                  href="mailto:rajasekar.techmindz@gmail.com"
                  className="text-white hover:text-cyber-cyan transition-colors duration-200 clickable text-glow-cyan"
                >
                  rajasekar.techmindz@gmail.com
                </a>
              </div>
            </div>

            {/* Phone coordinate */}
            <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 uppercase tracking-widest">
              <Phone className="w-5 h-5 text-cyber-orange" />
              <div>
                <span className="block text-[8px] text-zinc-600">voice.comms</span>
                <a
                  href="tel:9751184174"
                  className="text-white hover:text-cyber-orange transition-colors duration-200 clickable"
                >
                  9751184174
                </a>
              </div>
            </div>

            {/* Location coordinate */}
            <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 uppercase tracking-widest">
              <MapPin className="w-5 h-5 text-cyber-purple" />
              <div>
                <span className="block text-[8px] text-zinc-600">location.node</span>
                <span className="text-white">Dharmapuri, IN</span>
              </div>
            </div>

            {/* Social Icons Row */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://github.com/RAJTECH01"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg border border-white/5 bg-white/[0.02] text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all duration-300 clickable hover-glow"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/rajasekar-m-14a110350"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg border border-white/5 bg-white/[0.02] text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all duration-300 clickable hover-glow"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Column 2: Form (col-span-3) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="lg:col-span-3 glassmorphism p-8 rounded-xl border border-white/10"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <h3 className="hud-font text-xs uppercase tracking-[0.2em] text-white font-bold mb-3">
              Transmission Terminal
            </h3>

            {/* Name Input */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                sender.identity
              </label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="ENTER FULL NAME"
                className="bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-xs md:text-sm font-mono tracking-wider focus:outline-none focus:border-cyber-orange focus:ring-1 focus:ring-cyber-orange/30 transition-all placeholder:text-zinc-700 uppercase"
              />
            </div>

            {/* Email Input */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                sender.coordinates
              </label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="ENTER EMAIL ADDRESS"
                className="bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-xs md:text-sm font-mono tracking-wider focus:outline-none focus:border-cyber-orange focus:ring-1 focus:ring-cyber-orange/30 transition-all placeholder:text-zinc-700 uppercase"
              />
            </div>

            {/* Message Input */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                transmission.payload
              </label>
              <textarea
                required
                rows="4"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="COMPILE MESSAGE BODY..."
                className="bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-xs md:text-sm font-mono tracking-wider focus:outline-none focus:border-cyber-orange focus:ring-1 focus:ring-cyber-orange/30 transition-all placeholder:text-zinc-700 uppercase resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status !== 'IDLE'}
              className="mt-3 py-3.5 bg-gradient-to-r from-cyber-orange to-cyber-purple hover:from-cyber-cyan hover:to-cyber-purple text-black hover:text-black font-semibold rounded-lg text-xs font-mono tracking-widest flex items-center justify-center gap-2 group transition-all duration-300 shadow-[0_0_15px_rgba(255,92,0,0.12)] hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] clickable"
            >
              {status === 'IDLE' && (
                <>
                  TRANSMIT PAYLOAD
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                </>
              )}
              {status === 'SENDING' && (
                <>
                  TRANSMITTING NODE...
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                </>
              )}
              {status === 'SENT' && (
                <>
                  TRANSMISSION SUCCESS
                  <Check className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
