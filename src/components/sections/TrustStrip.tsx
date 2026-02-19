import React from 'react';
import { motion } from 'framer-motion';
import { AwardIcon, Globe2Icon, UsersIcon, ZapIcon } from 'lucide-react';
const stats = [
{
  label: 'Founded',
  value: '2009',
  icon: AwardIcon
},
{
  label: 'Global Operations',
  value: '14+',
  icon: Globe2Icon
},
{
  label: 'Engineers',
  value: '250+',
  icon: UsersIcon
},
{
  label: 'Power Generated',
  value: '5GW',
  icon: ZapIcon
}];

export function TrustStrip() {
  return (
    <section className="w-full bg-white border-y border-neutral-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              margin: '-50px'
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.1
            }}
            className="flex flex-col items-center justify-center text-center group">

              <div className="mb-3 p-3 rounded-full bg-neutral-50 text-neutral-400 group-hover:text-brand-pink group-hover:bg-brand-panel transition-colors duration-300">
                <stat.icon size={24} />
              </div>
              <span className="text-3xl font-bold text-neutral-900 mb-1 tracking-tight">
                {stat.value}
              </span>
              <span className="text-sm font-medium text-neutral-500 uppercase tracking-wider">
                {stat.label}
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}