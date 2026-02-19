import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2Icon,
  ClipboardListIcon,
  CogIcon,
  HammerIcon } from
'lucide-react';
const steps = [
{
  id: 1,
  title: 'Consultation',
  icon: ClipboardListIcon
},
{
  id: 2,
  title: 'Engineering',
  icon: CogIcon
},
{
  id: 3,
  title: 'Execution',
  icon: HammerIcon
},
{
  id: 4,
  title: 'O&M',
  icon: CheckCircle2Icon
}];

export function Process() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          viewport={{
            once: true
          }}
          className="mb-20">

          <span className="text-brand-pink font-bold tracking-wider uppercase text-sm">
            The Workflow
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mt-2">
            Engineered for Precision
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-neutral-100 -translate-y-1/2 hidden md:block" />
          <motion.div
            initial={{
              width: '0%'
            }}
            whileInView={{
              width: '100%'
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 1.5,
              ease: 'easeInOut'
            }}
            className="absolute top-1/2 left-0 h-0.5 bg-gradient-brand -translate-y-1/2 hidden md:block origin-left" />


          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) =>
            <motion.div
              key={step.id}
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
              transition={{
                duration: 0.5,
                delay: index * 0.3
              }}
              className="flex flex-col items-center text-center md:items-start md:text-left">

                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-white border-4 border-neutral-100 flex items-center justify-center text-neutral-400 z-10 relative transition-colors duration-500 group-hover:border-brand-pink">
                    <motion.div
                    initial={{
                      scale: 0
                    }}
                    whileInView={{
                      scale: 1
                    }}
                    viewport={{
                      once: true
                    }}
                    transition={{
                      delay: index * 0.3 + 0.2,
                      type: 'spring'
                    }}
                    className="absolute inset-0 bg-brand-panel rounded-full scale-0" />

                    <step.icon
                    className="relative z-10 text-brand-pink"
                    size={28} />

                  </div>
                  {/* Pulse Effect */}
                  <motion.div
                  initial={{
                    scale: 1,
                    opacity: 0
                  }}
                  whileInView={{
                    scale: 1.5,
                    opacity: 0
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    delay: index * 0.3 + 0.5,
                    duration: 1,
                    repeat: Infinity
                  }}
                  className="absolute inset-0 bg-brand-pink/20 rounded-full z-0" />

                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  0{step.id}. {step.title}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  Rigorous standards applied at every phase to ensure maximum
                  system integrity.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}