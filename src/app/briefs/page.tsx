'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Filter,
    Search,
    Star,
    ArrowUpRight,
    Zap,
    CheckCircle2,
    XCircle,
    MessageSquare
} from 'lucide-react';
import Link from 'next/link';

const MOCK_BRIEFS = [
    {
        id: '01',
        brand: 'Lumi Gloss',
        logo: 'LG',
        title: 'Summer Glow Serum Script',
        category: 'Skincare',
        budget: '$150',
        deadline: '2 days',
        rating: 4.8,
        color: '#c87aa9',
        bgSrc: '#eec8e0'
    },
    {
        id: '02',
        brand: 'HydroFit',
        logo: 'HF',
        title: 'Ad Script: Gallon Bottle',
        category: 'Fitness',
        budget: '$200',
        deadline: '5 days',
        rating: 4.9,
        color: '#fc9a84',
        bgSrc: '#f8d7cf'
    },
    {
        id: '03',
        brand: 'SleepyTea',
        logo: 'ST',
        title: 'Sleep Tea Hook Strategy',
        category: 'Wellness',
        budget: '$120',
        deadline: '1 day',
        rating: 4.5,
        color: '#697ccc',
        bgSrc: '#c8ceed'
    }
];

export default function BriefMarketplace() {
    const [briefs, setBriefs] = useState<any[]>(MOCK_BRIEFS);
    const [directOffer, setDirectOffer] = useState<any>(null);
    const [currentWriter, setCurrentWriter] = useState<any>(null);
    const [inboxMessages, setInboxMessages] = useState<any[]>([]);
    const [showInbox, setShowInbox] = useState(false);

    useEffect(() => {
        try {
            // Load logged-in writer session for identity-based filtering
            const session = JSON.parse(localStorage.getItem('scriptflow_current_session') || 'null');
            if (session && session.role === 'writer') {
                setCurrentWriter(session);

                // Only show offers addressed to THIS specific writer
                const offers = JSON.parse(localStorage.getItem('scriptflow_direct_offers') || '[]');
                const myOffer = offers.find((o: any) =>
                    o.status === 'Pending' &&
                    o.writerName.toLowerCase() === session.name.toLowerCase()
                );
                if (myOffer) setDirectOffer(myOffer);

                // Only show DMs addressed to THIS specific writer
                const msgs = JSON.parse(localStorage.getItem('scriptflow_direct_messages') || '[]');
                const myMsgs = msgs.filter((m: any) =>
                    m.to.toLowerCase() === session.name.toLowerCase()
                );
                setInboxMessages(myMsgs);
            }

            // Load custom briefs
            const saved = JSON.parse(localStorage.getItem('scriptflow_custom_briefs') || '[]');
            if (saved.length > 0) {
                setBriefs([...saved, ...MOCK_BRIEFS]);
            }
        } catch (e) {
            console.error('Failed to load briefs');
        }
    }, []);

    const handleOfferResponse = (accepted: boolean) => {
        if (!directOffer) return;

        const offers = JSON.parse(localStorage.getItem('scriptflow_direct_offers') || '[]');
        const updatedOffers = offers.map((o: any) =>
            o.id === directOffer.id ? { ...o, status: accepted ? 'Accepted' : 'Declined' } : o
        );
        localStorage.setItem('scriptflow_direct_offers', JSON.stringify(updatedOffers));

        if (accepted) {
            // Add it to their active briefs feed as a private brief
            const privateBrief = {
                id: directOffer.id,
                brand: directOffer.brand,
                logo: directOffer.brand.substring(0, 2).toUpperCase(),
                title: `${directOffer.productName} (Direct Allocation)`,
                category: 'Private',
                budget: directOffer.offerPrice,
                deadline: 'Target: 3 days',
                rating: 5.0,
                color: '#a855f7',
                bgSrc: '#f3e8fa'
            };
            setBriefs(prev => [privateBrief, ...prev]);
        }

        setDirectOffer(null);
    };

    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black p-10 pt-32 font-sans selection:bg-[#a855f7] selection:text-white relative overflow-hidden">
            {/* Soft decorative background element */}
            <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-[#a855f7]/5 to-[#f8f9fa] -z-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b border-gray-200 pb-12">
                    <div>
                        <div className="flex items-center gap-2 text-gray-500 font-bold text-[10px] uppercase tracking-[0.3em] mb-4 bg-white px-3 py-1 rounded-md border border-gray-200 w-fit">
                            <Zap size={14} fill="currentColor" className="text-[#a855f7]" /> Open Marketplace
                        </div>
                        <h1 className="text-7xl font-bold tracking-tight text-gray-900">Market<span className="text-gray-400 font-light">Feed</span></h1>
                        {currentWriter && (
                            <p className="text-gray-500 font-bold mt-3 text-sm">
                                Welcome back, <span className="text-[#a855f7]">{currentWriter.name}</span> ✦
                            </p>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {inboxMessages.length > 0 && (
                            <button
                                onClick={() => setShowInbox(true)}
                                className="relative bg-white border border-gray-200 px-5 py-3 rounded-full font-bold text-[10px] uppercase tracking-widest text-gray-700 hover:border-[#a855f7] hover:text-[#a855f7] transition-all shadow-sm flex items-center gap-2"
                            >
                                <MessageSquare size={14} /> Inbox
                                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#f15bb5] rounded-full text-white text-[9px] font-black flex items-center justify-center shadow">
                                    {inboxMessages.length}
                                </span>
                            </button>
                        )}
                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">
                            Daily Volume <br /> <span className="text-gray-900 text-lg font-black">$14.2k</span>
                        </div>
                        <button className="bg-black text-white px-8 py-4 rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-black/80 transition-all shadow-md mt-2 md:mt-0">
                            Connect Wallet
                        </button>
                    </div>
                </div>

                {/* Filter Bar */}
                <div className="bg-white border border-gray-200 p-2 rounded-full flex items-center gap-2 mb-12 max-w-2xl mx-auto shadow-sm">
                    <div className="flex-1 relative pl-6">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input
                            className="w-full bg-transparent border-none outline-none py-3 pl-8 text-xs font-bold uppercase tracking-widest text-gray-900 placeholder:text-gray-300"
                            placeholder="Search assets..."
                        />
                    </div>
                    <button className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition-colors text-gray-600">
                        <Filter size={18} />
                    </button>
                </div>

                {/* Grid */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {briefs.map((brief) => (
                        <motion.div
                            whileHover={{ y: -5 }}
                            key={brief.id}
                            className="bg-white rounded-3xl min-h-[500px] border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between overflow-hidden relative"
                        >
                            {/* Pastel Background Top Half Concept (similar to best projects) */}
                            <div className="absolute top-0 left-0 w-full h-48 opacity-20 -z-10 transition-opacity group-hover:opacity-40" style={{ background: `linear-gradient(to bottom, ${brief.bgSrc}, transparent)` }} />

                            <div className="p-8">
                                <div className="flex justify-between items-start mb-12">
                                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center font-bold text-xs border border-gray-200 shadow-sm text-gray-700" style={{ color: brief.color }}>
                                        {brief.logo}
                                    </div>
                                    <div className="text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-600 shadow-sm">
                                        Guaranteed Pay
                                    </div>
                                </div>

                                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">{brief.brand}</div>
                                <h3 className="text-3xl font-bold tracking-tight text-gray-900 mb-4 leading-tight group-hover:text-[#a855f7] transition-colors">
                                    {brief.title}
                                </h3>

                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                                    <span className="text-gray-600 bg-gray-100 px-2 py-1 rounded">{brief.category}</span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1 text-orange-400"><Star size={12} fill="currentColor" /> {brief.rating}</span>
                                </div>
                            </div>

                            <div className="p-8 pt-0 mt-auto">
                                <div className="flex justify-between items-end mb-6 py-4 border-t border-gray-100">
                                    <div>
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Contract Budget</div>
                                        <div className="text-3xl font-bold tracking-tight text-gray-900">{brief.budget}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Time Left</div>
                                        <div className="text-lg font-bold text-gray-700">{brief.deadline}</div>
                                    </div>
                                </div>
                                <Link href={`/briefs/submit?id=${brief.id}`} className="w-full flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest py-4 rounded-full border border-gray-200 bg-white hover:bg-black hover:text-white transition-all text-gray-900 shadow-sm">
                                    Open Position <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {directOffer && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-gray-900 border border-gray-800 rounded-[2.5rem] p-10 max-w-xl w-full shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#a855f7]/20 rounded-full blur-3xl pointer-events-none" />

                            <div className="relative z-10 text-white">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-widest text-[#f5d0e3] mb-6">
                                    <Star size={14} fill="currentColor" /> Premium Invite
                                </div>

                                <h3 className="text-4xl font-black tracking-tight mb-4 leading-tight">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#f15bb5]">{directOffer.brand}</span> wants to hire you instantly.
                                </h3>

                                <p className="text-gray-300 font-medium leading-relaxed mb-8">
                                    You've been directly scouted. They bypassed the open marketplace and want you specifically for <strong className="text-white">"{directOffer.productName}"</strong>.
                                </p>

                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Their Note to You</div>
                                    <p className="text-gray-300 italic">"{directOffer.customBrief}"</p>

                                    <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center">
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Guaranteed Escrow Offer</div>
                                        <div className="text-4xl font-black text-green-400">{directOffer.offerPrice}</div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        onClick={() => handleOfferResponse(false)}
                                        className="px-8 py-4 rounded-xl border border-white/20 text-white hover:bg-white/5 font-bold uppercase tracking-widest text-[10px] transition-colors"
                                    >
                                        Decline
                                    </button>
                                    <button
                                        onClick={() => handleOfferResponse(true)}
                                        className="flex-1 bg-gradient-to-r from-[#a855f7] to-[#f15bb5] text-white py-4 rounded-xl hover:opacity-90 transition-opacity font-bold uppercase tracking-widest text-[10px] shadow-xl shadow-[#a855f7]/20 flex items-center justify-center gap-2"
                                    >
                                        <CheckCircle2 size={16} /> Accept Allocation
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* DM Inbox Modal */}
            <AnimatePresence>
                {showInbox && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-[2rem] p-8 max-w-lg w-full shadow-2xl relative max-h-[80vh] overflow-y-auto"
                        >
                            <button onClick={() => setShowInbox(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900"><XCircle size={24} /></button>
                            <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight flex items-center gap-3">
                                <MessageSquare size={28} className="text-[#a855f7]" /> Your Inbox
                            </h3>
                            <p className="text-sm text-gray-500 mb-8 border-b border-gray-100 pb-6">Private messages from brands addressed to you.</p>
                            <div className="space-y-4">
                                {inboxMessages.map((msg: any) => (
                                    <div key={msg.id} className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-[#a855f7]">{msg.from}</span>
                                            <span className="text-[9px] text-gray-400 font-medium">{new Date(msg.timestamp).toLocaleDateString()}</span>
                                        </div>
                                        <p className="text-gray-700 font-medium leading-relaxed text-sm">{msg.message}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
