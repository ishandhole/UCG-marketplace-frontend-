'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Zap, BrainCircuit, CreditCard, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SubscribePage() {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
    const [isProcessing, setIsProcessing] = useState(false);
    const router = useRouter();

    const handleSubscribe = () => {
        setIsProcessing(true);
        // Direct them to the custom Pro Checkout page, passing the plan type
        router.push(`/subscribe/checkout?plan=${billingCycle}`);
    };

    const monthlyPrice = 50;
    const yearlyPrice = 300;

    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black flex flex-col font-sans selection:bg-[#a855f7] selection:text-white relative overflow-hidden">
            {/* Nav */}
            <nav className="relative z-50 p-6 flex justify-between items-center border-b border-gray-200 bg-white/50 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <Link href="/" className="w-10 h-10 bg-[#a855f7] rounded-xl flex items-center justify-center shadow-lg shadow-[#a855f7]/20">
                        <Zap className="text-white fill-white" size={20} />
                    </Link>
                    <span className="text-xl font-bold tracking-tighter text-gray-900">ScriptFlow Pro</span>
                </div>
                <Link href="/" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors">
                    <ArrowLeft size={14} /> Back to Hub
                </Link>
            </nav>

            <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-20 relative z-10 flex flex-col items-center justify-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fce4f1]/50 border border-[#f4e2ed] text-[10px] font-bold uppercase tracking-widest text-[#c87aa9] mb-6">
                        <BrainCircuit size={12} fill="currentColor" /> Pro Subscription
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 leading-tight text-gray-900">
                        Unlock <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#f15bb5]">AI Trend Analysis.</span>
                    </h1>
                    <p className="text-gray-500 font-medium text-sm leading-relaxed">
                        Connect your ad accounts directly to ScriptFlow's neural modeling engine. Get hyper-accurate ROAS projections, specific UGC script trend data, and predictive revenue models for your brand.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm inline-flex mb-12 relative"
                >
                    <button
                        onClick={() => setBillingCycle('monthly')}
                        className={`relative z-10 w-48 py-3 text-sm font-bold rounded-xl transition-colors flex items-center justify-center ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        Monthly
                    </button>
                    <button
                        onClick={() => setBillingCycle('yearly')}
                        className={`relative z-10 w-48 py-3 text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 ${billingCycle === 'yearly' ? 'text-white' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        Yearly
                    </button>

                    {/* Active Pill background */}
                    <div
                        className={`absolute top-1.5 bottom-1.5 w-48 bg-gray-900 rounded-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${billingCycle === 'monthly' ? 'translate-x-0' : 'translate-x-full'}`}
                        style={{ left: '0.375rem' }}
                    />
                </motion.div>

                {/* Pricing Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="w-full max-w-md"
                >
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-[#a855f7]/10 border border-[#a855f7]/20 relative overflow-hidden group">

                        {/* Glow effect */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#a855f7]/5 rounded-full blur-3xl group-hover:bg-[#a855f7]/10 transition-colors" />

                        <div className="relative z-10">
                            <h2 className="text-2xl font-black tracking-tight text-gray-900 mb-2">Pro Analysis Tier</h2>
                            <p className="text-sm text-gray-500 font-medium mb-8">
                                {billingCycle === 'monthly'
                                    ? 'Perfect for smaller brands wanting to test the waters with AI-driven analytics on a flexible month-to-month basis.'
                                    : 'The ultimate data suite locked in for scaling e-commerce brands pushing $50k+/mo in ad spend.'}
                            </p>

                            <div className="flex items-end gap-1 mb-8">
                                <span className="text-5xl font-black tracking-tighter text-gray-900">
                                    ${billingCycle === 'monthly' ? monthlyPrice : yearlyPrice}
                                </span>
                                <span className="text-gray-500 font-bold mb-1">{billingCycle === 'monthly' ? '/ month' : '/ year'}</span>
                            </div>

                            {billingCycle === 'yearly' && (
                                <p className="text-[10px] font-bold uppercase tracking-widest text-green-600 bg-green-50 rounded-lg px-3 py-2 border border-green-100 inline-block mb-8">
                                    Billed annually at $300
                                </p>
                            )}

                            <div className="space-y-4 mb-10">
                                {[
                                    'Unlimited brand AI growth reports',
                                    'Secure ad account integration',
                                    'UGC market trend scraping (Daily)',
                                    'Custom script ROI forecasting',
                                    'Priority direct writer matching'
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-5 h-5 rounded-full bg-[#fce4f1] text-[#c87aa9] flex items-center justify-center shrink-0">
                                            <CheckCircle2 size={12} fill="currentColor" className="text-white" />
                                        </div>
                                        <span className="text-sm font-semibold text-gray-700">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={handleSubscribe}
                                disabled={isProcessing}
                                className="w-full bg-gradient-to-r from-[#a855f7] to-[#f15bb5] text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-[#a855f7]/30 flex items-center justify-center gap-2 group disabled:opacity-70"
                            >
                                {isProcessing ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing Payment...
                                    </>
                                ) : (
                                    <>
                                        <CreditCard size={18} /> Pay & Start Analysis
                                    </>
                                )}
                            </button>

                            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                <ShieldCheck size={12} /> Secure 256-bit Stripe Checkout
                            </div>
                        </div>
                    </div>
                </motion.div>
            </main>
        </div>
    );
}
