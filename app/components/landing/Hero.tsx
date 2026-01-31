"use client";

import Link from 'next/link';
import { ArrowRight, Shield, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-600 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-600 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-600 rounded-full opacity-10 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full mb-8">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm text-slate-400">Trusted by 10,000+ developers worldwide</span>
        </div>

        {/* Heading */}
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-tight mb-6">
          <span className="block text-white">Secure Your</span>
          <span className="block bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Application
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          A complete authentication system with email verification, JWT tokens, and role-based access control. 
          Built with Next.js and MongoDB for modern web applications.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="group flex items-center gap-2 px-8 py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-indigo-500/25"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </Link>
          <Link
            href="/login"
            className="px-8 py-4 bg-slate-800/50 border border-slate-700 text-white rounded-xl font-semibold text-lg hover:bg-slate-800 transition"
          >
            Sign In
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
          {[
            { icon: Shield, label: 'SSL Encrypted' },
            { icon: Shield, label: 'GDPR Ready' },
            { icon: Shield, label: '99.9% Uptime' },
            { icon: Shield, label: '24/7 Support' },
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-2 text-slate-500">
              <badge.icon className="w-4 h-4 text-indigo-500" />
              <span className="text-sm">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}