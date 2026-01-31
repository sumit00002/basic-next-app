import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Full Stack Developer',
    company: 'TechStart Inc.',
    text: 'This auth system saved us weeks of development time. The email verification and JWT setup is incredibly clean and well-structured.',
    avatar: 'SC',
    stars: 5,
    color: 'from-indigo-500 to-purple-500',
  },
  {
    name: 'Marcus Johnson',
    role: 'Startup Founder',
    company: 'CloudBase',
    text: 'Finally a Next.js authentication solution that actually works out of the box. The middleware protection is exactly what we needed.',
    avatar: 'MJ',
    stars: 5,
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Backend Engineer',
    company: 'DataFlow',
    text: 'The role-based access control and admin panel features are outstanding. Our team adopted it immediately with zero issues.',
    avatar: 'ER',
    stars: 5,
    color: 'from-pink-500 to-cyan-500',
  },
  {
    name: 'David Kim',
    role: 'DevOps Lead',
    company: 'SecureNet',
    text: 'Security-first approach with bcrypt hashing and HttpOnly cookies. This is the gold standard for Next.js authentication.',
    avatar: 'DK',
    stars: 5,
    color: 'from-cyan-500 to-indigo-500',
  },
  {
    name: 'Lisa Park',
    role: 'Product Manager',
    company: 'AppVenture',
    text: 'The dashboard and profile pages look amazing. Users love the clean interface and seamless email verification flow.',
    avatar: 'LP',
    stars: 5,
    color: 'from-green-500 to-cyan-500',
  },
  {
    name: 'James Wilson',
    role: 'Solo Developer',
    company: 'Freelance',
    text: 'As a solo dev, this saved me so much time. The modular component structure makes it easy to customize everything.',
    avatar: 'JW',
    stars: 5,
    color: 'from-yellow-500 to-green-500',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600 rounded-full opacity-5 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full mb-6">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm text-slate-400">Testimonials</span>
          </div>
          <h2 className="text-5xl font-extrabold text-white mb-4">
            Loved by Developers
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            See what developers and teams are saying about our authentication system.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group relative p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-400 leading-relaxed mb-6">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-linear-to-br ${t.color} flex items-center justify-center shrink-0`}>
                  <span className="text-sm font-bold text-white">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}