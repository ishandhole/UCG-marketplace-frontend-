'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Star,
  ArrowRight,
  Play,
  CheckCircle2
} from 'lucide-react';
import Link from 'next/link';

const MOCK_PROJECTS = [
  { id: 1, name: "Summer Skincare Viral Hook", type: "TikTok UGC", brand: "Lumi Gloss", color: "bg-[#eec8e0]", shape: "from-[#c87aa9] to-[#f4e2ed]", delay: 0 },
  { id: 2, name: "Energy Drink Unboxing", type: "Shorts Ad", brand: "G-Force", color: "bg-[#f8d7cf]", shape: "border-b-[#fc9a84]", delay: 1 },
  { id: 3, name: "Fitness App Review", type: "Insta Reel", brand: "FitTracker", color: "bg-[#c8ceed]", shape: "from-[#697ccc] to-[#e4e9ff]", delay: 2 },
  { id: 4, name: "Tech Gadget ASMR", type: "TikTok Ugc", brand: "TechNova", color: "bg-[#e2f0cb]", shape: "from-[#a3c965] to-[#d4e6b5]", delay: 3 },
  { id: 5, name: "Luxury Perfume Visuals", type: "Pinterest Ad", brand: "Aura", color: "bg-[#f4e2ed]", shape: "from-[#f15bb5] to-[#fce4f1]", delay: 4 },
];

