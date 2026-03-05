'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Send,
    FileText,
    Video,
    Eye,
    AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

const MOCK_BRIEFS = [
    {
        id: '01',
        brand: 'Lumi Gloss',
        audience: 'Gen-Z skincare enthusiasts who care about clean beauty and fast results.',
        angle: '"Problem/Solution" transition with emphasis on the 3-second skin glow.',
        tone: 'High-energy, authentic, raw, and minimalist.',
        budget: '$150'
    },
    {
        id: '02',
        brand: 'HydroFit',
        audience: 'Fitness focused individuals who struggle to drink enough water.',
        angle: 'Unboxing and immediate testing with a high-energy voiceover.',
        tone: 'Motivating, athletic, and direct.',
        budget: '$200'
    },
    {
        id: '03',
        brand: 'SleepyTea',
        audience: 'Stressed adults and students with insomnia.',
        angle: 'ASMR nighttime routine focusing on relaxation and brewing the tea.',
        tone: 'Calming, aesthetic, soft-spoken.',
        budget: '$120'
    }
];

function SubmitScriptContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [brief, setBrief] = useState<any>(null);
    const [scriptContent, setScriptContent] = useState('');
    const [visualNotes, setVisualNotes] = useState('');

    const [writerName, setWriterName] = useState('');
    const [requestedPayment, setRequestedPayment] = useState('');
    const [existingSubmission, setExistingSubmission] = useState<any>(null);

    useEffect(() => {
        const id = searchParams.get('id');
        let currentBrief = null;

        if (id) {
            try {
                const saved = JSON.parse(localStorage.getItem('scriptflow_custom_briefs') || '[]');
                const foundCustom = saved.find((b: any) => b.id === id);
                if (foundCustom) {
                    currentBrief = foundCustom;
                }
            } catch (e) { }

            if (!currentBrief) {
                currentBrief = MOCK_BRIEFS.find(b => b.id === id);
            }
        }

        if (!currentBrief) currentBrief = MOCK_BRIEFS[0];

        setBrief(currentBrief);
        setRequestedPayment(currentBrief.budget?.replace('$', '') || '150');

        // Check for existing submission for this brief to allow editing/re-submitting
        if (id) {
            try {
                const subs = JSON.parse(localStorage.getItem('scriptflow_custom_submissions') || '[]');
                const existing = subs.find((s: any) => s.briefId === id);
                if (existing) {
                    setExistingSubmission(existing);
                    setScriptContent(existing.content);
                    setVisualNotes(existing.notes);
                    setWriterName(existing.writer);
                    if (existing.price) setRequestedPayment(existing.price.replace('$', ''));
                } else {
                    // Load global writer name if no existing submission
                    const globalWriterName = localStorage.getItem('scriptflow_writer_name');
                    if (globalWriterName) {
                        setWriterName(globalWriterName);
                    } else {
                        setWriterName('Sarah Jenkins');
                    }
                }
            } catch (e) { }
        } else {
            const globalWriterName = localStorage.getItem('scriptflow_writer_name');
            if (globalWriterName) {
                setWriterName(globalWriterName);
            } else {
                setWriterName('Sarah Jenkins');
            }
        }

    }, [searchParams]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newSubmission = {
            id: existingSubmission ? existingSubmission.id : 'sub-' + Date.now(),
            briefId: brief.id,
            writer: writerName,
            handle: existingSubmission ? existingSubmission.handle : '@' + writerName.replace(/\s+/g, '').toLowerCase(),
            status: 'Reviewing', // Resets to Reviewing when re-submitted
            content: scriptContent,
            notes: visualNotes,
            price: `$${requestedPayment}`,
            brandMessage: '', // Clear the brand message after re-submitting
            submittedAt: existingSubmission ? existingSubmission.submittedAt : new Date().toISOString()
        };

        const existing = JSON.parse(localStorage.getItem('scriptflow_custom_submissions') || '[]');
        const updated = existing.filter((s: any) => s.id !== newSubmission.id);
        localStorage.setItem('scriptflow_custom_submissions', JSON.stringify([newSubmission, ...updated]));

        // Save the writer's preferred name globally
        localStorage.setItem('scriptflow_writer_name', writerName);

        alert('Script submitted successfully!');
        router.push('/briefs');
    };

    if (!brief) return <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center font-bold">Loading...</div>;

    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black p-6 pt-32 font-sans selection:bg-[#a855f7] selection:text-white">
            <div className="max-w-4xl mx-auto">
                <Link href="/briefs" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-black hover:border-gray-300 transition-colors text-xs font-bold uppercase tracking-widest mb-12 shadow-sm">
                    <ArrowLeft size={14} /> Back to Briefs
                </Link>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Main Content Area */}
                    <div className="lg:col-span-3 space-y-12">
                        {/* Header */}
                        <div className="mb-4">
                            <h1 className="text-5xl font-bold tracking-tight mb-4 text-gray-900">Submit <span className="text-[#a855f7]">Script</span></h1>
                            <p className="text-gray-500 italic font-medium">"Good scripts don't feel like ads. They feel like a friend's recommendation."</p>
                        </div>

                        {/* Top Context: Brief Requirements & Payment */}
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="md:col-span-2 bg-[#fce4f1]/50 border border-[#f4e2ed] p-8 rounded-3xl shadow-sm">
                                <div className="flex items-center justify-between mb-6">
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#c87aa9] flex items-center gap-2">
                                        <AlertCircle size={14} /> Brief Requirements
                                    </h4>
                                    <span className="text-xs font-bold text-[#c87aa9] bg-white px-3 py-1 rounded-full shadow-sm border border-[#f4e2ed]">
                                        {brief.brand}
                                    </span>
                                </div>
                                <div className="grid sm:grid-cols-3 gap-6 border-t border-[#f4e2ed]/50 pt-6">
                                    <div>
                                        <div className="text-[9px] font-bold uppercase text-gray-500 tracking-wider mb-2">Target Audience</div>
                                        <p className="text-xs text-gray-700 font-medium leading-relaxed">{brief.audience || 'No audience specified'}</p>
                                    </div>
                                    <div>
                                        <div className="text-[9px] font-bold uppercase text-gray-500 tracking-wider mb-2">Required Angle</div>
                                        <p className="text-xs text-gray-700 font-medium leading-relaxed">{brief.angle || 'Open creativity'}</p>
                                    </div>
                                    <div>
                                        <div className="text-[9px] font-bold uppercase text-gray-500 tracking-wider mb-2">Brand Tone</div>
                                        <p className="text-xs text-gray-700 font-medium leading-relaxed">{brief.tone || 'On-brand and engaging'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-sm flex flex-col justify-center items-center text-center h-full">
                                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-4 shadow-inner">
                                    <span className="text-2xl font-black italic">$</span>
                                </div>
                                <div className="text-4xl font-black text-gray-900 mb-2 tracking-tighter">{requestedPayment || brief.budget?.replace('$', '') || '150'}</div>
                                <div className="text-[9px] font-bold uppercase text-gray-400 tracking-widest bg-gray-50 px-3 py-1.5 rounded-md border border-gray-100">Requested Escrow</div>
                            </div>
                        </div>

                        {/* Submission Form */}
                        <form onSubmit={handleSubmit} className="space-y-8 bg-white border border-gray-200 p-10 rounded-[2.5rem] shadow-sm">

                            {existingSubmission && existingSubmission.status === 'Changes Requested' && existingSubmission.brandMessage && (
                                <div className="bg-red-50 border border-red-200 p-6 rounded-2xl shadow-sm mb-8 animate-in fade-in">
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-red-600 mb-2 flex items-center gap-2">
                                        <AlertCircle size={14} /> Brand Requested Changes
                                    </h4>
                                    <p className="text-sm font-bold text-red-900 leading-relaxed italic">"{existingSubmission.brandMessage}"</p>
                                </div>
                            )}

                            <div className="grid md:grid-cols-2 gap-6 pb-8 border-b border-gray-100">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-2">Writer Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={writerName}
                                        onChange={(e) => setWriterName(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#a855f7] transition-all"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-2">Requested Payment ($)</label>
                                    <div className="relative">
                                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                                        <input
                                            type="number"
                                            required
                                            value={requestedPayment}
                                            onChange={(e) => setRequestedPayment(e.target.value)}
                                            className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-12 pr-6 py-4 text-sm font-black text-gray-900 focus:outline-none focus:border-green-400 transition-all placeholder:text-gray-400"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 flex items-center gap-2 mb-2 ml-2">
                                    <FileText size={14} /> The Script Component
                                </label>
                                <textarea
                                    required
                                    value={scriptContent}
                                    onChange={(e) => setScriptContent(e.target.value)}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-[2rem] p-8 min-h-[400px] font-mono text-sm leading-relaxed text-gray-900 focus:outline-none focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] transition-all placeholder:text-gray-400"
                                    placeholder={`[HOOK 0-3s]: "Wait until the end because..."\n\n[BODY 3-20s]: Show the product application while explaining the benefit of the formula.\n\n[CTA 20-25s]: "Click the link below to grab the summer discount."`}
                                />
                            </div>

                            <div className="space-y-4 pt-4 border-t border-gray-100">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 flex items-center gap-2 mb-2 ml-2">
                                    <Video size={14} /> Visual Cues & Director Notes
                                </label>
                                <textarea
                                    required
                                    value={visualNotes}
                                    onChange={(e) => setVisualNotes(e.target.value)}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-[2rem] p-8 min-h-[150px] text-sm leading-relaxed text-gray-900 focus:outline-none focus:border-[#f15bb5] focus:ring-1 focus:ring-[#f15bb5] transition-all placeholder:text-gray-400"
                                    placeholder="e.g. Use fast cuts, overlay text for benefits, upbeat background music..."
                                />
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-6">
                                <button type="button" className="flex-1 px-8 py-5 rounded-2xl bg-white border border-gray-200 text-gray-700 font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-sm">
                                    <Eye size={16} /> Preview Mode
                                </button>
                                <button type="submit" className="flex-[2] bg-black text-white hover:bg-black/80 transition-all rounded-2xl flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-widest py-5 shadow-xl">
                                    Send to Brand <Send size={18} />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function SubmitScriptPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center text-black font-bold text-xl uppercase tracking-widest animate-pulse">Loading Brief...</div>}>
            <SubmitScriptContent />
        </Suspense>
    );
}
