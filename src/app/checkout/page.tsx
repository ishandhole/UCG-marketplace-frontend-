'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CreditCard, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function StripeCheckoutUI() {
    const [amount, setAmount] = React.useState('150.00');

    React.useEffect(() => {
        const queryAmount = new URLSearchParams(window.location.search).get('amount');
        if (queryAmount && parseInt(queryAmount) > 0) {
            setAmount(queryAmount);
        }
    }, []);

    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black flex items-center justify-center p-6 lg:p-20 relative overflow-hidden font-sans selection:bg-[#a855f7] selection:text-white">
            {/* Background Accents (Pastel) */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#f5d0e3]/40 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#d8dcf2]/50 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left: Escrow Logic / Trust */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8"
                >
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#e4e9ff] border border-[#d8dcf2] text-[10px] font-bold text-[#697ccc] uppercase tracking-widest mb-6 shadow-sm">
                            <ShieldCheck size={14} /> Secure Escrow
                        </div>
                        <h1 className="text-6xl lg:text-7xl font-bold tracking-tight leading-none mb-6 text-gray-900">
                            Fund <br /> <span className="text-[#a855f7] italic font-normal">the Brief.</span>
                        </h1>
                        <p className="text-lg text-gray-500 max-w-md leading-relaxed font-medium">
                            Your payment is held securely in escrow. Funds are only released to the writer <strong className="text-gray-900">after you approve</strong> the final script.
                        </p>
                    </div>

                    <div className="space-y-6 pt-8 border-t border-gray-200">
                        {[
                            { title: 'Zero Risk Review', desc: '100% refund guarantee if no submissions meet your standard.' },
                            { title: 'Instant Asset Transfer', desc: 'Full commercial rights transfer immediately upon approval.' },
                            { title: 'Stripe Secured', desc: 'Bank-grade encryption powered by the leading payment gateway.' }
                        ].map((feature, idx) => (
                            <div key={idx} className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-green-50 border border-green-100 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                                    <CheckCircle2 size={14} className="text-green-500 shadow-sm" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">{feature.title}</h4>
                                    <p className="text-sm text-gray-500 leading-relaxed font-medium">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Right: Mock Stripe Terminal */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8 lg:p-12 relative overflow-hidden"
                >
                    {/* Stripe Branding Header */}
                    <div className="flex items-center justify-between mb-10 pb-6 border-b border-gray-100">
                        <div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Pay To</div>
                            <div className="font-bold text-xl text-gray-900">ScriptFlow Escrow</div>
                        </div>
                        <div className="text-right">
                            <div className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7] mb-1">Total Due</div>
                            <div className="text-3xl font-bold tracking-tight text-gray-900">${amount}</div>
                        </div>
                    </div>

                    {/* Mock Card Input Form */}
                    <form className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-1">Card Information</label>
                            <div className="relative">
                                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    disabled
                                    placeholder="•••• •••• •••• 4242"
                                    className="w-full bg-gray-50 border border-gray-200 border-b-0 rounded-t-xl px-12 py-4 focus:outline-none transition-colors text-sm font-bold tracking-widest text-gray-900 placeholder:text-gray-400"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-0 relative -top-px">
                                <input
                                    disabled
                                    placeholder="MM / YY"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-bl-xl px-4 py-4 focus:outline-none transition-colors text-sm font-bold tracking-widest text-gray-900 placeholder:text-gray-400"
                                />
                                <div className="relative">
                                    <input
                                        disabled
                                        placeholder="CVC"
                                        className="w-full bg-gray-50 border border-gray-200 border-l-0 rounded-br-xl px-4 py-4 focus:outline-none transition-colors text-sm font-bold tracking-widest text-gray-900 placeholder:text-gray-400"
                                    />
                                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 pt-6">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-1">Cardholder Name</label>
                            <input
                                disabled
                                placeholder="Lando Norris"
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:outline-none transition-colors text-sm font-bold text-gray-900 placeholder:text-gray-400"
                            />
                        </div>

                        <button
                            type="button"
                            disabled
                            className="w-full mt-8 py-5 rounded-xl bg-black text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 group cursor-not-allowed opacity-80 shadow-md"
                        >
                            Fund Brief — ${amount} <ArrowRight size={16} />
                        </button>

                        <div className="text-center mt-6">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                Powered by <span className="text-gray-700 font-black tracking-widest">Stripe</span> Processing
                            </span>
                        </div>
                    </form>

                    {/* Overlay indicating this is a UI Mockup */}
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-md flex items-center justify-center flex-col p-8 text-center opacity-0 hover:opacity-100 transition-opacity z-20">
                        <ShieldCheck size={48} className="text-[#a855f7] mb-4" />
                        <h3 className="text-2xl font-bold tracking-tight text-gray-900 mb-2">Checkout UI Component</h3>
                        <p className="text-sm font-medium text-gray-600 mb-6 max-w-sm">This interface will be replaced by the heavily optimized Stripe Checkout flow in production to guarantee PCI compliance.</p>
                        <Link href="/dashboard/brand" className="text-[10px] font-bold uppercase tracking-widest bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-sm">
                            Return to Dashboard
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
