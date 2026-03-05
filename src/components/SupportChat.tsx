'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Loader2, Bot, User, ChevronDown } from 'lucide-react';

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

const SUGGESTED_QUESTIONS = [
    "How do I hire a writer?",
    "How does escrow work?",
    "What's the pricing?",
    "How do I get my first brief?",
];

export default function SupportChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: "Hey! 👋 I'm the ScriptFlow AI support assistant. Ask me anything about the platform — hiring writers, submitting scripts, payments, or anything else!",
        },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [hasUnread, setHasUnread] = useState(true);
    const bottomRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (isOpen) {
            bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen]);

    // Focus input when chat opens
    useEffect(() => {
        if (isOpen) {
            setHasUnread(false);
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    const sendMessage = async (text?: string) => {
        const messageText = text || input.trim();
        if (!messageText || isLoading) return;

        setInput('');
        const newMessages: Message[] = [
            ...messages,
            { role: 'user', content: messageText },
        ];
        setMessages(newMessages);
        setIsLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: newMessages }),
            });

            const data = await res.json();

            if (data.error) {
                setMessages(prev => [
                    ...prev,
                    { role: 'assistant', content: `⚠️ ${data.error}` },
                ]);
            } else {
                setMessages(prev => [
                    ...prev,
                    { role: 'assistant', content: data.reply },
                ]);
            }
        } catch {
            setMessages(prev => [
                ...prev,
                { role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Please try again or email us at hi@scriptflow.com." },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <div className="fixed bottom-6 right-6 z-[9990] flex flex-col items-end gap-3">
                <AnimatePresence>
                    {!isOpen && hasUnread && (
                        <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.9 }}
                            className="bg-white text-gray-900 text-xs font-bold px-4 py-2.5 rounded-2xl shadow-xl border border-gray-100 max-w-[200px] text-center leading-snug"
                        >
                            Need help? Ask ScriptFlow AI ✦
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    onClick={() => setIsOpen(prev => !prev)}
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-[#a855f7] to-[#f15bb5] flex items-center justify-center shadow-2xl shadow-[#a855f7]/40 hover:scale-105 transition-transform relative"
                    whileTap={{ scale: 0.95 }}
                >
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                                <ChevronDown size={24} className="text-white" />
                            </motion.div>
                        ) : (
                            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                                <MessageSquare size={22} className="text-white" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                    {/* Unread dot */}
                    {hasUnread && !isOpen && (
                        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white animate-pulse" />
                    )}
                </motion.button>
            </div>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                        className="fixed bottom-24 right-6 z-[9989] w-[380px] max-w-[calc(100vw-2rem)] bg-white rounded-[1.75rem] shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
                        style={{ height: '520px' }}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-[#a855f7] to-[#f15bb5] p-5 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                                    <Bot size={18} className="text-white" />
                                </div>
                                <div>
                                    <div className="text-white font-black text-sm tracking-tight">ScriptFlow Support</div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse" />
                                        <span className="text-white/70 text-[10px] font-bold uppercase tracking-widest">AI Online</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                            >
                                <X size={16} className="text-white" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                    {/* Avatar */}
                                    <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-white ${msg.role === 'user'
                                            ? 'bg-gray-900'
                                            : 'bg-gradient-to-br from-[#a855f7] to-[#f15bb5]'
                                        }`}>
                                        {msg.role === 'user'
                                            ? <User size={14} />
                                            : <Bot size={14} />
                                        }
                                    </div>

                                    {/* Bubble */}
                                    <div
                                        className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed font-medium ${msg.role === 'user'
                                                ? 'bg-gray-900 text-white rounded-tr-sm'
                                                : 'bg-white text-gray-900 border border-gray-100 shadow-sm rounded-tl-sm'
                                            }`}
                                    >
                                        {msg.content}
                                    </div>
                                </div>
                            ))}

                            {/* Typing Indicator */}
                            {isLoading && (
                                <div className="flex gap-2.5">
                                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#a855f7] to-[#f15bb5] flex items-center justify-center">
                                        <Bot size={14} className="text-white" />
                                    </div>
                                    <div className="bg-white border border-gray-100 shadow-sm px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            )}
                            <div ref={bottomRef} />
                        </div>

                        {/* Suggested questions — only show at start */}
                        {messages.length === 1 && (
                            <div className="px-4 pb-2 flex flex-wrap gap-2 bg-gray-50 shrink-0">
                                {SUGGESTED_QUESTIONS.map((q) => (
                                    <button
                                        key={q}
                                        onClick={() => sendMessage(q)}
                                        className="text-[10px] font-bold uppercase tracking-widest bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full hover:border-[#a855f7] hover:text-[#a855f7] transition-colors shadow-sm"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Input Bar */}
                        <div className="p-3 bg-white border-t border-gray-100 shrink-0 flex items-center gap-2">
                            <input
                                ref={inputRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask anything about ScriptFlow..."
                                disabled={isLoading}
                                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-900 outline-none focus:border-[#a855f7] transition-colors placeholder:text-gray-400 disabled:opacity-60"
                            />
                            <button
                                onClick={() => sendMessage()}
                                disabled={!input.trim() || isLoading}
                                className="w-10 h-10 bg-gradient-to-br from-[#a855f7] to-[#f15bb5] rounded-xl flex items-center justify-center text-white hover:opacity-90 transition-opacity disabled:opacity-40 shrink-0"
                            >
                                {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
