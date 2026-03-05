'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, TrendingUp, Users, Building2, Zap } from 'lucide-react';
import Link from 'next/link';

export default function PricingGuidePage() {
    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black flex flex-col font-sans selection:bg-green-500 selection:text-white">
            {/* Nav / Header */}
            <nav className="fixed w-full z-50 p-6 flex justify-between items-center bg-[#f8f9fa]/80 backdrop-blur-xl border-b border-gray-200">
                <div className="flex items-center gap-3">
                    <Link href="/" className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                        <Zap className="text-white fill-white" size={20} />
                    </Link>
                    <span className="text-xl font-bold tracking-tighter text-gray-900">ScriptFlow</span>
                </div>
                <Link href="/" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors">
                    <ArrowLeft size={14} /> Back to Hub
                </Link>
            </nav>

            {/* Main Content */}
            <main className="flex-1 pt-32 pb-24 px-6 md:px-12 max-w-6xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-3xl mx-auto mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 border border-green-200 text-[10px] font-bold uppercase tracking-widest text-green-700 mb-6">
                        <TrendingUp size={12} /> Open Market Data
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[1.1] text-gray-900">
                        Dynamic <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-400">Pricing</span> Guide.
                    </h1>
                    <p className="text-gray-500 font-medium text-lg md:text-xl leading-relaxed">
                        Industry-standard UGC script rates. Compare what independent creators charge directly versus what established agencies bill for the exact same ad formats.
                    </p>
                </motion.div>

                {/* Pricing Comparison Grid */}
                <div className="grid lg:grid-cols-2 gap-8 mb-20">

                    {/* Creators Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white border border-gray-200 rounded-[2.5rem] p-10 shadow-xl shadow-gray-200/50 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl group-hover:bg-green-500/10 transition-colors" />

                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 bg-green-100 border border-green-200 text-green-600 rounded-2xl flex items-center justify-center shadow-inner">
                                <Users size={32} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black tracking-tight text-gray-900">Direct Writers</h2>
                                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Independent UGC Creators</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {[
                                { tier: 'Junior Copywriter', rate: '$50 - $150', desc: 'Per 30-second script. Great for testing new angles and high volume hooks.' },
                                { tier: 'Pro UGC Scripter', rate: '$150 - $350', desc: 'Per 60-second script. Proven track record, detailed visual direction, multiple hooks.' },
                                { tier: 'Elite Direct Response', rate: '$400 - $800+', desc: 'Per script package. Includes competitor research, casting notes, and guaranteed ROI frameworks.' }
                            ].map((item, idx) => (
                                <div key={idx} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-green-200 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-gray-900">{item.tier}</h3>
                                        <span className="font-black text-green-600 bg-green-100 px-3 py-1 rounded-full text-sm">{item.rate}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 font-medium">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t border-gray-100">
                            <ul className="space-y-3">
                                {[
                                    'Direct communication loop',
                                    'No retainer fees or middle-men',
                                    'Fast turnaround (24-48 hours)',
                                ].map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-semibold text-gray-600">
                                        <CheckCircle2 size={16} className="text-green-500" /> {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    {/* Agencies Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gray-900 border border-gray-800 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group text-white"
                    >
                        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors" />

                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 bg-white/10 border border-white/20 text-white rounded-2xl flex items-center justify-center shadow-inner backdrop-blur-md">
                                <Building2 size={32} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black tracking-tight text-white">Traditional Agencies</h2>
                                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Creative Production Firms</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {[
                                { tier: 'Boutique Studio', rate: '$1,500 - $3,000', desc: 'Monthly retainer covering 4-8 scripts. Usually involves account managers and slower turnarounds.' },
                                { tier: 'Mid-Market Agency', rate: '$3,000 - $8,000', desc: 'Monthly retainer for high volume. Strategy is included, but scripts are often outsourced to junior freelancers.' },
                                { tier: 'Enterprise Firm', rate: '$10,000+', desc: 'Full-service operation. High overhead costs baked directly into your script pricing.' }
                            ].map((item, idx) => (
                                <div key={idx} className="p-5 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-white">{item.tier}</h3>
                                        <span className="font-black text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-sm">{item.rate}</span>
                                    </div>
                                    <p className="text-sm text-gray-400 font-medium">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/10">
                            <ul className="space-y-3">
                                {[
                                    'Account manager bottlenecks',
                                    'Mandatory multi-month retainers',
                                    'Turnaround times of 1-3 weeks',
                                ].map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-semibold text-gray-400">
                                        <div className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center shrink-0">
                                            <div className="w-1.5 h-1.5 bg-gray-600 rounded-full" />
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>

                <div className="text-center">
                    <p className="text-gray-500 font-bold mb-6">Ready to skip the agency fees and source direct?</p>
                    <Link href="/auth?role=brand" className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-black hover:scale-105 transition-all shadow-xl shadow-gray-900/20">
                        Hire Scriptwriters Today <ArrowLeft className="rotate-180" size={16} />
                    </Link>
                </div>

            </main>
        </div>
    );
}
