import React from 'react';
import { Hero } from '../components/sections/Hero';
import { TrustStrip } from '../components/sections/TrustStrip';
import { Services } from '../components/sections/Services';
import { Process } from '../components/sections/Process';
import { ProjectShowcase } from '../components/sections/ProjectShowcase';
import { GlobalFootprint } from '../components/sections/GlobalFootprint';
import { WhyEncotec } from '../components/sections/WhyEncotec';
import { LogoStrip } from '../components/sections/LogoStrip';
import { CTA } from '../components/sections/CTA';
export function Home() {
  return (
    <main className="w-full bg-neutral-50 min-h-screen selection:bg-brand-pink selection:text-white">
      {/* Navigation Overlay (Simple) */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-neutral-100">
        <div className="text-2xl font-black tracking-tighter text-neutral-900">
          ENCOTEC
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-neutral-600">
          <a href="#" className="hover:text-brand-pink transition-colors">
            Solutions
          </a>
          <a href="#" className="hover:text-brand-pink transition-colors">
            Projects
          </a>
          <a href="#" className="hover:text-brand-pink transition-colors">
            Company
          </a>
        </div>
        <button className="px-5 py-2 rounded-full bg-neutral-900 text-white text-sm font-medium hover:bg-brand-pink transition-colors duration-300">
          Contact Us
        </button>
      </nav>

      <Hero />
      <TrustStrip />
      <Services />
      <Process />
      <ProjectShowcase />
      <GlobalFootprint />
      <WhyEncotec />
      <LogoStrip />
      <CTA />
    </main>);

}