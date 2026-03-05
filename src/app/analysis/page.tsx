'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, TrendingUp, Zap, BarChart3, Database, ShieldCheck, Activity, BrainCircuit } from 'lucide-react';
import Link from 'next/link';

export default function AnalysisPage() {
    const [step, setStep] = useState(1);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    // User / Company Inputs
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [companyDetails, setCompanyDetails] = useState({
        name: '',
        revenue: '',
        sales: '',
        productName: '',
        productCost: '',
        adSpend: ''
    });

    // Mock Result Data based on inputs
    const [results, setResults] = useState<{
        roasIncrease: number;
        projectedRevenue: number;
        cacReduction: number;
        trend: string;
    } | null>(null);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(2); // Move to Details Input after "Login"
    };

    const handleAnalyze = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(3); // Analyzing State
        setIsAnalyzing(true);

        setTimeout(() => {
            // Generate mock but realistic-looking data based on their input
            const revNum = parseFloat(companyDetails.revenue.replace(/[^0-9.]/g, '')) || 10000;
            const spendNum = parseFloat(companyDetails.adSpend.replace(/[^0-9.]/g, '')) || 1000;

            setResults({
                roasIncrease: Math.min((revNum / spendNum) * 1.5, 4.2), // Mock 1.5x to max 4.2 multiplier
                projectedRevenue: revNum * 1.45, // 45% projected lift
                cacReduction: 38.5, // 38.5% cheaper clicks
                trend: "Hyper-Growth Phase: Transitioning from static images to native UGC script frameworks is projected to compound ad engagement rates by 210%."
            });

            setIsAnalyzing(false);
            setStep(4); // Results Dashboard
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans selection:bg-[#a855f7] selection:text-white relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#a855f7]/20 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none" />

            {/* Nav */}
            <nav className="relative z-50 p-6 flex justify-between items-center border-b border-white/10 bg-black/20 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <Link href="/" className="w-10 h-10 bg-white/10 text-[#a855f7] border border-white/20 rounded-xl flex items-center justify-center">
                        <BrainCircuit size={20} />
                    </Link>
                    <span className="text-xl font-bold tracking-tighter">Pro Analysis</span>
                </div>
                <Link href="/" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
                    <ArrowLeft size={14} /> Back to Hub
                </Link>
            </nav>

            <main className="flex-1 flex items-center justify-center p-6 relative z-10">
                <AnimatePresence mode="wait">

                    {/* STEP 1: Log In */}
                    {step === 1 && (
                        <motion.div
                            key="login-step"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                            className="bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-10 max-w-md w-full shadow-2xl"
                        >
                            <div className="flex justify-center mb-6">
                                <div className="p-3 bg-[#a855f7]/10 text-[#a855f7] rounded-2xl border border-[#a855f7]/20">
                                    <ShieldCheck size={32} />
                                </div>
                            </div>
                            <h2 className="text-3xl font-black text-center mb-2 tracking-tight">Pro Connect</h2>
                            <p className="text-gray-400 text-center text-sm font-medium mb-8">Securely log in to your brand account to access the AI trend analysis engine.</p>

                            <form onSubmit={handleLogin} className="space-y-4">
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Brand Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] outline-none transition-all text-sm mt-1"
                                        placeholder="founder@brand.com"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Password</label>
                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] outline-none transition-all text-sm mt-1"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <button type="submit" className="w-full bg-[#a855f7] hover:bg-[#a855f7]/90 text-white font-bold py-3 mt-4 rounded-xl shadow-lg shadow-[#a855f7]/20 transition-all text-sm">
                                    Authenticate & Continue
                                </button>
                            </form>
                        </motion.div>
                    )}

                    {/* STEP 2: Enter Financial Details */}
                    {step === 2 && (
                        <motion.div
                            key="details-step"
                            initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                            className="bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-10 max-w-xl w-full shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h2 className="text-2xl font-black tracking-tight mb-1">Company Data</h2>
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Input your metrics to generate the AI projection.</p>
                                </div>
                                <div className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                                    <Database size={10} /> Secure Connection
                                </div>
                            </div>

                            <form onSubmit={handleAnalyze} className="grid grid-cols-2 gap-y-6 gap-x-4">
                                <div className="col-span-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Company Name</label>
                                    <input required value={companyDetails.name} onChange={(e) => setCompanyDetails({ ...companyDetails, name: e.target.value })} className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] outline-none transition-all text-sm mt-1" placeholder="e.g. Lumi Gloss" />
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Total Monthly Revenue</label>
                                    <input required value={companyDetails.revenue} onChange={(e) => setCompanyDetails({ ...companyDetails, revenue: e.target.value })} className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] outline-none transition-all text-sm mt-1" placeholder="$50,000" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Avg. Monthly Sales (Units)</label>
                                    <input required value={companyDetails.sales} onChange={(e) => setCompanyDetails({ ...companyDetails, sales: e.target.value })} className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] outline-none transition-all text-sm mt-1" placeholder="1,200" />
                                </div>

                                <div className="col-span-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Best Selling Product Name</label>
                                    <input required value={companyDetails.productName} onChange={(e) => setCompanyDetails({ ...companyDetails, productName: e.target.value })} className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] outline-none transition-all text-sm mt-1" placeholder="e.g. Hydrating Lip Oil" />
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Product Retail Price</label>
                                    <input required value={companyDetails.productCost} onChange={(e) => setCompanyDetails({ ...companyDetails, productCost: e.target.value })} className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] outline-none transition-all text-sm mt-1" placeholder="$35.00" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Monthly Ad Spend</label>
                                    <input required value={companyDetails.adSpend} onChange={(e) => setCompanyDetails({ ...companyDetails, adSpend: e.target.value })} className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] outline-none transition-all text-sm mt-1" placeholder="$15,000" />
                                </div>

                                <div className="col-span-2 mt-4">
                                    <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-[#a855f7] text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90 transition-all text-sm flex items-center justify-center gap-2">
                                        <Activity size={16} /> Run Neural Ad Analysis
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    )}

                    {/* STEP 3: Loading / Analyzing */}
                    {step === 3 && (
                        <motion.div
                            key="analyzing-step"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                            className="flex flex-col items-center justify-center space-y-6"
                        >
                            <div className="relative w-32 h-32 flex items-center justify-center">
                                {/* Outer rings */}
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-t-2 border-r-2 border-[#a855f7] rounded-full opacity-50" />
                                <motion.div animate={{ rotate: -360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute inset-2 border-b-2 border-l-2 border-blue-500 rounded-full opacity-50" />

                                <BrainCircuit size={40} className="text-white animate-pulse" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-2xl font-black mb-1">Crunching Financial Data</h3>
                                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Evaluating {companyDetails.name || 'Your Brand'} against active marketplace trends...</p>
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 4: Beautiful Results Dashboard */}
                    {step === 4 && results && (
                        <motion.div
                            key="results-step"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full max-w-5xl"
                        >
                            <div className="mb-10 text-center">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#a855f7]/10 border border-[#a855f7]/20 text-[10px] font-bold uppercase tracking-widest text-[#a855f7] mb-4">
                                    <TrendingUp size={12} /> Analysis Complete
                                </div>
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">Projected Growth <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#f15bb5]">Report.</span></h1>
                                <p className="text-gray-400 font-medium">Data modeling based on integrating ScriptFlow UGC directly into &quot;{companyDetails.name}&quot; ad accounts.</p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-6 mb-6">
                                {/* Card 1 */}
                                <div className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-3xl p-6 hover:bg-gray-800/50 transition-colors">
                                    <div className="w-10 h-10 bg-green-500/10 text-green-400 rounded-xl flex items-center justify-center mb-4">
                                        <TrendingUp size={20} />
                                    </div>
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Est. ROAS Lift</div>
                                    <div className="text-4xl font-black text-white">{results.roasIncrease.toFixed(1)}x</div>
                                    <div className="text-xs text-green-400 mt-2 font-medium">Compared to generic static ads</div>
                                </div>

                                {/* Card 2 */}
                                <div className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-3xl p-6 hover:bg-gray-800/50 transition-colors">
                                    <div className="w-10 h-10 bg-[#a855f7]/10 text-[#a855f7] rounded-xl flex items-center justify-center mb-4">
                                        <BarChart3 size={20} />
                                    </div>
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">New Gen Revenue</div>
                                    <div className="text-4xl font-black text-white">${results.projectedRevenue.toLocaleString()}</div>
                                    <div className="text-xs text-[#a855f7] mt-2 font-medium">Monthly projected volume</div>
                                </div>

                                {/* Card 3 */}
                                <div className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-3xl p-6 hover:bg-gray-800/50 transition-colors">
                                    <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center mb-4">
                                        <Zap size={20} />
                                    </div>
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">CAC Reduction</div>
                                    <div className="text-4xl font-black text-white">{results.cacReduction}%</div>
                                    <div className="text-xs text-blue-400 mt-2 font-medium">Lower cost per acquisition</div>
                                </div>
                            </div>

                            <div className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-3xl p-8 mb-8 flex flex-col md:flex-row gap-8 items-center">
                                <div className="flex-1">
                                    <h3 className="text-xl font-black tracking-tight mb-2">Trend Analysis: {companyDetails.productName}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{results.trend}</p>
                                    <p className="text-gray-400 text-sm leading-relaxed mt-4">By sourcing multiple unique scripts simultaneously from the ScriptFlow talent pool, {companyDetails.name} hedges ad fatigue and ensures continuous top-of-funnel flow.</p>
                                </div>
                                <div className="shrink-0 w-full md:w-64">
                                    <div className="bg-black/50 border border-gray-800 rounded-2xl p-4">
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-4">Ad Spend Efficiency</div>

                                        {/* Mock Data Bars */}
                                        <div className="space-y-3">
                                            <div>
                                                <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
                                                    <span>Static Images</span>
                                                    <span>20%</span>
                                                </div>
                                                <div className="w-full bg-gray-800 rounded-full h-1.5">
                                                    <div className="bg-gray-500 h-1.5 rounded-full" style={{ width: '20%' }} />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
                                                    <span>Agency Videos</span>
                                                    <span>45%</span>
                                                </div>
                                                <div className="w-full bg-gray-800 rounded-full h-1.5">
                                                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '45%' }} />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="flex justify-between text-xs font-medium text-[#a855f7] mb-1">
                                                    <span>ScriptFlow UGC</span>
                                                    <span>94%</span>
                                                </div>
                                                <div className="w-full bg-gray-800 rounded-full h-1.5">
                                                    <div className="bg-gradient-to-r from-[#a855f7] to-[#f15bb5] h-1.5 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" style={{ width: '94%' }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-center mt-8">
                                <Link href="/auth?role=brand" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-100 transition-all shadow-xl shadow-white/10 uppercase tracking-widest text-xs">
                                    Start Scaling Now <ArrowLeft className="rotate-180" size={14} />
                                </Link>
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>
            </main>
        </div>
    );
}
