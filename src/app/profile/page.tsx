'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Building2,
    Users,
    Lightbulb,
    Target,
    PenTool,
    Briefcase,
    Zap
} from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black pt-32 pb-24 font-sans selection:bg-[#a855f7] selection:text-white overflow-hidden relative">
            {/* Background Pastels */}
            <div className="fixed top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[#f5d0e3]/30 blur-[150px] rounded-full pointer-events-none" />
            <div className="fixed bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-[#d8dcf2]/30 blur-[150px] rounded-full pointer-events-none" />
            <div className="fixed top-[40%] left-[30%] w-[600px] h-[600px] bg-[#fce0d8]/20 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-black hover:border-gray-300 transition-colors text-xs font-bold uppercase tracking-widest mb-16 shadow-sm">
                    <ArrowLeft size={14} /> Back to Home
                </Link>

                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-32 text-center max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f4e2ed] text-[#c87aa9] rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-8 shadow-sm">
                        <Building2 size={14} /> Our Profile
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8 text-gray-900">
                        The Engine <br /> Behind <span className="text-[#a855f7] italic font-normal">Viral UGC.</span>
                    </h1>
                    <p className="text-xl text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
                        We are the premier marketplace connecting top-tier scriptwriters with high-growth e-commerce brands, ensuring every ad performs.
                    </p>
                </motion.div>

                {/* Company & Services Section */}
                <div className="grid md:grid-cols-2 gap-8 mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-white p-12 rounded-[2rem] border border-gray-200 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#e4e9ff] rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110" />
                        <Lightbulb size={40} className="text-[#697ccc] mb-8" />
                        <h2 className="text-3xl font-black tracking-tight text-gray-900 mb-6">What We Are</h2>
                        <p className="text-gray-600 leading-relaxed font-medium mb-6">
                            ScriptFlow is a specialized platform built exclusively for User-Generated Content (UGC) ad scripts. We recognized a massive gap in the industry: brands had great creators but terrible converting scripts.
                        </p>
                        <p className="text-gray-600 leading-relaxed font-medium">
                            We bridge that gap by providing a seamless, escrow-backed marketplace where brands can commission proven direct-response writers to craft their next winning ad angle.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="bg-white p-12 rounded-[2rem] border border-gray-200 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#f4e2ed] rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110" />
                        <Briefcase size={40} className="text-[#c87aa9] mb-8" />
                        <h2 className="text-3xl font-black tracking-tight text-gray-900 mb-6">Our Services</h2>
                        <ul className="space-y-6">
                            {[
                                { title: 'Escrowed Script Briefs', desc: 'Secure funding mechanics to ensure brands only pay for scripts they approve.' },
                                { title: 'Direct Writer Matching', desc: 'Advanced algorithms to pair your brand tone with the perfect specialist.' },
                                { title: 'Performance Market', desc: 'Pre-written, highly-tested hooks and templates available for immediate purchase.' }
                            ].map((service, idx) => (
                                <li key={idx} className="flex gap-4 items-start">
                                    <div className="w-8 h-8 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                                        <Zap size={14} className="text-[#a855f7]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">{service.title}</h4>
                                        <p className="text-sm text-gray-500 font-medium leading-relaxed">{service.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Writers Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-[#111] text-white p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#a855f7]/20 to-[#f15bb5]/20 blur-[100px] rounded-full pointer-events-none" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20">
                                <PenTool size={32} className="text-[#f15bb5]" />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black tracking-tight">What Our Writers Do</h2>
                        </div>

                        <p className="text-xl text-white/70 font-medium leading-relaxed max-w-3xl mb-16">
                            Our writers aren't just copywriters—they are <strong className="text-white">social performance strategists</strong>. They understand platform psychology, TikTok trends, and the meticulous art of direct-response marketing.
                        </p>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    step: '01',
                                    title: 'Hook Engineering',
                                    desc: 'Crafting the crucial 0-3 second patterns designed to stop the scroll, disrupt the timeline, and force attention immediately.',
                                    color: 'text-[#f15bb5]'
                                },
                                {
                                    step: '02',
                                    title: 'Narrative Framing',
                                    desc: 'Building relatable problem-solution arcs, educational mini-vlogs, or aesthetic unboxings tailored to the specific platform.',
                                    color: 'text-[#a855f7]'
                                },
                                {
                                    step: '03',
                                    title: 'Conversion Logic',
                                    desc: 'Seamlessly weaving in value propositions, overcoming objections, and executing definitive calls-to-action that drive clicks.',
                                    color: 'text-[#fc9a84]'
                                }
                            ].map((role, idx) => (
                                <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors backdrop-blur-sm">
                                    <div className={`text-4xl font-black italic mb-6 opacity-80 ${role.color}`}>{role.step}</div>
                                    <h3 className="text-xl font-bold mb-4">{role.title}</h3>
                                    <p className="text-white/50 text-sm leading-relaxed font-medium">{role.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