export default function LandingPage() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % MOCK_PROJECTS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="relative min-h-screen bg-[#f8f9fa] font-sans selection:bg-[#9b5de5] selection:text-white">
      {/* Navbar */}
      <nav className="absolute top-0 w-full z-[100] px-6 md:px-12 py-6 flex justify-between items-center text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Zap className="text-black fill-black" size={20} />
          </div>
          <span className="text-xl font-bold tracking-tighter">ScriptFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <div className="relative group">
            <span className="text-sm font-semibold hover:text-white/80 transition-colors cursor-pointer py-4 block">Agency ⌵</span>
            <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-72 bg-white text-black p-6 rounded-3xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none group-hover:pointer-events-auto border border-gray-100 z-[110]">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-gray-100"></div>
              <h4 className="font-black text-sm mb-2 tracking-tight">For Brands</h4>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed font-medium">
                Log in to review incoming writer submissions and manage your brand's outgoing script requests.
              </p>
              <Link href="/auth?role=brand" className="block text-center w-full px-4 py-3 bg-gradient-to-r from-[#a855f7] to-[#d8dcf2] text-white text-[10px] uppercase tracking-widest font-bold rounded-xl hover:opacity-90 transition-opacity shadow-md">
                Brand Login →
              </Link>
            </div>
          </div>

          <div className="relative group">
            <Link href="/auth?role=writer" className="text-sm font-semibold hover:text-white/80 transition-colors cursor-pointer py-4 block">Service ⌵</Link>
            <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-72 bg-white text-black p-6 rounded-3xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none group-hover:pointer-events-auto border border-gray-100 z-[110]">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-gray-100"></div>
              <h4 className="font-black text-sm mb-2 tracking-tight">Writing Service</h4>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed font-medium">
                View open brand positions, pitch your custom scripts, name your price, and get paid directly to escrow.
              </p>
              <Link href="/auth?role=writer" className="block text-center w-full px-4 py-3 bg-gradient-to-r from-[#a855f7] to-[#d8dcf2] text-white text-[10px] uppercase tracking-widest font-bold rounded-xl hover:opacity-90 transition-opacity shadow-md">
                Writer Login →
              </Link>
            </div>
          </div>

          <div className="relative group">
            <span className="text-sm font-semibold hover:text-white/80 transition-colors cursor-pointer py-4 block">Resources ⌵</span>
            <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-80 bg-white text-black p-6 rounded-3xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none group-hover:pointer-events-auto border border-gray-100 z-[110]">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-gray-100"></div>

              <div className="space-y-6">
                <Link href="/auth" className="block group/link">
                  <h4 className="font-black text-sm text-gray-900 group-hover/link:text-[#a855f7] transition-colors mb-1">🎣 Creator Hook Library</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                    A database of 500+ proven, scroll-stopping hooks categorized by industry and format.
                  </p>
                </Link>

                <div className="h-px bg-gray-100 w-full" />

                <Link href="/pricing" className="block group/link">
                  <h4 className="font-black text-sm text-gray-900 group-hover/link:text-green-500 transition-colors mb-1">💸 Dynamic Pricing Guide</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                    Real-time script pricing based directly on active brands and e-commerce companies using our platform.
                  </p>
                </Link>

                <div className="h-px bg-gray-100 w-full" />

                <Link href="/subscribe" className="block group/link">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-black text-sm text-gray-900 group-hover/link:text-blue-500 transition-colors mb-1">📈 AI Trend & ROI Analysis</h4>
                    <span className="bg-[#a855f7]/10 text-[#a855f7] border border-[#a855f7]/20 text-[8px] uppercase tracking-wider font-bold px-2 py-1 rounded shadow-sm">Pro Sub</span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                    A subscription tool for companies to securely plug in their ad accounts and profit data to forecast future growth and script trends.
                  </p>
                </Link>
              </div>

            </div>
          </div>
          <div className="relative group">
            <span className="text-sm font-semibold hover:text-white/80 transition-colors cursor-pointer py-4 block">Contact ⌵</span>
            <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-72 bg-white text-black p-6 rounded-3xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none group-hover:pointer-events-auto border border-gray-100 z-[110]">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-gray-100"></div>

              <div className="space-y-6">
                <Link href="/contact?reason=enterprise" className="block group/link">
                  <h4 className="font-black text-sm text-gray-900 group-hover/link:text-[#f15bb5] transition-colors mb-1">🏢 Enterprise Sales</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                    Need 50+ scripts a month? Talk to our managed services team about custom pipeline integrations.
                  </p>
                </Link>

                <div className="h-px bg-gray-100 w-full" />

                <Link href="/contact?reason=support" className="block group/link">
                  <h4 className="font-black text-sm text-gray-900 group-hover/link:text-blue-500 transition-colors mb-1">🤝 Creator Support</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                    Questions about escrow payouts, disputing a brand revision, or updating your portfolio?
                  </p>
                </Link>

                <div className="h-px bg-gray-100 w-full" />

                <Link href="/contact?reason=media" className="block group/link">
                  <h4 className="font-black text-sm text-gray-900 group-hover/link:text-[#a855f7] transition-colors mb-1">🎙️ Media & Affiliates</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                    Reach out for podcast interviews, press kits, or our 20% recurring affiliate program.
                  </p>
                </Link>
              </div>

            </div>
          </div>
          <div className="flex items-center gap-3 ml-4">
            <Link href="/auth" className="text-sm font-bold px-6 py-2.5 border border-white/30 rounded-full hover:bg-white hover:text-black transition-all">
              Get started
            </Link>
            <button className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <Zap size={16} />
            </button>
          </div>
        </div>
      </nav>

      {/* Top Dark Hero section with Pastel Purple Blend */}
      <section
        className="relative pt-40 pb-48 px-6 md:px-12 overflow-hidden flex flex-col justify-center min-h-[90vh]"
        style={{ background: 'linear-gradient(180deg, #050505 0%, #050505 45%, #a855f7 85%, #f8f9fa 100%)' }}
      >
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-[#f15bb5] animate-pulse" />
              <span className="text-sm font-medium opacity-80">The UGC Marketplace 🔥</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
              Viral Scripts. <br />
              Faster. <br />
              With Our <br />
              Expertise!
            </h1>
          </motion.div>

          <motion.div
            className="flex flex-col items-start lg:items-end justify-center h-full pt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-base text-white/90 mb-8 max-w-sm lg:text-right font-medium">
              The first marketplace dedicated entirely to high-performance UGC ad scripts. <br /><br />
              Brands post briefs. Top writers compete. You scale.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Link href="/auth?role=writer" className="px-8 py-3.5 bg-white text-black font-semibold rounded-full hover:scale-105 transition-all shadow-xl">
                Schedule Call
              </Link>
              <Link href="/auth?role=brand" className="text-sm font-semibold underline underline-offset-4 hover:text-white/80 transition-all">
                View Case Study
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Pastel Shapes grouped like the image */}
        <div className="absolute right-4 md:right-16 -bottom-8 md:bottom-16 flex gap-3 z-30">
          <div className="w-20 h-20 md:w-28 md:h-28 bg-[#f5d0e3] rounded-2xl flex items-center justify-center transform hover:scale-105 transition shadow-lg relative overflow-hidden backdrop-blur-md border border-white/20">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-tr from-[#d47fae] to-[#fce4f1] rounded-full shadow-inner blur-[1px]"></div>
          </div>
          <div className="w-20 h-20 md:w-28 md:h-28 bg-[#fce0d8] rounded-2xl flex items-center justify-center transform hover:scale-105 transition shadow-lg relative overflow-hidden backdrop-blur-md border border-white/20">
            <div className="w-0 h-0 border-l-[20px] md:border-l-[30px] border-l-transparent border-b-[35px] md:border-b-[50px] border-b-[#fba38f] border-r-[20px] md:border-r-[30px] border-r-transparent drop-shadow-lg blur-[1px]"></div>
          </div>
          <div className="w-20 h-20 md:w-28 md:h-28 bg-[#d8dcf2] rounded-2xl flex items-center justify-center transform hover:scale-105 transition shadow-lg relative overflow-hidden backdrop-blur-md border border-white/20">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-tr from-[#7c8fdb] to-[#eaedff] rounded-full shadow-inner blur-[1px]"></div>
          </div>
        </div>

        {/* Reviews snippet */}
        <div className="hidden md:flex absolute bottom-16 left-32 items-center gap-6 z-20">
          <div className="flex -space-x-4">
            <img src="https://i.pravatar.cc/100?img=1" alt="Avatar" className="w-12 h-12 rounded-full border-2 border-[#a855f7] object-cover" />
            <img src="https://i.pravatar.cc/100?img=2" alt="Avatar" className="w-12 h-12 rounded-full border-2 border-[#a855f7] object-cover" />
            <img src="https://i.pravatar.cc/100?img=3" alt="Avatar" className="w-12 h-12 rounded-full border-2 border-[#a855f7] object-cover" />
          </div>
          <div>
            <div className="flex text-[#ffb800] text-sm mb-1">
              <Star className="fill-current w-4 h-4" />
              <Star className="fill-current w-4 h-4" />
              <Star className="fill-current w-4 h-4" />
              <Star className="fill-current w-4 h-4" />
              <Star className="fill-current w-4 h-4" />
            </div>
            <div className="text-sm font-bold text-black drop-shadow-sm">18,921 (reviews)</div>
          </div>
          <Link href="/profile" className="text-sm font-bold text-black ml-8 underline underline-offset-4 decoration-2 decoration-black/50 hover:decoration-black">See Our Profile →</Link>
        </div>
      </section>

      {/* Light Section - About */}
      <section className="py-24 px-6 md:px-12 bg-[#f8f9fa] text-black">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-gray-200 bg-white rounded-md text-[10px] font-bold tracking-[0.2em] mb-12 shadow-sm">
            <div className="grid grid-cols-2 gap-[2px]">
              <div className="w-1.5 h-1.5 bg-black"></div><div className="w-1.5 h-1.5 bg-black"></div>
              <div className="w-1.5 h-1.5 bg-black"></div><div className="w-1.5 h-1.5 bg-black"></div>
            </div>
            ABOUT US
          </div>

          <div className="grid lg:grid-cols-2 gap-16 mb-24">
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] text-gray-900 tracking-tight">
              An On-Demand <br />
              Agency Built for <span className="text-[#a855f7]">Speed.</span>
            </h2>
            <div className="flex flex-col justify-center">
              <p className="text-lg font-semibold text-gray-600 max-w-md leading-relaxed">
                Traditional ad agencies are slow, expensive, and outdated. We connect brands directly with the top 1% of UGC scriptwriters via a decentralized, high-performance marketplace.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#fce4f1] text-[#c87aa9] flex items-center justify-center font-bold text-xl shrink-0 mt-1">1</div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Vetted Top 1% Talent</h4>
                  <p className="text-sm font-medium text-gray-500 leading-relaxed">We don't just rely on open-market freelancers; we vet the top UGC creators and copywriters in the industry.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#e4e9ff] text-[#697ccc] flex items-center justify-center font-bold text-xl shrink-0 mt-1">2</div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Unmatched Speed to Market</h4>
                  <p className="text-sm font-medium text-gray-500 leading-relaxed">Go from submitting a brief to a ready-to-test UGC script in hours, allowing you to test creatives faster.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#eefcf2] text-green-600 flex items-center justify-center font-bold text-xl shrink-0 mt-1">3</div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Risk-Free Escrow Workflow</h4>
                  <p className="text-sm font-medium text-gray-500 leading-relaxed">Built-in revisions and strictly escrowed payments ensure you only pay when the script meets your standards.</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-xl shadow-gray-200/50">
              <h3 className="text-2xl font-black text-gray-900 mb-6 italic">Not Just a Marketplace</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-10 font-medium">
                We are your automated creative agency. Whether you need a punchy Gen-Z TikTok hook or an elaborate YouTube ad breakdown, our network of elite scriptwriters scales your content effortlessly without retainer fees.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
                <div>
                  <div className="text-4xl font-black text-black tracking-tight mb-1">4.8x</div>
                  <div className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Avg ROI Increase</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-black tracking-tight mb-1">10k+</div>
                  <div className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Scripts Handled</div>
                </div>
              </div>

              <Link href="/auth?role=brand" className="inline-block mt-10 w-full px-6 py-4 bg-black text-white text-sm font-bold text-center rounded-xl hover:bg-black/80 transition-all shadow-md">
                Build Your Brand
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Light Section - Best Project */}
      <section className="py-24 px-6 md:px-12 bg-white text-black">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div className="flex justify-between items-end mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-gray-200 bg-[#f8f9fa] rounded-md text-[10px] font-bold tracking-[0.2em] mb-8 shadow-sm">
                <div className="grid grid-cols-2 gap-[2px]">
                  <div className="w-1.5 h-1.5 bg-black"></div><div className="w-1.5 h-1.5 bg-black"></div>
                  <div className="w-1.5 h-1.5 bg-black"></div><div className="w-1.5 h-1.5 bg-black"></div>
                </div>
                BEST PROJECT
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] text-gray-900 tracking-tight">
                The Best Project <br />
                <span className="text-[#8c91b5]">Tailored Just for You</span>
              </h2>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400 max-w-xs mb-6 inline-block text-left">
                Seamless integration boosts collaboration and makes learning enjoyable and effective, encouraging deeper
              </p>
              <div>
                <Link href="/auth?role=brand" className="inline-block px-6 py-3 bg-black text-white text-sm font-bold text-center rounded-full hover:bg-black/80 transition-all shadow-md">
                  View All Project
                </Link>
              </div>
            </div>
          </div>

          {/* Flowing Animated Project List */}
          <div className="relative overflow-hidden w-full h-[550px] rounded-3xl">
            <div className="absolute inset-0 flex items-center transition-transform duration-1000 ease-in-out gap-8 px-6"
              style={{ transform: `translateX(calc(-${activeIndex * 30}% + 20px))` }}
            >
              {MOCK_PROJECTS.map((proj, idx) => {
                const isActive = idx === activeIndex;
                const isNear = Math.abs(idx - activeIndex) <= 1;

                return (
                  <div
                    key={proj.id}
                    className={`shrink-0 transition-all duration-700 w-[320px] md:w-[380px] ${isActive ? 'scale-100 opacity-100' : isNear ? 'scale-90 opacity-60' : 'scale-75 opacity-30'
                      }`}
                  >
                    <div className={`${proj.color} rounded-3xl overflow-hidden aspect-[4/5] relative flex flex-col justify-end p-6 shadow-2xl transition-all duration-300`}>
                      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center">
                        {proj.id === 2 ? (
                          <div className={`w-0 h-0 border-l-[60px] border-l-transparent border-b-[100px] ${proj.shape} border-r-[60px] border-r-transparent drop-shadow-2xl blur-[0.5px] ${isActive ? 'animate-pulse' : ''}`}></div>
                        ) : proj.id === 4 ? (
                          <div className={`w-36 h-36 bg-gradient-to-tr ${proj.shape} rounded-2xl rotate-12 shadow-2xl blur-[0.5px] ${isActive ? 'animate-bounce' : ''}`}></div>
                        ) : (
                          <div className={`w-40 h-40 bg-gradient-to-tr ${proj.shape} rounded-full shadow-2xl blur-[0.5px] ${isActive ? 'animate-pulse' : ''}`}></div>
                        )}
                      </div>

                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute top-6 right-6 p-3 bg-white text-black rounded-full shadow-lg"
                        >
                          <CheckCircle2 className="text-green-500" size={24} />
                        </motion.div>
                      )}

                      <div className="relative z-10 text-white flex flex-col gap-2 mt-auto bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-green-300">Completed</span>
                        </div>
                        <span className="text-2xl font-bold leading-tight">{proj.name}</span>
                        <div className="flex items-center justify-between mt-4">
                          <span className="text-sm font-medium text-white/80">{proj.brand}</span>
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full text-xs font-bold text-white">
                            {proj.type}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
