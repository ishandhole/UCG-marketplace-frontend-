'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Star,
    CheckCircle2,
    MessageSquare,
    Award,
    ExternalLink,
    XCircle,
    Clock,
    TrendingUp,
    Zap,
    Play
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

const getWriterData = (name: string) => {
    const encodedName = encodeURIComponent(name);
    const decodedName = decodeURIComponent(name);

    const defaultData = {
        name: decodedName || "Unknown Writer",
        handle: '@' + (decodedName || "writer").replace(/\s+/g, '').toLowerCase(),
        role: "Conversion Scriptwriter",
        rating: 4.8,
        reviews: 42,
        earned: "$12k+",
        bio: `I'm ${decodedName}, a direct-response copywriter scaling e-commerce brands through high-converting UGC and ad scripts. Let's make your next campaign viral.`,
        skills: ["UGC Hooks", "Direct Response", "Ad Strategy", "Creative Direction"],
        portfolio: [
            { id: '1', brand: 'Lumi Gloss', title: 'Viral TikTok Hook (3M+ Views)', category: 'UGC', thumbnail: 'bg-[#f5d0e3]/40' },
            { id: '2', brand: 'FitGrip', title: 'High-Energy Feature Callout', category: 'Fitness', thumbnail: 'bg-[#fce0d8]/50' }
        ]
    };

    if (decodedName.includes('Alex Rivera')) {
        return { ...defaultData, role: "Skincare & Beauty Strategist", rating: 4.8, reviews: 124, earned: "$45k+", bio: "Skincare fanatic and beauty copywriter. I help e-com beauty brands lower CPA with hook-heavy, problem/solution scripts. Worked with Sephora, Glossier, and CeraVe.", skills: ["Beauty UGC", "Skincare Science", "ASMR Hooks", "TikTok Trends"], portfolio: [{ id: '1', brand: 'Sephora', title: 'Sale Event Hook (1.2M Views)', category: 'Beauty', thumbnail: 'bg-[#f5d0e3]/40' }, { id: '2', brand: 'Glossier', title: 'Product Launch Script', category: 'Beauty', thumbnail: 'bg-[#e4e9ff]/50' }] };
    }
    if (decodedName.includes('Jordan Lee')) {
        return { ...defaultData, role: "B2B & SaaS Scriptwriter", rating: 4.9, reviews: 89, earned: "$62k+", bio: "I translate complex software features into dead-simple, highly engaging ad scripts. I've written for Notion, Figma, and Linear.", skills: ["B2B SaaS", "Explainer Videos", "LinkedIn Ads", "Tech Translating"], portfolio: [{ id: '1', brand: 'Notion', title: 'Workspace Setup Flow', category: 'Tech', thumbnail: 'bg-[#e4e9ff]/50' }] };
    }
    if (decodedName.includes('Emma Stone')) {
        return { ...defaultData, role: "Fitness & Supplement Copywriter", rating: 4.7, reviews: 210, earned: "$38k+", bio: "High-energy, hyper-kinetic scripts for fitness brands. I know the exact psychological triggers that sell supplements and gear. Nike and Gymshark alum.", skills: ["Supplement Compliance", "High-Energy Hooks", "Fitness Storytelling", "Transformation Scripts"], portfolio: [{ id: '1', brand: 'Nike', title: 'Running Shoe Launch', category: 'Fitness', thumbnail: 'bg-[#fce0d8]/50' }, { id: '2', brand: 'Gymshark', title: 'Sale Promo Script', category: 'Fitness', thumbnail: 'bg-[#fce4f1]/50' }] };
    }
    if (decodedName.includes('Marcus Chen')) {
        return { ...defaultData, role: "FinTech & Finance Writer", rating: 5.0, reviews: 45, earned: "$85k+", bio: "Trust is everything in finance. I write compliant, trust-building UGC scripts that acquire users for finance apps like Robinhood and CashApp at scale.", skills: ["FinTech Compliance", "Trust Building", "App Install Ads", "Educational Hooks"], portfolio: [{ id: '1', brand: 'Robinhood', title: 'App Install Campaign', category: 'Finance', thumbnail: 'bg-[#c8ceed]/50' }] };
    }
    if (decodedName.includes('Sarah Jenkins')) {
        return { ...defaultData, role: "Home & Lifestyle UGC Specialist", rating: 4.6, reviews: 178, earned: "$24k+", bio: "Ex-agency copywriter turned UGC script specialist. I write hooks that stop the scroll and body copy that converts. Specializing in Home goods, Dyson, and Brooklinen.", skills: ["Lifestyle Hooks", "Aesthetic UGC", "Home Decor", "Unboxing Scripts"] };
    }

    return defaultData;
};

