import { Shield, Lock, Mail, Zap, Code, Users } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'JWT Authentication',
    description: 'Secure token-based authentication with automatic expiration and refresh capabilities.',
    color: 'from-indigo-500 to-indigo-700',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
  },
  {
    icon: Mail,
    title: 'Email Verification',
    description: 'Automated email verification system with token-based links and expiration handling.',
    color: 'from-purple-500 to-purple-700',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
  {
    icon: Lock,
    title: 'Password Security',
    description: 'Industry-standard bcrypt hashing with salt rounds for maximum password protection.',
    color: 'from-pink-500 to-pink-700',
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/20',
  },
  {
    icon: Users,
    title: 'Role-Based Access',
    description: 'Flexible admin and user roles with middleware-based route protection system.',
    color: 'from-cyan-500 to-cyan-700',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
  },
  {
    icon: Zap,
    title: 'Fast Performance',
    description: 'Built with Next.js App Router for lightning-fast page loads and optimal performance.',
    color: 'from-yellow-500 to-yellow-700',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },
  {
    icon: Code,
    title: 'Easy Integration',
    description: 'Simple API routes and modular components that integrate seamlessly into any project.',
    color: 'from-green-500 to-green-700',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-600 rounded-full opacity-5 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full mb-6">
            <Zap className="w-4 h-4 text-indigo-500" />
            <span className="text-sm text-slate-400">Powerful Features</span>
          </div>
          <h2 className="text-5xl font-extrabold text-white mb-4">
            Everything You Need
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive security toolkit designed to protect your application and your users.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`group relative p-6 rounded-2xl border ${feature.border} ${feature.bg} hover:border-opacity-50 transition cursor-default`}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-linear-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>

              {/* Hover glow */}
              <div className={`absolute inset-0 rounded-2xl bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}