import React from 'react';
import { motion } from 'framer-motion';
export function WhyEncotec() {
  const words = [
  'Engineering Precision.',
  'Global Execution.',
  'Reliable Solutions.'];

  return (
    <section className="min-h-screen flex items-center justify-center bg-white py-24 px-4">
      <div className="max-w-7xl mx-auto w-full">
        <div className="space-y-8 md:space-y-12">
          {words.map((word, index) =>
          <motion.h2
            key={index}
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true,
              margin: '-100px'
            }}
            transition={{
              duration: 1,
              delay: index * 0.3,
              ease: 'easeOut'
            }}
            className="text-5xl md:text-8xl font-black text-neutral-900 tracking-tighter">

              {word}
            </motion.h2>
          )}
        </div>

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
          transition={{
            delay: 1.5,
            duration: 1
          }}
          className="mt-24 max-w-2xl ml-auto border-l-4 border-brand-pink pl-8">

          <p className="text-2xl text-neutral-600 leading-relaxed font-light">
            We don't just build infrastructure. We engineer the nervous system
            of the modern world, ensuring power flows where it's needed, when
            it's needed.
          </p>
        </motion.div>
      </div>
    </section>);

}