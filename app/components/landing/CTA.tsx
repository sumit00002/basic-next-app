import Link from 'next/link';
import { ArrowRight, Shield } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-24 bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 p-12 text-center">
          {/* Background Effects */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full opacity-5 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full opacity-5 blur-3xl translate-x-1/2 translate-y-1/2"></div>

          {/* Content */}
          <div className="relative z-10">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>

            {/* Text */}
            <h2 className="text-5xl font-extrabold text-white mb-4">
              Ready to Secure Your App?
            </h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Join thousands of developers who trust our authentication system. Get started today with a free account.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="group flex items-center gap-2 px-8 py-4 bg-white text-indigo-700 rounded-xl font-bold text-lg hover:bg-slate-100 transition shadow-lg"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </Link>
              <Link
                href="/login"
                className="px-8 py-4 bg-white/10 border border-white/30 text-white rounded-xl font-semibold text-lg hover:bg-white/20 transition"
              >
                Sign In
              </Link>
            </div>

            {/* Trust Text */}
            <p className="text-white/50 text-sm mt-8">
              No credit card required · Free forever for personal projects
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}