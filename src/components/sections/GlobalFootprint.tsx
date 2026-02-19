import React from 'react';
import { motion } from 'framer-motion';
export function GlobalFootprint() {
  return (
    <section className="py-32 bg-dark-bg text-white relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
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
            className="text-4xl md:text-6xl font-bold mb-6">

            Connected Intelligence
          </motion.h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            A live network of energy systems operating in synchronization across
            continents.
          </p>
        </div>

        {/* Abstract Map Visualization */}
        <div className="relative h-[400px] md:h-[600px] w-full bg-dark-surface/30 rounded-3xl border border-white/5 backdrop-blur-sm overflow-hidden flex items-center justify-center">
          {/* Map Nodes */}
          {[
          {
            top: '30%',
            left: '20%',
            label: 'North America'
          },
          {
            top: '45%',
            left: '48%',
            label: 'Europe'
          },
          {
            top: '60%',
            left: '75%',
            label: 'Asia Pacific'
          },
          {
            top: '70%',
            left: '30%',
            label: 'South America'
          }].
          map((node, i) =>
          <motion.div
            key={i}
            style={{
              top: node.top,
              left: node.left
            }}
            className="absolute"
            initial={{
              opacity: 0,
              scale: 0
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: i * 0.2
            }}>

              <div className="relative">
                <div className="w-4 h-4 bg-brand-pink rounded-full shadow-[0_0_20px_rgba(233,30,140,0.6)] z-10 relative" />
                <div className="absolute inset-0 bg-brand-pink rounded-full animate-ping opacity-75" />
                <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-mono text-brand-pink/80 tracking-widest uppercase">
                  {node.label}
                </div>
              </div>
            </motion.div>
          )}

          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <motion.path
              d="M200 200 Q 400 100 600 300" // Simplified curve
              stroke="url(#gradient-line)"
              strokeWidth="1"
              fill="none"
              initial={{
                pathLength: 0,
                opacity: 0
              }}
              whileInView={{
                pathLength: 1,
                opacity: 0.3
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 2,
                delay: 1
              }} />

            <defs>
              <linearGradient
                id="gradient-line"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%">

                <stop offset="0%" stopColor="#E91E8C" stopOpacity="0" />
                <stop offset="50%" stopColor="#E91E8C" stopOpacity="1" />
                <stop offset="100%" stopColor="#E91E8C" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute bottom-8 right-8 text-right">
            <div className="text-4xl font-mono font-bold text-white">1,402</div>
            <div className="text-xs text-neutral-500 uppercase tracking-widest">
              Active Nodes
            </div>
          </div>
        </div>
      </div>
    </section>);

}