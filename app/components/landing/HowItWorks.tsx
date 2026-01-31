import { UserPlus, Mail, Shield, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Create Account',
    description: 'Sign up with your email and password. Our system securely hashes your credentials.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/30',
  },
  {
    number: '02',
    icon: Mail,
    title: 'Verify Email',
    description: 'Receive a verification email and click the link to confirm your identity.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
  },
  {
    number: '03',
    icon: Shield,
    title: 'Secure Login',
    description: 'Log in securely with JWT tokens stored in HttpOnly cookies for maximum protection.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/30',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Access Dashboard',
    description: 'Access your protected dashboard with role-based permissions and full control.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full mb-6">
            <Rocket className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-slate-400">How It Works</span>
          </div>
          <h2 className="text-5xl font-extrabold text-white mb-4">
            Get Started in Minutes
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Simple, straightforward process to get your application secured and running.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              {/* Connector Line (hidden on last) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-14 left-1/2 w-full h-0.5 bg-linear-to-r from-slate-700 to-transparent z-0"></div>
              )}

              {/* Card */}
              <div className={`relative z-10 p-6 rounded-2xl border ${step.border} ${step.bg} text-center`}>
                {/* Number Badge */}
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 border border-slate-700 mb-4">
                  <span className={`text-sm font-bold ${step.color}`}>{step.number}</span>
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="w-14 h-14 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                    <step.icon className={`w-7 h-7 ${step.color}`} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}