'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    ArrowUpRight,
    Zap,
    LayoutDashboard,
    Wallet,
    Settings,
    TrendingUp,
    Clock,
    CheckCircle2,
    XCircle,
    MoreVertical,
    MessageSquare,
    Star,
    Users
} from 'lucide-react';
import Link from 'next/link';

const MOCK_SUBMISSIONS = [
    {
        id: 'S1', writer: 'Alex Rivera', rating: 4.8, status: 'Reviewing', preview: 'The "Scrub-and-Go" method is dying...',
        revisions: [
            { id: 1, text: 'Make the hook punchier for Gen-Z', cost: 15.00 },
            { id: 2, text: 'Shorten the benefits section by 10s', cost: 10.00 }
        ]
    },
    {
        id: 'S2', writer: 'Emma Stone', rating: 4.9, status: 'Approved', preview: 'Stop wasting money on face oils...',
        revisions: [
            { id: 1, text: 'Include brand slogan at the end', cost: 5.00 }
        ]
    },
    {
        id: 'S3', writer: 'Jordan Lee', rating: 4.5, status: 'Pending', preview: 'I found the secret to morning skin...',
        revisions: []
    },
];

const MOCK_WRITERS = [
    { id: 'W1', name: 'Alex Rivera', rating: 4.8, scriptsSold: 124, niche: 'Skincare / Beauty', brands: ['Sephora', 'Glossier', 'CeraVe'] },
    { id: 'W2', name: 'Jordan Lee', rating: 4.9, scriptsSold: 89, niche: 'Tech / SaaS', brands: ['Notion', 'Figma', 'Linear'] },
    { id: 'W3', name: 'Emma Stone', rating: 4.7, scriptsSold: 210, niche: 'Fitness / Supplements', brands: ['Nike', 'Gymshark', 'MyProtein'] },
    { id: 'W4', name: 'Marcus Chen', rating: 5.0, scriptsSold: 45, niche: 'Finance / FinTech', brands: ['Robinhood', 'Wealthfront', 'CashApp'] },
    { id: 'W5', name: 'Sarah Jenkins', rating: 4.6, scriptsSold: 178, niche: 'Home & Lifestyle', brands: ['Dyson', 'OurPlace', 'Brooklinen'] },
];
const WalletContent = () => {
    const [methods, setMethods] = useState([
        { id: 1, type: 'VISA', ext: 'blue-800', string: 'VISA', last4: '4242', isDefault: true },
        { id: 2, type: 'MC', ext: 'red-500', string: 'MC', last4: '5555', isDefault: false }
    ]);
    const [isAdding, setIsAdding] = useState(false);
    const [newType, setNewType] = useState('VISA');
    const [newLast4, setNewLast4] = useState('');

    const handleAdd = () => {
        if (newLast4.length >= 4) {
            setMethods([...methods, {
                id: Date.now(),
                type: newType,
                ext: newType === 'VISA' ? 'blue-800' : newType === 'MC' ? 'red-500' : 'gray-800',
                string: newType,
                last4: newLast4.slice(-4),
                isDefault: false
            }]);
            setIsAdding(false);
            setNewLast4('');
        }
    };

    const setDefault = (id: number) => {
        setMethods(methods.map(m => ({ ...m, isDefault: m.id === id })));
    };

    return (
        <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-5xl lg:text-6xl font-black tracking-tighter mb-2 text-gray-900">Financial<span className="text-gray-300">Overview</span></h1>
                <p className="text-gray-500 font-medium">Manage your escrow, view transactions, and refund statuses.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-[#e4e9ff]/30 border border-[#d8dcf2] rounded-3xl p-8 shadow-sm">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#697ccc] mb-4">Total Escrowed</div>
                    <div className="text-4xl font-black tracking-tight text-gray-900 mb-2">$4,250.00</div>
                    <div className="text-xs text-gray-500 font-medium">Locked in active briefs</div>
                </div>

                <div className="bg-[#fce4f1]/50 border border-[#f4e2ed] rounded-3xl p-8 shadow-sm">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#c87aa9] mb-4">Total Spent</div>
                    <div className="text-4xl font-black tracking-tight text-gray-900 mb-2">$12,800.00</div>
                    <div className="text-xs text-gray-500 font-medium">Over lifetime</div>
                </div>

                <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm flex flex-col">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-900 mb-4">Payment Methods</h3>
                    <div className="space-y-3 mb-4 flex-1">
                        {methods.map(m => (
                            <div key={m.id} onClick={() => setDefault(m.id)} className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-colors ${m.isDefault ? 'border-[#a855f7] bg-purple-50' : 'border-gray-200 bg-gray-50 hover:border-gray-300'}`}>
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-5 bg-white border border-gray-200 rounded-sm flex items-center justify-center text-[8px] font-black text-${m.ext} italic shadow-sm tracking-tighter`}>{m.string}</div>
                                    <span className="text-sm font-medium text-gray-900">•••• {m.last4}</span>
                                </div>
                                {m.isDefault && <span className="text-[10px] font-bold text-[#a855f7] uppercase">Default</span>}
                            </div>
                        ))}
                    </div>

                    {isAdding ? (
                        <div className="flex gap-2 animate-in fade-in slide-in-from-bottom-2">
                            <select value={newType} onChange={e => setNewType(e.target.value)} className="bg-gray-50 border border-gray-200 rounded-xl px-2 text-xs outline-none">
                                <option value="VISA">VISA</option>
                                <option value="MC">MC</option>
                                <option value="AMEX">AMEX</option>
                            </select>
                            <input type="text" placeholder="Last 4" maxLength={4} value={newLast4} onChange={e => setNewLast4(e.target.value)} className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs outline-none" />
                            <button onClick={handleAdd} className="bg-[#a855f7] text-white rounded-xl px-3 text-xs font-bold shadow-sm">Add</button>
                            <button onClick={() => setIsAdding(false)} className="bg-gray-200 text-gray-600 rounded-xl px-3 text-xs font-bold hover:bg-gray-300 transition-colors">X</button>
                        </div>
                    ) : (
                        <button onClick={() => setIsAdding(true)} className="px-6 py-3 bg-gray-900 text-white font-bold uppercase tracking-widest text-[10px] rounded-xl hover:bg-black transition-all w-full shadow-md text-center mt-auto">
                            Add New Method
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Transactions</h3>
                <div className="text-sm text-gray-500 font-medium italic">No recent transactions to display. Fund a brief to see history.</div>
            </div>
        </div>
    );
};

const SettingsContent = () => (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
            <h1 className="text-5xl lg:text-6xl font-black tracking-tighter mb-2 text-gray-900">Brand<span className="text-gray-300">Settings</span></h1>
            <p className="text-gray-500 font-medium">Manage your brand profile, team members, and preferences.</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4">Brand Profile</h3>

            <div className="grid gap-6">
                <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Company Name</label>
                    <input type="text" disabled value="Lumi Gloss Cosmetics" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900" />
                </div>
                <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Industry</label>
                    <input type="text" disabled value="Beauty & Skincare" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900" />
                </div>
                <div>
                    <button className="px-8 py-4 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-md cursor-not-allowed opacity-50">Save Changes</button>
                </div>
            </div>
        </div>
    </div>
);

const TalentContent = () => {
    const [selectedWriter, setSelectedWriter] = useState<any>(null);
    const [productName, setProductName] = useState('');
    const [customBrief, setCustomBrief] = useState('');
    const [offerPrice, setOfferPrice] = useState('150');
    const [isSent, setIsSent] = useState(false);
    const [displayWriters, setDisplayWriters] = useState<any[]>(MOCK_WRITERS);

    useEffect(() => {
        try {
            const registeredWriters = JSON.parse(localStorage.getItem('scriptflow_registered_writers') || '[]');
            if (registeredWriters.length > 0) {
                // Ensure we don't duplicate writers if they happen to share an ID
                const existingNames = new Set(MOCK_WRITERS.map(w => w.name));
                const newWriters = registeredWriters.filter((w: any) => !existingNames.has(w.name));
                setDisplayWriters([...MOCK_WRITERS, ...newWriters].reverse()); // Put newest users first
            }
        } catch (e) {
            console.error("Failed to load registered writers for talent pool", e);
        }
    }, []);

    const handleSendOffer = () => {
        const offer = {
            id: `offer-${Date.now()}`,
            writerId: selectedWriter.id,
            writerName: selectedWriter.name,
            brand: 'Lumi Gloss Cosmetics', // Mock brand name
            productName,
            customBrief,
            offerPrice: `$${offerPrice}.00`,
            status: 'Pending',
            timestamp: new Date().toISOString()
        };

        const existingOffers = JSON.parse(localStorage.getItem('scriptflow_direct_offers') || '[]');
        localStorage.setItem('scriptflow_direct_offers', JSON.stringify([...existingOffers, offer]));

        setIsSent(true);
        setTimeout(() => {
            setIsSent(false);
            setSelectedWriter(null);
            setProductName('');
            setCustomBrief('');
            setOfferPrice('150');
        }, 2000);
    };

    return (
        <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
            <div className="mb-12">
                <h1 className="text-5xl lg:text-6xl font-black tracking-tighter mb-2 text-gray-900">Talent<span className="text-gray-300">Directory</span></h1>
                <p className="text-gray-500 font-medium">Scout and directly hire the top 1% of UGC scriptwriters.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayWriters.map((writer, index) => (
                    <div key={writer.id} className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                        <div className="flex justify-between items-start mb-6">
                            <Link href={`/writer/${writer.name}`}>
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a855f7] to-[#f15bb5] flex items-center justify-center font-black text-2xl uppercase text-white shadow-lg shadow-[#a855f7]/20 hover:scale-105 transition-transform">
                                    {writer.name.split(' ').map((n: string) => n[0]).join('')}
                                </div>
                            </Link>
                            {(writer.scriptsSold > 0 || writer.reviews > 0) ? (
                                <div className="bg-[#fff9ce] border border-[#f4eb9c] px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm text-[#8c7d1c]">
                                    <Star size={12} fill="currentColor" />
                                    <span className="text-[10px] font-black tracking-widest leading-none mt-0.5">{writer.rating}</span>
                                </div>
                            ) : (
                                <div className="bg-[#e4e9ff] border border-[#d8dcf2] px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm text-[#697ccc]">
                                    <span className="text-[10px] font-black tracking-widest leading-none">New ✦</span>
                                </div>
                            )}
                        </div>

                        <Link href={`/writer/${writer.name}`} className="group/name block w-fit">
                            <h3 className="text-2xl font-black text-gray-900 mb-1 group-hover/name:text-[#a855f7] transition-colors flex items-center gap-2 hover:opacity-80">
                                {writer.name} <ArrowUpRight size={20} className="opacity-0 group-hover/name:opacity-100 transition-opacity text-[#a855f7]" />
                            </h3>
                        </Link>
                        <p className="text-sm font-bold text-[#a855f7] uppercase tracking-widest mb-6">{writer.niche}</p>

                        <div className="space-y-4 mb-8 flex-1">
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-gray-500 font-bold">Scripts Sold</span>
                                <span className="font-black text-gray-900">{writer.scriptsSold}</span>
                            </div>
                            <div>
                                <span className="text-gray-500 font-bold text-xs block mb-2">Previous Clients:</span>
                                <div className="flex flex-wrap gap-2">
                                    {writer.brands.map((brand: string, i: number) => (
                                        <span key={i} className="text-[10px] uppercase font-bold tracking-widest bg-gray-100 text-gray-600 px-2 py-1 rounded-md border border-gray-200">
                                            {brand}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => setSelectedWriter(writer)}
                            className="w-full bg-gray-900 text-white font-bold uppercase tracking-widest text-xs py-4 rounded-xl hover:bg-black transition-colors shadow-md mt-auto pointer-events-auto z-10 relative"
                        >
                            Direct Hire
                        </button>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {selectedWriter && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-[2rem] p-8 max-w-lg w-full shadow-2xl relative"
                        >
                            <button
                                onClick={() => setSelectedWriter(null)}
                                className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
                            >
                                <XCircle size={24} />
                            </button>

                            {isSent ? (
                                <div className="text-center py-12 flex flex-col items-center">
                                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                                        <CheckCircle2 size={40} className="text-white fill-white" />
                                    </div>
                                    <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Offer Sent!</h3>
                                    <p className="text-gray-500 font-medium">We've notified {selectedWriter.name} of your direct offer.</p>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Hire {selectedWriter.name}</h3>
                                    <p className="text-sm font-medium text-gray-500 mb-8 border-b border-gray-100 pb-6">Skip the open board. Send a guaranteed offer directly to this creator's dashboard.</p>

                                    <div className="space-y-5 mb-8">
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7] block mb-2">Product Name</label>
                                            <input
                                                value={productName}
                                                onChange={(e) => setProductName(e.target.value)}
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 outline-none focus:border-[#a855f7]"
                                                placeholder="e.g. Summer Glow Serum"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7] block mb-2">Custom Brief / Requirements</label>
                                            <textarea
                                                value={customBrief}
                                                onChange={(e) => setCustomBrief(e.target.value)}
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 outline-none focus:border-[#a855f7] min-h-[100px] resize-none"
                                                placeholder="I need a 30s hook-heavy script focusing on..."
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7] block mb-2">Guaranteed Offer ($)</label>
                                            <input
                                                type="number"
                                                value={offerPrice}
                                                onChange={(e) => setOfferPrice(e.target.value)}
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-black text-2xl text-gray-900 outline-none focus:border-[#a855f7]"
                                            />
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleSendOffer}
                                        disabled={!productName || !customBrief || !offerPrice}
                                        className="w-full bg-gradient-to-r from-[#a855f7] to-[#f15bb5] text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-[#a855f7]/30 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-sm"
                                    >
                                        Send Official Offer
                                    </button>
                                </>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function BrandManager() {
    const [submissions, setSubmissions] = useState<any[]>(MOCK_SUBMISSIONS);
    const [activeTab, setActiveTab] = useState('briefs');
    const [activeRevision, setActiveRevision] = useState<any>(null);
    const [editableRevisions, setEditableRevisions] = useState<any[]>([]);
    const [writerRating, setWriterRating] = useState<number>(0);
    const [brandMessage, setBrandMessage] = useState('');
    const [briefFilter, setBriefFilter] = useState('All');

    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem('scriptflow_custom_submissions') || '[]');
            if (saved.length > 0) {
                const formatted = saved.map((s: any) => ({
                    id: s.id,
                    writer: s.writer,
                    rating: 5.0, // Default for new submissions
                    status: s.status,
                    preview: s.content,
                    price: s.price,
                    brandMessage: s.brandMessage,
                    revisions: []
                }));
                // Check if already in state by comparing IDs to prevent duplicate prepend if effects run twice
                setSubmissions(prev => {
                    const existingIds = new Set(prev.map(p => p.id));
                    const newSubs = formatted.filter((f: any) => !existingIds.has(f.id));
                    return [...newSubs, ...prev];
                });
            }
        } catch (e) { console.error('Error loading submissions', e); }
    }, []);

    const totalSubs = submissions.length;
    const approvedCount = submissions.filter(s => s.status === 'Approved').length;
    const totalRevCost = submissions.reduce((sum: number, sub: any) => sum + sub.revisions.reduce((rSum: number, r: any) => rSum + r.cost, 0), 0);
    const estimatedRoi = (4.8 + (approvedCount * 0.1) + (totalRevCost * 0.005)).toFixed(1);

    const sortedSubmissions = [...submissions].sort((a: any, b: any) => {
        if (a.status === 'Approved' && b.status !== 'Approved') return 1;
        if (a.status !== 'Approved' && b.status === 'Approved') return -1;
        return 0;
    });

    const roiAnalysis = `AI Analysis: Based on ${totalSubs} submissions with ${approvedCount} approved, your baseline ROI is expected to be ${estimatedRoi}x. Return scripts with specific feedback to optimize performance further!`;



    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black flex font-sans selection:bg-[#a855f7] selection:text-white">
            {/* Sidebar */}
            <aside className="w-20 lg:w-64 border-r border-gray-200 flex flex-col p-6 fixed inset-y-0 z-50 bg-[#f8f9fa]/80 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-12">
                    <Link href="/" className="w-10 h-10 bg-[#a855f7] rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-[#a855f7]/20">
                        <Zap className="text-white fill-white" size={20} />
                    </Link>
                    <span className="hidden lg:block font-bold tracking-tighter text-xl text-gray-900">ScriptFlow</span>
                </div>

                <div className="flex-1 space-y-2">
                    {[
                        { id: 'briefs', icon: LayoutDashboard, label: 'My Briefs' },
                        { id: 'talent', icon: Users, label: 'Talent Pool' },
                        { id: 'wallet', icon: Wallet, label: 'Financials' },
                        { id: 'settings', icon: Settings, label: 'Settings' },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-4 p-3 rounded-2xl transition-all ${activeTab === item.id ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100/50 hover:text-gray-900'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="hidden lg:block text-xs font-bold uppercase tracking-widest">{item.label}</span>
                        </button>
                    ))}
                </div>

                <Link href="/briefs/new" className="bg-[#a855f7] hover:bg-[#a855f7]/90 text-white shadow-xl shadow-[#a855f7]/20 transition-all font-bold tracking-wider text-sm lg:w-full rounded-2xl p-4 flex justify-center items-center gap-2">
                    <Plus size={20} />
                    <span className="hidden lg:block">New Brief</span>
                </Link>
            </aside>

            {/* Main Content */}
            <main className="ml-20 lg:ml-64 flex-1 p-6 lg:p-10 pt-10">
                {activeTab === 'talent' && <TalentContent />}
                {activeTab === 'wallet' && <WalletContent />}
                {activeTab === 'settings' && <SettingsContent />}
                {activeTab === 'briefs' && (
                    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Header */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                            <div>
                                <h1 className="text-5xl lg:text-6xl font-black tracking-tighter mb-2 text-gray-900">Management<span className="text-gray-300">Hub</span></h1>
                                <p className="text-gray-500 font-medium">You have 12 scripts waiting for your review.</p>
                            </div>
                            <div className="flex items-center gap-8 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                                <div className="text-right">
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Active Budget</div>
                                    <div className="text-3xl font-black tracking-tight text-[#a855f7]">$2,450.00</div>
                                </div>
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-12">
                            {/* Submissions List */}
                            <div className="lg:col-span-2 space-y-6">
                                <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
                                    <h3 className="text-xl font-bold text-gray-900">Recent Submissions</h3>
                                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-gray-400 tracking-widest">
                                        Filter:
                                        <select
                                            value={briefFilter}
                                            onChange={(e) => setBriefFilter(e.target.value)}
                                            className="text-[#a855f7] font-black bg-transparent outline-none cursor-pointer"
                                        >
                                            <option value="All">All</option>
                                            <option value="Reviewing">Reviewing</option>
                                            <option value="Approved">Approved</option>
                                            <option value="Pending">Pending</option>
                                        </select>
                                    </div>
                                </div>

                                {sortedSubmissions.filter((sub: any) => briefFilter === 'All' || sub.status === briefFilter).map((sub: any, i: number) => (
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        key={sub.id}
                                        className="bg-white hover:bg-gray-50/50 transition-colors border border-gray-200 shadow-sm rounded-3xl p-6 cursor-pointer group"
                                    >
                                        <div className="flex items-center justify-between mb-6">
                                            <Link href={`/writer/${sub.id}`} className="flex items-center gap-4 group/writer hover:opacity-80 transition-opacity">
                                                <div className="w-12 h-12 rounded-full bg-[#fce4f1]/50 border border-[#f4e2ed] flex items-center justify-center font-bold text-xs uppercase text-[#c87aa9]">
                                                    {sub.writer.split(' ').map((n: string) => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-lg text-gray-900 group-hover/writer:text-[#f15bb5] transition-colors flex items-center gap-2">
                                                        {sub.writer} <ArrowUpRight size={14} className="opacity-0 group-hover/writer:opacity-100 transition-opacity" />
                                                    </div>
                                                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                                        {sub.rating || 5.0} <Star size={10} fill="currentColor" className="text-yellow-400" /> • Requested: <span className="text-green-600 font-black">{sub.price || '$150'}</span>
                                                    </div>
                                                </div>
                                            </Link>
                                            <div className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest border ${sub.status === 'Approved' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-[#e4e9ff] text-[#697ccc] border-[#d8dcf2]'
                                                }`}>
                                                {sub.status}
                                            </div>
                                        </div>

                                        <p className="text-gray-600 text-base italic line-clamp-2 mb-8 group-hover:text-gray-900 transition-colors">
                                            "{sub.preview}"
                                        </p>

                                        <div className="flex items-center gap-3 pt-6 border-t border-gray-100">
                                            <button
                                                onClick={() => {
                                                    setActiveRevision(sub);
                                                    setBrandMessage(sub.brandMessage || '');
                                                    setWriterRating(0); // Reset rating
                                                }}
                                                className="flex-1 px-6 py-4 rounded-xl bg-white border border-gray-200 text-gray-900 shadow-sm hover:bg-gray-50 text-[10px] font-bold uppercase tracking-widest transition-colors text-center"
                                            >
                                                Review Submission
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Right Column: Brief Status */}
                            <div className="space-y-6">
                                <div className="bg-[#e4e9ff]/30 border border-[#d8dcf2] rounded-3xl p-8 shadow-sm">
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#697ccc] mb-6 flex items-center gap-2">
                                        <Clock size={14} /> Brief Status
                                    </h4>
                                    <div className="text-3xl font-bold mb-1 capitalize tracking-tight text-gray-900">Summer Serum</div>
                                    <div className="text-xs font-medium text-gray-500 mb-8">Role: Creative Director</div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-gray-500 font-bold">Total Submissions</span>
                                            <span className="font-black text-gray-900">{totalSubs}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-gray-500 font-bold">Approved</span>
                                            <span className="font-black text-green-500">{approvedCount}</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mt-2">
                                            <div className="h-full bg-[#697ccc] rounded-full transition-all duration-500" style={{ width: `${(approvedCount / Math.max(totalSubs, 1)) * 100}%` }} />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white border border-gray-200 rounded-3xl p-8 flex flex-col justify-between min-h-[280px] shadow-sm">
                                    <TrendingUp className="text-green-500 mb-4" size={32} />
                                    <div>
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Estimated ROI</div>
                                        <div className="text-5xl font-black tracking-tighter text-gray-900 flex items-end gap-2">
                                            {estimatedRoi}<span className="text-xl text-gray-400 mb-2 font-bold">x</span>
                                        </div>
                                    </div>
                                    <p className="text-[10px] uppercase font-bold text-[#a855f7] leading-relaxed mt-4 bg-[#f4e2ed]/50 p-4 rounded-xl border border-[#fce4f1] tracking-widest">
                                        {roiAnalysis}
                                    </p>
                                </div>


                            </div>
                        </div>
                    </div>
                )}
            </main>

            <AnimatePresence>
                {activeRevision && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-[2rem] p-8 max-w-lg w-full shadow-2xl relative"
                        >
                            <button
                                onClick={() => setActiveRevision(null)}
                                className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
                            >
                                <XCircle size={24} />
                            </button>

                            <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Review Submission</h3>
                            <div className="flex items-center justify-between mb-8">
                                <p className="text-sm font-medium text-gray-500">Script #{activeRevision.id} • Writer: {activeRevision.writer}</p>

                                {/* Star Rating UI */}
                                <div className="flex flex-col items-end">
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-yellow-500 mb-1">Rate Writer</span>
                                    <div className="flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star
                                                key={star}
                                                size={18}
                                                className={`cursor-pointer transition-colors ${writerRating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 hover:text-yellow-200'}`}
                                                onClick={() => setWriterRating(star)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mb-8">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7] block mb-2 flex items-center gap-2">
                                    <XCircle size={14} /> Request Changes / Rejection Motivation
                                </label>
                                <textarea
                                    value={brandMessage}
                                    onChange={(e) => setBrandMessage(e.target.value)}
                                    placeholder="Explain required script edits or why you are negotiating their requested pay..."
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm font-medium text-gray-900 shadow-sm outline-none focus:border-red-400 transition-colors min-h-[100px]"
                                />
                            </div>

                            <div className="border-t border-gray-200 pt-6">
                                <div className="flex justify-between items-center mb-8">
                                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Target Payment</span>
                                    <span className="text-4xl font-black tracking-tight text-[#a855f7]">
                                        {activeRevision.price || '$150.00'}
                                    </span>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        onClick={() => {
                                            const updated = submissions.map(s => s.id === activeRevision.id ? { ...s, status: 'Changes Requested', brandMessage } : s);
                                            setSubmissions(updated);
                                            const customSubs = updated.filter(s => s.id.startsWith('sub-'));
                                            if (customSubs.length > 0) {
                                                localStorage.setItem('scriptflow_custom_submissions', JSON.stringify(customSubs));
                                            }
                                            setActiveRevision(null);
                                        }}
                                        disabled={!brandMessage}
                                        className="px-6 py-4 bg-white border border-red-200 text-red-600 font-bold uppercase tracking-widest text-[10px] rounded-xl hover:bg-red-50 transition-all shadow-sm text-center flex items-center justify-center disabled:opacity-50"
                                    >
                                        Return to Writer
                                    </button>
                                    <Link
                                        onClick={() => {
                                            const updated = submissions.map(s => s.id === activeRevision.id ? { ...s, status: 'Approved', rating: writerRating || s.rating, brandMessage: '' } : s);
                                            setSubmissions(updated);
                                            const customSubs = updated.filter(s => s.id.startsWith('sub-'));
                                            if (customSubs.length > 0) {
                                                localStorage.setItem('scriptflow_custom_submissions', JSON.stringify(customSubs));
                                            }
                                            setActiveRevision(null);
                                        }}
                                        href={`/checkout?amount=${activeRevision.price ? activeRevision.price.replace('$', '') : '150'}`}
                                        className="flex-1 px-6 py-4 bg-gray-900 text-white font-bold uppercase tracking-widest text-[10px] rounded-xl hover:bg-black transition-all shadow-md text-center flex items-center justify-center cursor-pointer"
                                    >
                                        Approve & Escrow
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </div>
    );
}
