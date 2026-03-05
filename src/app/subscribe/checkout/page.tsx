'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lock, CreditCard, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

export default function ProCheckoutPage() {
    const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
    // Form fields
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');
    const [name, setName] = useState('');

    // Prevent hydration bugs with useSearchParams
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const router = useRouter();
    const searchParams = useSearchParams();

    const plan = mounted ? (searchParams?.get('plan') || 'yearly') : 'yearly';
    const price = plan === 'monthly' ? '$50.00' : '$300.00';
    const planName = plan === 'monthly' ? 'Monthly' : 'Yearly';

    // Format card number with spaces
    const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/\D/g, '');
        const formatted = val.substring(0, 16).match(/.{1,4}/g)?.join(' ') || val;
        setCardNumber(formatted);
    };

    // Format expiry 
    const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/\D/g, '');
        if (val.length >= 2) {
            setExpiry(`${val.substring(0, 2)}/${val.substring(2, 4)}`);
        } else {
            setExpiry(val);
        }
    };

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('processing');

        // Simulating bank API connection & payment success
        setTimeout(() => {
            setStep('success');

            // Redirect to AI analysis after seeing success screen for 2.5 seconds
            setTimeout(() => {
                router.push('/analysis');
            }, 2500);

        }, 3000);
    };

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans selection:bg-[#a855f7] selection:text-white relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#a855f7]/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none" />

            <nav className="relative z-50 p-6 flex justify-between items-center border-b border-white/5">
                <Link href="/subscribe" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
                    <ArrowLeft size={14} /> Back to Plans
                </Link>
                <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-gray-400">
                    <Lock size={12} className="text-green-500" /> Secure Checkout
                </div>
            </nav>

            <main className="flex-1 flex items-center justify-center p-6 relative z-10 w-full max-w-6xl mx-auto">
                <AnimatePresence mode="wait">

                    {step === 'form' && (
                        <motion.div
                            key="form-step"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                            className="bg-gray-900/60 backdrop-blur-xl border border-gray-800 rounded-[2.5rem] p-8 md:p-12 w-full shadow-2xl flex flex-col md:flex-row gap-12"
                        >
                            {/* Left Side: Order Summary */}
                            <div className="flex-1">
                                <h1 className="text-3xl font-black tracking-tight mb-2">Complete Order</h1>
                                <p className="text-gray-400 text-sm font-medium mb-10">You are subscribing to the ScriptFlow AI Trend <span className="text-[#a855f7]">{planName}</span> Tier.</p>

                                <div className="space-y-6 bg-black/40 border border-gray-800 rounded-2xl p-6">
                                    <div className="flex justify-between items-center pb-6 border-b border-gray-800">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-[#a855f7]/10 text-[#a855f7] rounded-xl flex items-center justify-center">
                                                <Cpu size={20} />
                                            </div>
                                            <div>
                                                <div className="font-bold">Pro Analysis Tier</div>
                                                <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Billed {planName}</div>
                                            </div>
                                        </div>
                                        <div className="font-bold">{price}</div>
                                    </div>

                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-400 font-medium">Subtotal</span>
                                        <span className="font-medium text-gray-300">{price}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-6 border-t border-gray-800">
                                        <span className="font-bold">Total Due Today</span>
                                        <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#f15bb5]">{price}</span>
                                    </div>
                                </div>

                                <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#a855f7] bg-[#a855f7]/10 border border-[#a855f7]/20 px-4 py-2 rounded-lg inline-flex">
                                    <ShieldCheck size={14} /> 256-Bit Encrypted
                                </div>
                            </div>

                            {/* Right Side: Payment Form */}
                            <div className="flex-1 md:border-l border-gray-800 md:pl-12">
                                <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><CreditCard size={18} className="text-gray-400" /> Secure Payment</h2>

                                <form onSubmit={handlePayment} className="space-y-5">
                                    <div>
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Name on Card</label>
                                        <input
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] outline-none transition-all text-sm mt-1 placeholder:text-gray-700 font-medium text-lg"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Card Number</label>
                                        <input
                                            required
                                            maxLength={19}
                                            value={cardNumber}
                                            onChange={handleCardChange}
                                            className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] outline-none transition-all text-sm mt-1 tracking-widest font-mono placeholder:text-gray-700 font-medium text-lg"
                                            placeholder="0000 0000 0000 0000"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Expiry Date</label>
                                            <input
                                                required
                                                maxLength={5}
                                                value={expiry}
                                                onChange={handleExpiryChange}
                                                className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] outline-none transition-all text-sm mt-1 font-mono placeholder:text-gray-700 font-medium tracking-widest text-lg"
                                                placeholder="MM/YY"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">CVC</label>
                                            <input
                                                required
                                                maxLength={4}
                                                value={cvc}
                                                onChange={(e) => setCvc(e.target.value.replace(/\D/g, ''))}
                                                type="password"
                                                className="w-full bg-black/50 border border-gray-800 text-white rounded-xl px-4 py-3 focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] outline-none transition-all text-sm mt-1 font-mono placeholder:text-gray-700 font-medium tracking-widest text-lg"
                                                placeholder="•••"
                                            />
                                        </div>
                                    </div>

                                    <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-[#a855f7] hover:opacity-90 text-white font-bold py-4 mt-6 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all flex items-center justify-center gap-2 group text-base uppercase tracking-wider">
                                        Pay {price} <ArrowLeft className="rotate-180 group-hover:translate-x-1 transition-transform" size={18} />
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    )}

                    {step === 'processing' && (
                        <motion.div
                            key="process-step"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                            className="flex flex-col items-center justify-center space-y-6"
                        >
                            <div className="relative w-24 h-24 flex items-center justify-center">
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-t-2 border-l-2 border-[#a855f7] rounded-full" />
                                <Lock size={32} className="text-white animate-pulse" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-2xl font-black mb-1">Authenticating Card</h3>
                                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Handshaking with secure banking network...</p>
                            </div>
                        </motion.div>
                    )}

                    {step === 'success' && (
                        <motion.div
                            key="success-step"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center flex flex-col items-center justify-center max-w-md w-full"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.4)] mb-8"
                            >
                                <CheckCircle2 size={48} className="text-white fill-white" />
                            </motion.div>
                            <h2 className="text-4xl font-black tracking-tight mb-4">Payment Successful</h2>
                            <p className="text-gray-400 font-medium mb-12 text-lg">
                                Welcome to ScriptFlow Pro! Your {planName} subscription ({price}) is now active.
                            </p>
                            <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden mb-6">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 2.5, ease: "linear" }}
                                    className="h-full bg-gradient-to-r from-green-400 to-[#a855f7]"
                                />
                            </div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#a855f7] animate-pulse">
                                Rerouting to Analysis Engine...
                            </p>
                        </motion.div>
                    )}

                </AnimatePresence>
            </main>
        </div>
    );
}
