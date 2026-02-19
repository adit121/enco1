import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  CpuIcon,
  FactoryIcon,
  LightbulbIcon } from
'lucide-react';
const services = [
{
  title: 'Energy Consultation',
  description:
  'Strategic planning and feasibility studies for large-scale energy infrastructure projects.',
  icon: LightbulbIcon,
  delay: 0
},
{
  title: 'Engineering & Design',
  description:
  'Comprehensive technical design, structural analysis, and system architecture.',
  icon: CpuIcon,
  delay: 0.2
},
{
  title: 'Operations & Maintenance',
  description:
  'Lifecycle management, predictive maintenance, and 24/7 system monitoring.',
  icon: FactoryIcon,
  delay: 0.4
}];

export function Services() {
  return (
    <section className="py-24 bg-neutral-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          className="text-center mb-16">

          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 mb-4">
            Modular Energy Solutions
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Our integrated approach ensures every component of your energy
            system operates at peak efficiency.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 50
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              margin: '-100px'
            }}
            transition={{
              duration: 0.8,
              delay: service.delay,
              ease: 'easeOut'
            }}
            whileHover={{
              y: -10
            }}
            className="bg-brand-panel/30 hover:bg-brand-panel/60 p-8 rounded-2xl border border-brand-pink/10 transition-colors duration-300 group cursor-pointer">

              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-brand-pink shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-3 group-hover:text-brand-pink transition-colors">
                {service.title}
              </h3>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center text-sm font-bold text-neutral-900 group-hover:text-brand-pink transition-colors">
                Learn more{' '}
                <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}