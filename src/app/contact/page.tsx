'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, ArrowLeft, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';

const REASON_CONFIG: Record<string, { label: string; placeholder: string; color: string }> = {
    enterprise: {
        label: '🏢 Enterprise Sales',
        placeholder: "We need 50+ scripts a month and would like to discuss a custom managed services plan...",
        color: '#f15bb5',
    },
    support: {
        label: '🤝 Creator Support',
        placeholder: "I have a question about my escrow payout / revision dispute / portfolio...",
        color: '#3b82f6',
    },
    media: {
        label: '🎙️ Media & Affiliates',
        placeholder: "I'd love to discuss a podcast interview / press kit / affiliate partnership...",
        color: '#a855f7',
    },
};

function ContactForm() {
    const searchParams = useSearchParams();
    const reason = searchParams.get('reason') || '';
    const reasonConfig = REASON_CONFIG[reason];

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSent(true);
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setSent(false), 3000);
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col items-center relative overflow-hidden selection:bg-[#a855f7] selection:text-white">

            {/* Background Effects matching Dashboard */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#a855f7]/20 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none" />

            {/* Header */}
            <div className="relative z-50 w-full p-6 flex justify-between items-center border-b border-white/10 bg-black/20 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <span className="text-xl font-bold tracking-tighter">ScriptFlow</span>
                </div>
                <Link href="/" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft size={14} /> Back to Hub
                </Link>
            </div>

            {/* Main Content wrapper */}
            <main className="flex-1 w-full max-w-5xl flex items-center justify-center p-6 relative z-10 my-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full bg-gray-900/60 backdrop-blur-xl border border-gray-800 rounded-[2.5rem] flex flex-col md:flex-row shadow-2xl overflow-hidden"
                >

                    {/* Left Side: Form */}
                    <div className="flex-1 p-12 lg:p-16 border-b md:border-b-0 md:border-r border-gray-800 relative group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#a855f7]/5 rounded-full blur-3xl group-hover:bg-[#a855f7]/10 transition-colors pointer-events-none" />

                        <form onSubmit={handleSubmit} className="space-y-10 relative z-10">

                            {reasonConfig && (
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-widest" style={{ borderColor: reasonConfig.color, color: reasonConfig.color, background: reasonConfig.color + '15' }}>
                                    {reasonConfig.label}
                                </div>
                            )}

                            {sent ? (
                                <div className="py-12 text-center">
                                    <div className="text-5xl mb-4">✅</div>
                                    <h3 className="text-2xl font-black text-white">Message Sent!</h3>
                                    <p className="text-gray-400 mt-2">We'll get back to you within 24 hours.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full bg-transparent border-0 border-b-2 border-gray-800 rounded-none px-0 py-2 focus:ring-0 focus:outline-none focus:border-[#a855f7] transition-colors text-lg text-white placeholder-gray-700"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">E-mail</label>
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full bg-transparent border-0 border-b-2 border-gray-800 rounded-none px-0 py-2 focus:ring-0 focus:outline-none focus:border-[#a855f7] transition-colors text-lg text-white placeholder-gray-700"
                                            placeholder="founder@brand.com"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Message</label>
                                        <textarea
                                            required
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            className="w-full bg-transparent border-0 border-b-2 border-gray-800 rounded-none px-0 py-2 focus:ring-0 focus:outline-none focus:border-[#a855f7] transition-colors text-lg resize-none text-white placeholder-gray-700"
                                            rows={3}
                                            placeholder={reasonConfig?.placeholder || 'How can we help?'}
                                        ></textarea>
                                    </div>

                                    <div className="pt-4">
                                        <button type="submit" className="bg-gradient-to-r from-[#a855f7] to-[#f15bb5] text-white px-10 py-4 rounded-xl text-sm font-bold shadow-lg shadow-[#a855f7]/20 hover:opacity-90 transition-opacity uppercase tracking-widest flex justify-center items-center w-full md:w-auto">
                                            Send Message
                                        </button>
                                    </div>
                                </>
                            )}
                        </form>
                    </div>

                    {/* Right Side: Info & Socials */}
                    <div className="w-full md:w-[350px] lg:w-[400px] p-12 lg:p-16 flex flex-col justify-between bg-black/40">
                        <div className="space-y-16">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-[#f15bb5]/10 text-[#f15bb5] rounded-xl flex items-center justify-center">
                                        <Mail size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold tracking-tight text-white">Contact</h3>
                                </div>
                                <p className="text-lg text-gray-400 font-medium">hi@scriptflow.com</p>
                            </div>

                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
                                        <MapPin size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold tracking-tight text-white">Based In</h3>
                                </div>
                                <p className="text-lg text-gray-400 font-medium leading-relaxed">
                                    San Francisco,<br />
                                    California
                                </p>
                            </div>
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-6 items-center mt-20">
                            <a href="#" className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#a855f7] hover:bg-[#a855f7]/10 transition-all">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#f15bb5] hover:bg-[#f15bb5]/10 transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 hover:bg-blue-500/10 transition-all">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                </motion.div>
            </main>
        </div>
    );
}

export default function ContactPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#050505]" />}>
            <ContactForm />
        </Suspense>
    );
}
