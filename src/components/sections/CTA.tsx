import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden flex items-center justify-center">
      {/* Background Gradient Animation */}
      <div className="absolute inset-0 bg-gradient-brand opacity-10" />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-pink/20 rounded-full blur-[100px]" />


      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.h2
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          className="text-5xl md:text-7xl font-bold text-neutral-900 mb-8 tracking-tight">

          Let's Build the <br />
          <span className="text-transparent bg-clip-text bg-gradient-brand">
            Future of Energy
          </span>{' '}
          <br />
          Together.
        </motion.h2>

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
          transition={{
            delay: 0.2
          }}>

          <Button
            size="lg"
            className="text-xl px-10 py-5 shadow-2xl shadow-brand-pink/30"
            withArrow>

            Start Your Project
          </Button>
        </motion.div>

        <footer className="mt-32 border-t border-neutral-200 pt-12 flex flex-col md:flex-row justify-between items-center text-neutral-500 text-sm">
          <div className="font-bold text-neutral-900 text-xl mb-4 md:mb-0">
            ENCOTEC
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-pink transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-brand-pink transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-brand-pink transition-colors">
              Contact
            </a>
          </div>
          <div className="mt-4 md:mt-0">© 2024 Encotec Engineering.</div>
        </footer>
      </div>
    </section>);

}