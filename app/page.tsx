import Navbar from '@/app/components/landing/Navbar';
import Hero from '@/app/components/landing/Hero';
import Features from '@/app/components/landing/Features';
import HowItWorks from '@/app/components/landing/HowItWorks';
import Testimonials from '@/app/components/landing/Testimonials';
import CTA from '@/app/components/landing/CTA';
import Footer from '@/app/components/landing/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}