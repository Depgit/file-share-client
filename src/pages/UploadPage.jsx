import React, { useState, useEffect } from 'react';
import { useUpload } from '../hooks/useUpload';
import { UploadCloud, CheckCircle2, Copy, ArrowRight, Zap, Shield } from 'lucide-react';

export const UploadPage = () => {
    const { uploadFile, isUploading, progress, result, reset } = useUpload();
    const [dragActive, setDragActive] = useState(false);
    const [copied, setCopied] = useState(false);
    const [timeLeft, setTimeLeft] = useState(300);

    useEffect(() => {
        if (!result) return;
        const expiry = new Date(result.expires_at).getTime();
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const diff = Math.max(0, Math.floor((expiry - now) / 1000));
            setTimeLeft(diff);
            if (diff === 0) clearInterval(interval);
        }, 1000);
        return () => clearInterval(interval);
    }, [result]);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
        else if (e.type === 'dragleave') setDragActive(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            uploadFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            uploadFile(e.target.files[0]);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(result.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    if (result) {
        return (
            <div style={{ animation: 'pageIn 0.6s cubic-bezier(0.16,1,0.3,1) both' }} className="w-full max-w-md mx-auto">
                <div className="relative rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 100%)', padding: '1px' }}>
                    <div className="relative rounded-3xl p-8 flex flex-col items-center text-center gap-8" style={{ background: '#0a0a0a', backdropFilter: 'blur(24px)' }}>

                        {/* Success icon */}
                        <div className="relative">
                            <div className="absolute inset-0 rounded-full blur-2xl" style={{ background: 'rgba(34,197,94,0.25)', animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
                            <div className="relative w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.2), rgba(21,128,61,0.15))', border: '1px solid rgba(34,197,94,0.3)', boxShadow: '0 0 40px rgba(34,197,94,0.2)' }}>
                                <CheckCircle2 className="w-10 h-10 text-green-400" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <h2 className="text-3xl font-bold tracking-tight text-white">Upload Complete</h2>
                            <p className="text-zinc-400 text-sm">Your secure link is ready to share.</p>
                        </div>

                        {/* URL box */}
                        <div className="w-full rounded-2xl p-[1px]" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.12),rgba(255,255,255,0.04))' }}>
                            <div className="w-full rounded-2xl p-4 flex flex-col gap-4" style={{ background: 'rgba(0,0,0,0.8)' }}>
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 rounded-xl px-3 py-3 overflow-hidden min-w-0" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                        <span className="block text-zinc-300 font-mono text-xs overflow-x-auto whitespace-nowrap scrollbar-hide select-all" style={{ userSelect: 'all' }}>{result.url}</span>
                                    </div>
                                    <button
                                        onClick={copyToClipboard}
                                        className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
                                        style={copied
                                            ? { background: 'rgba(34,197,94,0.2)', border: '1px solid rgba(34,197,94,0.35)', color: '#4ade80', boxShadow: '0 0 20px rgba(34,197,94,0.2)' }
                                            : { background: '#4f46e5', border: '1px solid rgba(99,102,241,0.5)', color: 'white', boxShadow: '0 0 20px rgba(79,70,229,0.35)' }
                                        }
                                    >
                                        {copied ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                    </button>
                                </div>

                                <div className="flex flex-col items-center gap-2">
                                    <div className="h-px w-full" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.1),transparent)' }} />
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <Zap className="w-4 h-4 text-amber-400" />
                                        <span className="text-zinc-300">Self-destructs in <span className="text-amber-400 font-mono tracking-wider">{formatTime(timeLeft)}</span></span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={reset}
                            className="flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white transition-all py-2 px-4 rounded-full"
                            style={{ transition: 'color 0.2s, background 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                        >
                            Upload another file
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ animation: 'pageIn 0.8s cubic-bezier(0.16,1,0.3,1) both' }} className="w-full max-w-2xl mx-auto flex flex-col gap-12 pt-8">

            {/* Hero copy */}
            <div className="text-center flex flex-col items-center gap-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium text-indigo-300"
                    style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)', animation: 'pageIn 0.7s 0.1s cubic-bezier(0.16,1,0.3,1) both' }}>
                    <Shield className="w-4 h-4" />
                    <span>End-to-End Encrypted Transfers</span>
                </div>

                <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight"
                    style={{ background: 'linear-gradient(135deg, #fff 0%, #c7d2fe 50%, #4338ca 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', animation: 'pageIn 0.7s 0.15s cubic-bezier(0.16,1,0.3,1) both' }}>
                    Share securely.<br />Without limits.
                </h1>

                <p className="text-lg text-zinc-400 max-w-lg leading-relaxed" style={{ animation: 'pageIn 0.7s 0.2s cubic-bezier(0.16,1,0.3,1) both' }}>
                    Drop a file, grab a link. It self-destructs from our servers in 5 minutes. No logs. No traces.
                </p>
            </div>

            {/* Drop zone */}
            <div
                className="relative rounded-[2.5rem] overflow-hidden transition-all duration-500"
                style={{
                    padding: '2px',
                    background: dragActive
                        ? 'linear-gradient(135deg, #818cf8, #c084fc, #f472b6)'
                        : 'linear-gradient(135deg, rgba(99,102,241,0.4), rgba(139,92,246,0.2), rgba(99,102,241,0.4))',
                    transform: dragActive ? 'scale(1.02)' : 'scale(1)',
                    boxShadow: dragActive
                        ? '0 0 60px rgba(99,102,241,0.4)'
                        : '0 0 0px rgba(99,102,241,0)',
                    animation: 'pageIn 0.7s 0.25s cubic-bezier(0.16,1,0.3,1) both',
                }}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <div className="relative rounded-[2.4rem] flex flex-col items-center justify-center" style={{ background: 'rgba(8,8,8,0.95)', backdropFilter: 'blur(24px)', height: '20rem' }}>

                    {/* Inner glow */}
                    <div className="absolute inset-0 rounded-[2.4rem]" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

                    {!isUploading ? (
                        <form className="relative w-full h-full flex flex-col items-center justify-center gap-6 cursor-pointer" onSubmit={e => e.preventDefault()}>
                            <input
                                type="file"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                style={{ zIndex: 20 }}
                                onChange={handleChange}
                            />

                            {/* Upload icon */}
                            <div className="relative pointer-events-none" style={{ transition: 'transform 0.4s', transform: dragActive ? 'translateY(-6px) scale(1.1)' : 'none' }}>
                                <div className="absolute inset-0 rounded-2xl blur-xl" style={{ background: 'rgba(99,102,241,0.4)', animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
                                <div className="w-20 h-20 rounded-2xl flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', border: '1px solid rgba(255,255,255,0.15)', boxShadow: '0 20px 60px rgba(99,102,241,0.35)' }}>
                                    <div className="absolute inset-1 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.4), transparent)' }} />
                                    <UploadCloud className="w-10 h-10 text-white relative drop-shadow-md" style={{ zIndex: 1 }} />
                                </div>
                            </div>

                            <div className="flex flex-col items-center gap-1 pointer-events-none" style={{ zIndex: 10 }}>
                                <p className="text-xl font-bold text-white tracking-tight">
                                    {dragActive ? 'Drop to upload' : 'Click or drag file here'}
                                </p>
                                <p className="text-sm font-medium text-zinc-500">Any file type up to 100MB</p>
                            </div>
                        </form>
                    ) : (
                        <div className="flex flex-col items-center gap-8 w-full" style={{ zIndex: 10 }}>
                            {/* Circular progress */}
                            <div className="relative flex items-center justify-center">
                                <div className="absolute inset-0 rounded-full blur-2xl" style={{ background: 'rgba(99,102,241,0.25)', animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
                                <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)', filter: 'drop-shadow(0 0 15px rgba(79,70,229,0.4))' }}>
                                    <circle cx="70" cy="70" r="60" fill="transparent" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                                    <circle
                                        cx="70" cy="70" r="60" fill="transparent"
                                        stroke="url(#uploadGradient)" strokeWidth="8" strokeLinecap="round"
                                        strokeDasharray="377" strokeDashoffset={377 - (progress / 100) * 377}
                                        style={{ transition: 'stroke-dashoffset 0.3s ease-out' }}
                                    />
                                    <defs>
                                        <linearGradient id="uploadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#818cf8" />
                                            <stop offset="100%" stopColor="#c084fc" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="font-bold text-3xl tracking-tighter text-white">{progress}%</span>
                                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Uploading</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-xs font-semibold px-2 w-full max-w-xs">
                                <span className="text-zinc-400" style={{ animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }}>Encrypting & Processing</span>
                                <span className="text-indigo-400">Fast Mode</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
