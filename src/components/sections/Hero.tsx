import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../ui/Button';
import { ActivityIcon, ZapIcon, GlobeIcon, ShieldCheckIcon } from 'lucide-react';
export function Hero() {
  const { scrollY } = useScroll();
  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center pt-20 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-brand-panel rounded-full blur-3xl opacity-60 translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-neutral-100 rounded-full blur-3xl opacity-60 -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          style={{
            opacity
          }}
          className="space-y-8">

          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}>

            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-panel text-brand-pink text-sm font-semibold tracking-wide mb-6">
              ENGINEERING THE FUTURE
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 leading-[1.1] tracking-tight">
              Powering the <br />
              <span className="text-transparent bg-clip-text bg-gradient-brand">
                Next Generation
              </span>{' '}
              <br />
              of Energy Systems.
            </h1>
          </motion.div>

          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: 'easeOut'
            }}
            className="text-xl text-neutral-800/80 max-w-lg leading-relaxed">

            Encotec delivers intelligent energy infrastructure for a sustainable
            world. From consultation to execution, we engineer reliability.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.4,
              ease: 'easeOut'
            }}
            className="flex flex-wrap gap-4 pt-4">

            <Button size="lg" withArrow>
              Explore Solutions
            </Button>
            <Button variant="secondary" size="lg">
              Our Projects
            </Button>
          </motion.div>
        </motion.div>

        {/* Right Floating UI Ecosystem */}
        <div className="relative h-[600px] hidden lg:block">
          {/* Central Energy Core */}
          <motion.div
            style={{
              y: y1
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-2xl shadow-2xl shadow-brand-pink/10 flex flex-col items-center justify-center p-6 z-20 border border-neutral-100">

            <div className="w-16 h-16 rounded-full bg-brand-panel flex items-center justify-center mb-4 text-brand-pink">
              <ZapIcon size={32} />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-2">
              System Active
            </h3>
            <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
              <motion.div
                initial={{
                  width: '0%'
                }}
                animate={{
                  width: '100%'
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut'
                }}
                className="h-full bg-gradient-brand" />

            </div>
            <p className="text-sm text-neutral-500 mt-3">
              Operating at 98.4% efficiency
            </p>
          </motion.div>

          {/* Floating Satellite Cards */}
          <motion.div
            style={{
              y: y2
            }}
            className="absolute top-20 right-10 w-48 bg-white p-4 rounded-xl shadow-xl border border-neutral-100 z-10">

            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <GlobeIcon size={18} />
              </div>
              <span className="font-semibold text-sm">Global Grid</span>
            </div>
            <div className="text-2xl font-bold text-neutral-900">24/7</div>
            <div className="text-xs text-neutral-500">Monitoring active</div>
          </motion.div>

          <motion.div
            animate={{
              y: [0, -20, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1
            }}
            className="absolute bottom-32 left-0 w-52 bg-white p-4 rounded-xl shadow-xl border border-neutral-100 z-30">

            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                <ShieldCheckIcon size={18} />
              </div>
              <span className="font-semibold text-sm">Safety Protocol</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-medium text-neutral-700">
                All systems nominal
              </span>
            </div>
          </motion.div>

          {/* Connecting Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-30">
            <motion.path
              d="M300 300 L450 150"
              stroke="#E91E8C"
              strokeWidth="2"
              strokeDasharray="5 5"
              initial={{
                pathLength: 0
              }}
              animate={{
                pathLength: 1
              }}
              transition={{
                duration: 2,
                delay: 0.5
              }} />

            <motion.path
              d="M300 300 L150 450"
              stroke="#E91E8C"
              strokeWidth="2"
              strokeDasharray="5 5"
              initial={{
                pathLength: 0
              }}
              animate={{
                pathLength: 1
              }}
              transition={{
                duration: 2,
                delay: 0.8
              }} />

          </svg>
        </div>
      </div>
    </section>);

}