export default function WriterProfile() {
    const params = useParams();
    const [writerData, setWriterData] = useState<any>(null);

    useEffect(() => {
        const id = params?.id as string;
        if (!id) return;

        const decodedName = decodeURIComponent(id);
        const data = getWriterData(decodedName);

        try {
            const subs = JSON.parse(localStorage.getItem('scriptflow_custom_submissions') || '[]');
            // In case it's a submission ID instead of a name, check the submissions
            const found = subs.find((s: any) => s.id === id || s.writer === decodedName);
            if (found) {
                setWriterData({
                    ...data,
                    name: found.writer,
                    handle: found.handle || '@' + found.writer.replace(/\s+/g, '').toLowerCase(),
                    rating: found.rating || 5.0,
                });
                return;
            }
        } catch (e) { }

        setWriterData(data);
    }, [params]);

    // DM Modal state — must be declared before any early returns (Rules of Hooks)
    const [isDMOpen, setIsDMOpen] = useState(false);
    const [dmText, setDmText] = useState('');
    const [dmSent, setDmSent] = useState(false);

    // Direct Hire (Invite to Brief) state
    const [isHireOpen, setIsHireOpen] = useState(false);
    const [hireProduct, setHireProduct] = useState('');
    const [hireBrief, setHireBrief] = useState('');
    const [hirePrice, setHirePrice] = useState('150');
    const [hireSent, setHireSent] = useState(false);

    if (!writerData) return <div className="min-h-screen bg-[#f8f9fa]" />;

    const handleSendDM = () => {
        if (!dmText.trim()) return;
        const msgs = JSON.parse(localStorage.getItem('scriptflow_direct_messages') || '[]');
        localStorage.setItem('scriptflow_direct_messages', JSON.stringify([...msgs, {
            id: `dm-${Date.now()}`,
            to: writerData.name,
            from: 'Lumi Gloss Cosmetics',
            message: dmText,
            timestamp: new Date().toISOString()
        }]));
        setDmSent(true);
        setTimeout(() => { setDmSent(false); setIsDMOpen(false); setDmText(''); }, 2000);
    };

    const handleInvite = () => {
        if (!hireProduct || !hireBrief) return;
        const offers = JSON.parse(localStorage.getItem('scriptflow_direct_offers') || '[]');
        localStorage.setItem('scriptflow_direct_offers', JSON.stringify([...offers, {
            id: `offer-${Date.now()}`,
            writerId: writerData.name,
            writerName: writerData.name,
            brand: 'Lumi Gloss Cosmetics',
            productName: hireProduct,
            customBrief: hireBrief,
            offerPrice: `$${hirePrice}.00`,
            status: 'Pending',
            timestamp: new Date().toISOString()
        }]));
        setHireSent(true);
        setTimeout(() => { setHireSent(false); setIsHireOpen(false); setHireProduct(''); setHireBrief(''); setHirePrice('150'); }, 2000);
    };

    // Extract Initials dynamically
    const initials = writerData.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2);

    return (
        <>
            <div className="min-h-screen bg-[#f8f9fa] text-black pt-24 pb-20 font-sans selection:bg-[#a855f7] selection:text-white">
                <div className="max-w-5xl mx-auto px-6">
                    {/* Header / Identity */}
                    <div className="flex flex-col md:flex-row gap-12 items-start mb-20">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="w-48 h-48 rounded-[2rem] bg-gradient-to-br from-[#f15bb5]/20 to-[#a855f7]/20 border border-gray-200 shrink-0 flex items-center justify-center relative group overflow-hidden shadow-lg"
                        >
                            <div className="text-6xl font-black uppercase text-[#f15bb5]">{initials}</div>
                            <div className="absolute inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer">
                                <Play size={40} className="text-[#a855f7] fill-[#a855f7] drop-shadow-md" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex-1"
                        >
                            <div className="flex flex-wrap items-center gap-4 mb-4">
                                <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">{writerData.name}</h1>
                                <div className="px-3 py-1 rounded-md bg-[#fce4f1]/50 text-[#c87aa9] text-[10px] font-bold uppercase tracking-widest border border-[#f4e2ed] flex items-center gap-1 shadow-sm">
                                    <Award size={12} /> Pro
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-gray-400 mb-8 uppercase tracking-widest">
                                <span>{writerData.handle}</span>
                                <span className="flex items-center gap-1 text-yellow-500">
                                    <Star size={14} fill="currentColor" /> {writerData.rating.toFixed(1)}
                                    <span className="text-gray-400">({writerData.reviews})</span>
                                </span>
                                <span className="flex items-center gap-1 text-gray-500">
                                    <CheckCircle2 size={14} className="text-green-500" /> Identity Verified
                                </span>
                            </div>

                            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-8 font-medium">
                                {writerData.bio}
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <button
                                    onClick={() => setIsDMOpen(true)}
                                    className="bg-black text-white px-8 py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2 shadow-xl"
                                >
                                    <MessageSquare size={16} /> Direct Message
                                </button>
                                <button
                                    onClick={() => setIsHireOpen(true)}
                                    className="bg-white border border-gray-200 text-gray-600 px-8 py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-[#a855f7] hover:text-white hover:border-[#a855f7] transition-all shadow-sm cursor-pointer"
                                >
                                    Invite to Brief
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Stats Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-100 rounded-3xl overflow-hidden border border-gray-200 mb-20 shadow-sm"
                    >
                        {[
                            { label: 'Total Earned', value: writerData.earned, icon: TrendingUp, color: 'text-green-500' },
                            { label: 'Scripts Approved', value: '412', icon: CheckCircle2, color: 'text-[#a855f7]' },
                            { label: 'Avg. Turnaround', value: '14 hrs', icon: Clock, color: 'text-[#f15bb5]' },
                            { label: 'Response Rate', value: '98%', icon: Zap, color: 'text-[#697ccc]' },
                        ].map((stat, i) => (
                            <div key={i} className="bg-white p-8 flex flex-col items-center justify-center text-center">
                                <stat.icon size={24} className={`mb-4 ${stat.color} opacity-80`} />
                                <div className="text-3xl font-bold tracking-tight mb-1 text-gray-900">{stat.value}</div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>

                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Left: Skills & Badges */}
                        <div className="space-y-8">
                            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 flex items-center gap-2">Expertise</h3>
                                <div className="flex flex-wrap gap-2">
                                    {writerData.skills.map((skill: string, i: number) => (
                                        <div key={i} className="px-4 py-2 rounded-lg bg-gray-50 border border-gray-100 text-xs font-bold text-gray-600 shadow-sm">
                                            {skill}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Recent Reviews</h3>
                                <div className="space-y-6">
                                    {[1, 2].map(i => (
                                        <div key={i} className="space-y-2 pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                                            <div className="flex items-center gap-1 text-yellow-400 mb-2">
                                                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} fill="currentColor" />)}
                                            </div>
                                            <p className="text-sm text-gray-600 italic font-medium leading-relaxed">
                                                "{i === 1 ? 'Absolute killer hook. First test yielded a 4% CTR increase.' : 'Fast delivery, perfectly understood the brand voice. Will hire again.'}"
                                            </p>
                                            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">
                                                — {i === 1 ? 'Lumi Gloss' : 'FitGrip'}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right: Portfolio */}
                        <div className="lg:col-span-2 space-y-6">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 ml-1">Featured Portfolio</h3>

                            <div className="grid sm:grid-cols-2 gap-6">
                                {writerData.portfolio.map((item: any) => (
                                    <div key={item.id} className="bg-white border border-gray-200 shadow-sm p-4 group cursor-pointer hover:shadow-md hover:border-gray-300 transition-all rounded-3xl flex flex-col h-64 justify-between">
                                        <div className={`w-full h-32 rounded-2xl ${item.thumbnail} mb-4 flex items-center justify-center border border-gray-100 relative overflow-hidden`}>
                                            <div className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors" />
                                            <span className="font-bold italic text-4xl opacity-40 text-gray-600 group-hover:opacity-60 transition-opacity">
                                                {item.brand.split(' ')[0]}
                                            </span>
                                        </div>

                                        <div className="px-2 pb-2">
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="text-xs font-bold text-gray-500">{item.brand}</div>
                                                <div className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-gray-100 text-gray-600">
                                                    {item.category}
                                                </div>
                                            </div>
                                            <h4 className="font-bold text-lg leading-tight text-gray-900 group-hover:text-[#a855f7] transition-colors">{item.title}</h4>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <AnimatePresence>
                {isDMOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-[2rem] p-8 max-w-lg w-full shadow-2xl relative"
                        >
                            <button onClick={() => setIsDMOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900"><XCircle size={24} /></button>
                            {dmSent ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(34,197,94,0.3)]"><CheckCircle2 size={40} className="text-white" /></div>
                                    <h3 className="text-2xl font-black text-gray-900">Message Sent!</h3>
                                    <p className="text-gray-500 mt-2">{writerData.name} will see it on their dashboard.</p>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Message {writerData.name}</h3>
                                    <p className="text-sm text-gray-500 mb-8 border-b border-gray-100 pb-6">Send a private message directly to this creator's inbox.</p>
                                    <textarea
                                        value={dmText}
                                        onChange={(e) => setDmText(e.target.value)}
                                        placeholder={`Hi ${writerData.name.split(' ')[0]}, I'd love to work with you on...`}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 outline-none focus:border-[#a855f7] min-h-[140px] resize-none mb-6"
                                    />
                                    <button
                                        onClick={handleSendDM}
                                        disabled={!dmText.trim()}
                                        className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-black/80 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 uppercase tracking-widest text-sm"
                                    >
                                        <MessageSquare size={16} /> Send Message
                                    </button>
                                </>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Invite to Brief (Direct Hire) Modal */}
            <AnimatePresence>
                {isHireOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-[2rem] p-8 max-w-lg w-full shadow-2xl relative"
                        >
                            <button onClick={() => setIsHireOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900"><XCircle size={24} /></button>
                            {hireSent ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(34,197,94,0.3)]"><CheckCircle2 size={40} className="text-white" /></div>
                                    <h3 className="text-2xl font-black text-gray-900">Offer Sent!</h3>
                                    <p className="text-gray-500 mt-2">{writerData.name} will be notified on their dashboard.</p>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Invite {writerData.name}</h3>
                                    <p className="text-sm text-gray-500 mb-8 border-b border-gray-100 pb-6">Send this writer a guaranteed private brief offer to skip the open board.</p>
                                    <div className="space-y-5 mb-8">
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7] block mb-2">Product Name</label>
                                            <input value={hireProduct} onChange={(e) => setHireProduct(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 outline-none focus:border-[#a855f7]" placeholder="e.g. Summer Glow Serum" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7] block mb-2">Brief & Requirements</label>
                                            <textarea value={hireBrief} onChange={(e) => setHireBrief(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 outline-none focus:border-[#a855f7] min-h-[100px] resize-none" placeholder="I need a 30s hook-heavy script..." />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7] block mb-2">Guaranteed Offer ($)</label>
                                            <input type="number" value={hirePrice} onChange={(e) => setHirePrice(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-black text-2xl text-gray-900 outline-none focus:border-[#a855f7]" />
                                        </div>
                                    </div>
                                    <button onClick={handleInvite} disabled={!hireProduct || !hireBrief} className="w-full bg-gradient-to-r from-[#a855f7] to-[#f15bb5] text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 uppercase tracking-widest text-sm">
                                        Send Official Invite
                                    </button>
                                </>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
