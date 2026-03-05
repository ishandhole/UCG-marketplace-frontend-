'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Terminal,
    Code2,
    Layout,
    ShieldCheck,
    Zap,
    ArrowUpRight,
    TrendingUp,
    CreditCard,
    UserCheck
} from 'lucide-react';
import Link from 'next/link';

const PLAN_DATA = [
    {
        role: 'Dev 1',
        category: 'Frontend Engineer — Next.js + Tailwind',
        items: [
            { id: 'Setup', desc: 'Next.js 14 App Router, Tailwind config, folder structure, global layout, navbar', icon: Layout },
            { id: 'Auth UI', desc: 'Register, login, role picker — Supabase client, JWT storage, protected routes', icon: ShieldCheck },
            { id: 'Brand UI', desc: 'Post brief form, brand dashboard (my briefs, submissions list, approve/reject buttons)', icon: Zap },
        ]
    },
    {
        role: 'UGC Script Marketplace',
        category: 'POA: Feb 24 — Mar 3, 2026 | Team of 3',
        items: [
            { id: 'Writer UI', desc: 'Browse briefs feed, brief detail + script submission form, my submissions + status', icon: Code2 },
            { id: 'Profiles', desc: 'Public writer profile, brand profile, ratings display', icon: UserCheck },
            { id: 'Stripe UI', desc: 'Checkout redirect for brands, Stripe Connect onboarding for writers', icon: CreditCard },
            { id: 'Polish', desc: 'Empty states, loading skeletons, error boundaries, mobile responsiveness', icon: TrendingUp },
        ]
    }
];

export default function BlueprintPage() {
    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black p-6 md:p-20 relative overflow-hidden font-sans selection:bg-[#a855f7] selection:text-white">
            {/* Background Kinetic Text */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden select-none opacity-5">
                <h1 className="text-[30vw] font-black italic tracking-tighter absolute -left-20 top-0 text-gray-900">STATUS</h1>
                <h1 className="text-[30vw] font-black italic tracking-tighter absolute -right-20 bottom-0 text-[#a855f7]">V.01</h1>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div>
                        <div className="flex items-center gap-2 text-[#697ccc] font-bold text-[10px] uppercase tracking-[0.4em] mb-4 bg-[#e4e9ff] px-3 py-1 rounded-md w-fit">
                            <Terminal size={14} /> System Architecture & Roadmap
                        </div>
                        <h1 className="text-8xl font-black tracking-tighter uppercase italic leading-none text-gray-900">Blue<span className="text-gray-300">Print</span></h1>
                    </div>
                    <Link href="/" className="px-8 py-4 bg-black text-white font-bold uppercase text-[10px] tracking-widest rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-xl">
                        Home <ArrowUpRight size={16} />
                    </Link>
                </div>

                {/* The "Table" Reimagined as Kinetic Grid */}
                <div className="space-y-12">
                    {PLAN_DATA.map((section, sIdx) => (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: sIdx * 0.2 }}
                            key={sIdx}
                            className="overflow-hidden bg-white border border-gray-200 rounded-3xl shadow-sm hover:shadow-lg transition-all"
                        >
                            {/* Role Header */}
                            <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-100">
                                <div className="p-10 bg-[#f4e2ed]/40 border-r border-gray-100 flex items-center">
                                    <h2 className="text-3xl font-black italic tracking-tighter uppercase text-[#c87aa9]">{section.role}</h2>
                                </div>
                                <div className="col-span-3 p-10 bg-white flex items-center">
                                    <h3 className="text-xl font-bold text-gray-500 tracking-tight">{section.category}</h3>
                                </div>
                            </div>

                            {/* Task Rows */}
                            <div className="divide-y divide-gray-100">
                                {section.items.map((item, iIdx) => (
                                    <motion.div
                                        whileHover={{ backgroundColor: '#f9fafb' }}
                                        key={iIdx}
                                        className="grid grid-cols-1 md:grid-cols-4 group"
                                    >
                                        <div className="p-8 border-r border-gray-100 flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#697ccc] group-hover:scale-110 group-hover:bg-[#e4e9ff] transition-all">
                                                <item.icon size={20} />
                                            </div>
                                            <span className="text-sm font-bold uppercase tracking-widest text-gray-900">{item.id}</span>
                                        </div>
                                        <div className="col-span-3 p-8 flex items-center px-12">
                                            <p className="text-lg text-gray-500 group-hover:text-gray-900 transition-colors font-medium">{item.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Footer Polish */}
                <div className="mt-40 grid md:grid-cols-3 gap-8">
                    <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-12 text-center group hover:border-[#697ccc] transition-colors relative overflow-hidden">
                        <div className="absolute inset-x-0 bottom-0 h-1bg-gradient-to-r from-transparent via-[#697ccc] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="text-6xl font-black mb-2 italic text-[#697ccc]">100%</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Next.js Native</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-12 text-center group hover:border-[#a855f7] transition-colors relative overflow-hidden">
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#a855f7] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="text-6xl font-black mb-2 italic text-[#a855f7]">SUPA</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Integrated Backend</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-12 text-center group hover:border-[#fc9a84] transition-colors relative overflow-hidden">
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#fc9a84] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="text-6xl font-black mb-2 italic text-[#fc9a84]">STRIPE</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Financial Gateway</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
