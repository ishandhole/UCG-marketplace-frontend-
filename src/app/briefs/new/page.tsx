'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Send,
    DollarSign,
    Target,
    Sparkles,
    Link as LinkIcon
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NewBriefPage() {
    const router = useRouter();
    const [productName, setProductName] = useState('');
    const [url, setUrl] = useState('');
    const [audience, setAudience] = useState('');
    const [angle, setAngle] = useState('');
    const [budget, setBudget] = useState('150');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newBrief = {
            id: 'custom-' + Date.now(),
            brand: productName || 'New Brand',
            logo: (productName || 'NB').substring(0, 2).toUpperCase(),
            title: angle ? `${angle.substring(0, 20)}... Ad` : 'Creator Script Brief',
            category: 'Beauty',
            budget: `$${budget}`,
            deadline: '7 days',
            rating: 5.0,
            color: '#a855f7',
            bgSrc: '#f4e2ed',
            audience: audience || 'Broad Audience',
            angle: angle || 'General UGC Hook',
            tone: 'Authentic & Raw'
        };

        const existing = JSON.parse(localStorage.getItem('scriptflow_custom_briefs') || '[]');
        localStorage.setItem('scriptflow_custom_briefs', JSON.stringify([newBrief, ...existing]));

        router.push('/briefs');
    };
    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black p-6 pt-32 font-sans selection:bg-[#a855f7] selection:text-white">
            <div className="max-w-3xl mx-auto">
                <Link href="/dashboard/brand" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-black hover:border-gray-300 transition-colors text-xs font-bold uppercase tracking-widest mb-12 shadow-sm">
                    <ArrowLeft size={14} /> Back to Dashboard
                </Link>

                <div className="mb-12">
                    <h1 className="text-5xl font-bold tracking-tight mb-4 text-gray-900">Post a <span className="text-[#a855f7]">Brief</span></h1>
                    <p className="text-gray-500 font-medium font-semibold">Details are the fuel for great scripts. Provide as much context as possible.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Product Info */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
                        <div className="flex items-center gap-3 text-[#a855f7] text-xs font-bold uppercase tracking-widest bg-[#f4e2ed]/50 w-fit px-3 py-1.5 rounded-md">
                            <Target size={16} /> 01. Product Information
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-1">Product Name</label>
                            <input value={productName} onChange={e => setProductName(e.target.value)} required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] transition-all placeholder:text-gray-400" placeholder="e.g. Summer Glow Serum" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-1">Product Page URL</label>
                            <div className="relative">
                                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input value={url} onChange={e => setUrl(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-4 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] transition-all placeholder:text-gray-400" placeholder="https://..." />
                            </div>
                        </div>
                    </div>

                    {/* The Brief */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
                        <div className="flex items-center gap-3 text-[#f15bb5] text-xs font-bold uppercase tracking-widest bg-[#fce0d8]/50 w-fit px-3 py-1.5 rounded-md">
                            <Sparkles size={16} /> 02. Creative Direction
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-1">Target Audience</label>
                            <textarea value={audience} onChange={e => setAudience(e.target.value)} required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#f15bb5] focus:ring-1 focus:ring-[#f15bb5] transition-all min-h-[100px] placeholder:text-gray-400" placeholder="Who is this for? e.g. Gen-Z skincare enthusiasts who care about clean beauty..." />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-1">Key Hook Requirements</label>
                            <textarea value={angle} onChange={e => setAngle(e.target.value)} required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#f15bb5] focus:ring-1 focus:ring-[#f15bb5] transition-all min-h-[100px] placeholder:text-gray-400" placeholder="Specific angles to test? e.g. Problem/Solution, Unexpected Fact, ASMR..." />
                        </div>
                    </div>

                    {/* Budget & Payment */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
                        <div className="flex items-center gap-3 text-green-600 text-xs font-bold uppercase tracking-widest bg-green-50 w-fit px-3 py-1.5 rounded-md">
                            <DollarSign size={16} /> 03. Compensation & Escrow
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-1">Budget (USD)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                                    <input type="number" value={budget} onChange={e => setBudget(e.target.value)} required className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-4 text-sm text-gray-900 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all font-bold placeholder:text-gray-400" placeholder="150" />
                                </div>
                                <p className="text-xs text-gray-400 font-medium ml-1">Average script budget is $120 - $250</p>
                            </div>

                            <div className="space-y-3 pt-6 border-t border-gray-100">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-1">Select Payment Method</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3 p-4 border-2 border-[#a855f7] bg-[#f4e2ed]/20 rounded-xl cursor-pointer">
                                        <div className="w-10 h-6 bg-white border border-gray-200 rounded flex items-center justify-center text-[10px] font-black text-blue-800 italic shadow-sm tracking-tighter">VISA</div>
                                        <span className="text-sm font-bold text-gray-900">•••• 4242</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 border border-gray-200 bg-gray-50 rounded-xl cursor-pointer hover:border-gray-300 transition-colors">
                                        <div className="w-10 h-6 bg-white border border-gray-200 rounded flex items-center justify-center text-[10px] font-black text-red-500 italic shadow-sm tracking-tighter">MC</div>
                                        <span className="text-sm font-bold text-gray-500">•••• 5555</span>
                                    </div>
                                </div>
                                <div className="text-xs text-gray-400 font-medium italic mt-2 ml-1">
                                    Funds will be securely held in escrow until you approve the submission.
                                </div>
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-black text-white hover:bg-black/80 transition-all rounded-full flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-widest py-6 shadow-xl">
                        Launch Brief to Creators <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
}
