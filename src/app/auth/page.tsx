'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, UserCircle, ShoppingBag, PenTool, ArrowUpRight, Star, Play, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
const BRAND_EXAMPLES = [
    { id: 1, brand: "Lumi Gloss", hook: "Viral TikTok Hook (3M+ Views)", roi: "12x ROI", bg: "bg-gradient-to-br from-[#f15bb5]/20 to-[#a855f7]/20" },
    { id: 2, brand: "FitTracker", hook: "High-Energy Shorts Ad", roi: "8.5x ROI", bg: "bg-gradient-to-br from-[#697ccc]/20 to-[#e4e9ff]" },
    { id: 3, brand: "Aura Fragrance", hook: "Cinematic Pinterest Ad", roi: "15x ROI", bg: "bg-gradient-to-br from-[#a3c965]/20 to-[#d4e6b5]" }
];

const WRITER_EXAMPLES = [
    { id: 'w1', name: "Sarah Jenkins", earned: "$24k+", rating: 4.9, niche: "Beauty & Wellness" },
    { id: 'w2', name: "Alex Rivera", earned: "$18k+", rating: 4.8, niche: "Tech & Gadgets" },
    { id: 'w3', name: "Emma Stone", earned: "$32k+", rating: 5.0, niche: "Fashion & Apparel" }
];

function AuthForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(false);
    const [role, setRole] = useState<'brand' | 'writer' | null>(null);

    useEffect(() => {
        const urlRole = searchParams.get('role');
        if (urlRole === 'brand' || urlRole === 'writer') {
            setRole(urlRole);
        }
    }, [searchParams]);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [topWriters, setTopWriters] = useState<any[]>(WRITER_EXAMPLES);

    useEffect(() => {
        try {
            const subs = JSON.parse(localStorage.getItem('scriptflow_custom_submissions') || '[]');
            if (subs.length > 0) {
                // Get unique writers from submissions
                const uniqueWriters = new Map();

                subs.forEach((sub: any) => {
                    if (!uniqueWriters.has(sub.writer) && sub.status === 'Approved') {
                        uniqueWriters.set(sub.writer, {
                            id: sub.writer,
                            name: sub.writer,
                            earned: sub.price || "$150",
                            rating: sub.rating || 5.0,
                            niche: "Custom Briefs"
                        });
                    }
                });

                const dynamicWriters = Array.from(uniqueWriters.values());
                // Merge dynamic with static, take top 3
                const combined = [...dynamicWriters, ...WRITER_EXAMPLES].reduce((acc, current) => {
                    const x = acc.find((item: any) => item.name === current.name);
                    if (!x) {
                        return acc.concat([current]);
                    } else {
                        return acc;
                    }
                }, []).slice(0, 3);

                setTopWriters(combined);
            }
        } catch (e) { }
    }, []);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // Mock authentication for now until Supabase is fully configured on the backend
        setTimeout(() => {
            setLoading(false);
            if (!email || !password || (!isLogin && !fullName)) {
                setError('Please fill in all fields.');
                return;
            }

            if (!isLogin && role === 'writer' && fullName) {
                // Sign up: register the new writer and save their session
                try {
                    const existingWriters = JSON.parse(localStorage.getItem('scriptflow_registered_writers') || '[]');
                    const alreadyExists = existingWriters.find((w: any) => w.name === fullName);
                    if (!alreadyExists) {
                        const newWriter = {
                            id: `W-${Date.now()}`,
                            name: fullName,
                            email,
                            rating: 5.0,
                            scriptsSold: 0,
                            niche: 'New Creator',
                            brands: []
                        };
                        localStorage.setItem('scriptflow_registered_writers', JSON.stringify([...existingWriters, newWriter]));
                    }
                } catch (e) {
                    console.error("Failed to save new writer", e);
                }
                // Save current session with the full name they just signed up with
                localStorage.setItem('scriptflow_current_session', JSON.stringify({ name: fullName, email, role: 'writer' }));
            } else if (isLogin && role === 'writer') {
                // Login: try to recover name from registered writers list by email
                try {
                    const existingWriters = JSON.parse(localStorage.getItem('scriptflow_registered_writers') || '[]');
                    const found = existingWriters.find((w: any) => w.email === email);
                    const name = found ? found.name : email.split('@')[0]; // fallback: use email prefix
                    localStorage.setItem('scriptflow_current_session', JSON.stringify({ name, email, role: 'writer' }));
                } catch (e) {
                    localStorage.setItem('scriptflow_current_session', JSON.stringify({ name: email.split('@')[0], email, role: 'writer' }));
                }
            } else if (role === 'brand') {
                localStorage.setItem('scriptflow_current_session', JSON.stringify({ name: fullName || 'Brand User', email, role: 'brand' }));
            }

            if (role === 'brand') {
                router.push('/dashboard/brand');
            } else {
                router.push('/briefs');
            }
        }, 1000);
    };

    // Animation variants
    const slideVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 }
    };

    return (
        <div className="min-h-screen bg-[#f8f9fa] text-black flex items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-[#a855f7] selection:text-white">
            {/* Background Accents (Pastel) */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#f5d0e3]/40 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d8dcf2]/50 blur-[120px] rounded-full pointer-events-none" />

            <Link href="/" className="absolute top-10 left-10 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors z-50">
                <ArrowLeft size={14} /> Back to Hub
            </Link>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`w-full relative z-10 transition-all duration-500 ease-in-out ${role ? 'max-w-5xl flex flex-col lg:flex-row gap-8 items-center' : 'max-w-md'}`}
            >
                {/* Brand & Writer Success Examples Panel */}
                <AnimatePresence>
                    {role === 'brand' && (
                        <motion.div
                            initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                            className="hidden lg:flex flex-1 w-full bg-gray-900 rounded-[2.5rem] p-10 text-white flex-col justify-center border border-gray-800 shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#a855f7]/20 blur-[100px] rounded-full" />
                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold uppercase tracking-widest text-[#f5d0e3] mb-8">
                                    <Star size={12} fill="currentColor" /> Pro Agency Work
                                </div>
                                <h2 className="text-4xl font-black tracking-tight mb-4 leading-tight">Scale your brand with <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#f15bb5]">Proven Winners.</span></h2>
                                <p className="text-gray-400 font-medium text-sm mb-10 leading-relaxed max-w-sm">Join top e-commerce brands sourcing viral, high-converting scripts directly from the top 1% of UGC creators.</p>

                                <div className="space-y-4">
                                    {BRAND_EXAMPLES.map((ex) => (
                                        <div key={ex.id} className="flex gap-4 items-center bg-white/5 border border-white/10 rounded-3xl p-4 hover:bg-white/10 transition-colors cursor-pointer group">
                                            <div className={`w-16 h-16 rounded-2xl ${ex.bg} flex items-center justify-center shrink-0 border border-white/10 relative overflow-hidden`}>
                                                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                <Play size={20} className="text-gray-900 fill-gray-900" />
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">{ex.brand}</div>
                                                <div className="font-bold text-sm text-gray-200 group-hover:text-white transition-colors">{ex.hook}</div>
                                            </div>
                                            <div className="ml-auto text-right">
                                                <div className="text-xs font-black text-green-400">{ex.roi}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {role === 'writer' && (
                        <motion.div
                            initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                            className="hidden lg:flex flex-1 w-full bg-white rounded-[2.5rem] p-10 text-gray-900 flex-col justify-center border border-gray-200 shadow-xl relative overflow-hidden"
                        >
                            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#f15bb5]/10 blur-[100px] rounded-full" />
                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fce4f1]/50 border border-[#f4e2ed] text-[10px] font-bold uppercase tracking-widest text-[#c87aa9] mb-8">
                                    <UserCircle size={12} fill="currentColor" /> ScriptFlow Top Earners
                                </div>
                                <h2 className="text-4xl font-black tracking-tight mb-4 leading-tight">Write scripts.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f15bb5] to-[#a855f7]">Set your price.</span></h2>
                                <p className="text-gray-500 font-medium text-sm mb-10 leading-relaxed max-w-sm">Join the top 1% of creators making a full-time living directly pitching their best concepts to global e-commerce brands.</p>

                                <div className="space-y-4">
                                    {topWriters.map((writer) => (
                                        <div key={writer.id} className="flex gap-4 items-center bg-gray-50 border border-gray-100 rounded-3xl p-4 hover:shadow-md transition-all cursor-pointer group">
                                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#e4e9ff] to-[#f4e2ed] flex items-center justify-center shrink-0 border border-gray-200 text-[#a855f7] font-black text-xl uppercase shadow-sm group-hover:scale-105 transition-transform">
                                                {writer.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2)}
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm text-gray-900 group-hover:text-[#f15bb5] transition-colors">{writer.name}</div>
                                                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">
                                                    {writer.rating.toFixed(1)} <Star size={10} fill="currentColor" className="text-yellow-400" /> • {writer.niche}
                                                </div>
                                            </div>
                                            <div className="ml-auto text-right">
                                                <div className="text-xs font-black text-[#a855f7]">{writer.earned}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className={`bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-2xl shadow-[#a855f7]/5 rounded-[2.5rem] relative p-8 md:p-12 transition-all duration-500 ${role ? 'w-full lg:w-[450px] shrink-0' : 'w-full'}`}>
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-bold tracking-tight mb-2 text-gray-900">
                            {isLogin ? 'Welcome Back' : 'Join ScriptFlow'}
                        </h1>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                            {isLogin ? 'Enter your credentials' : 'Create your account to start scaling'}
                        </p>
                    </div>

                    <AnimatePresence mode="wait">
                        {!isLogin && !role ? (
                            <motion.div
                                key="role-selection"
                                variants={slideVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="space-y-4"
                            >
                                <button
                                    onClick={() => setRole('brand')}
                                    className="w-full p-6 bg-white border border-gray-200 shadow-sm rounded-2xl flex items-center gap-6 group hover:border-[#a855f7] hover:shadow-md hover:-translate-y-1 transition-all text-left"
                                >
                                    <div className="w-12 h-12 bg-[#f4e2ed] text-[#c87aa9] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <ShoppingBag size={24} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg mb-1 tracking-tight text-gray-900">I am a Brand</div>
                                        <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">I want to hire scriptwriters</div>
                                    </div>
                                </button>

                                <button
                                    onClick={() => setRole('writer')}
                                    className="w-full p-6 bg-white border border-gray-200 shadow-sm rounded-2xl flex items-center gap-6 group hover:border-[#697ccc] hover:shadow-md hover:-translate-y-1 transition-all text-left"
                                >
                                    <div className="w-12 h-12 bg-[#e4e9ff] text-[#697ccc] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <PenTool size={24} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg mb-1 tracking-tight text-gray-900">I am a Writer</div>
                                        <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">I want to write high-converting ads</div>
                                    </div>
                                </button>
                            </motion.div>
                        ) : (
                            <motion.form
                                onSubmit={handleAuth}
                                key="email-password"
                                variants={slideVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="space-y-6"
                            >
                                {!isLogin && (
                                    <div className="flex items-center gap-2 mb-6">
                                        <button
                                            type="button"
                                            onClick={() => setRole(null)}
                                            className="text-[10px] font-bold uppercase text-gray-500 hover:text-black tracking-widest flex items-center gap-1"
                                        >
                                            <ArrowLeft size={12} /> Change Role
                                        </button>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600 px-2 py-0.5 border border-gray-200 bg-gray-50 rounded">
                                            Selected: {role}
                                        </span>
                                    </div>
                                )}

                                {!isLogin && (
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-2">Full Name</label>
                                        <input
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            required={!isLogin}
                                            placeholder="Lando Norris"
                                            className="w-full bg-gray-50/50 border border-gray-200 text-gray-900 rounded-xl px-4 py-4 focus:outline-none focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] transition-all text-sm font-semibold placeholder:text-gray-400"
                                        />
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-2">Email</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        placeholder="lando@mclaren.com"
                                        className="w-full bg-gray-50/50 border border-gray-200 text-gray-900 rounded-xl px-4 py-4 focus:outline-none focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] transition-all text-sm font-semibold placeholder:text-gray-400"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-2">Password</label>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        placeholder="••••••••"
                                        className="w-full bg-gray-50/50 border border-gray-200 text-gray-900 rounded-xl px-4 py-4 focus:outline-none focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] transition-all text-sm font-semibold placeholder:text-gray-400"
                                    />
                                </div>

                                {error && (
                                    <div className="text-red-600 text-xs font-bold bg-red-50 p-3 rounded-lg border border-red-100">
                                        {error}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-black text-white hover:bg-black/80 transition-all font-bold py-4 mt-8 rounded-xl flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                                >
                                    {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')} <ArrowUpRight size={16} />
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>

                    <div className="mt-8 text-center text-xs font-bold text-gray-500 flex flex-col gap-4">
                        <div>
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                            <button
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                }}
                                className="text-black hover:text-[#a855f7] transition-colors uppercase tracking-widest ml-1"
                            >
                                {isLogin ? 'Sign Up' : 'Log In'}
                            </button>
                        </div>
                        {role && (
                            <button
                                onClick={() => setRole(null)}
                                className="text-gray-400 hover:text-black transition-colors uppercase tracking-widest text-[9px]"
                            >
                                Switch Role
                            </button>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export default function AuthPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-[#f8f9fa] text-black flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-[#a855f7] border-t-transparent rounded-full animate-spin" />
            </div>
        }>
            <AuthForm />
        </Suspense>
    );
}
