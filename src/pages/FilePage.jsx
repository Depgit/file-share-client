import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AlertCircle, FileText, ArrowDownToLine, Zap } from 'lucide-react';

const API_BASE = 'http://localhost:8080/api';

export const FilePage = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {
        const checkFile = async () => {
            try {
                await axios.head(`${API_BASE}/files/${token}`);
            } catch (err) {
                if (err.response?.status === 404) setError('File not found.');
                else if (err.response?.status === 410) setError('This file has expired and been deleted.');
                else setError('Failed to retrieve file.');
            } finally {
                setLoading(false);
            }
        };
        checkFile();
    }, [token]);

    const handleDownload = () => {
        setDownloading(true);
        window.location.href = `${API_BASE}/files/${token}`;
        setTimeout(() => setDownloading(false), 2000);
    };

    if (loading) {
        return (
            <div className="w-full max-w-md mx-auto flex flex-col items-center justify-center gap-6" style={{ height: '16rem' }}>
                <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full" style={{ border: '3px solid rgba(255,255,255,0.08)' }} />
                    <div className="absolute inset-0 rounded-full" style={{ border: '3px solid #6366f1', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
                </div>
                <div className="text-zinc-400 font-medium tracking-wide" style={{ animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }}>
                    Decrypting secure channel...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ animation: 'pageIn 0.6s cubic-bezier(0.16,1,0.3,1) both' }} className="w-full max-w-md mx-auto">
                <div className="relative rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(239,68,68,0.2) 0%, rgba(185,28,28,0.1) 100%)', padding: '1px' }}>
                    <div className="relative rounded-3xl p-10 flex flex-col items-center text-center gap-6" style={{ background: '#0a0a0a', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.04)' }}>

                        <div className="relative">
                            <div className="absolute inset-0 rounded-full blur-2xl" style={{ background: 'rgba(239,68,68,0.25)', animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
                            <div className="relative w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(239,68,68,0.2), rgba(185,28,28,0.15))', border: '1px solid rgba(239,68,68,0.3)' }}>
                                <AlertCircle className="w-10 h-10 text-red-500" style={{ filter: 'drop-shadow(0 0 10px rgba(239,68,68,0.5))' }} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold tracking-tight text-white">Link Expired</h2>
                            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mx-auto">{error}</p>
                        </div>

                        <button
                            onClick={() => navigate('/')}
                            className="w-full mt-2 px-6 py-3.5 font-semibold text-white rounded-xl transition-all duration-200"
                            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                        >
                            Upload a new file
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ animation: 'pageIn 0.6s cubic-bezier(0.16,1,0.3,1) both' }} className="w-full max-w-md mx-auto">
            <div className="relative rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.3) 0%, rgba(139,92,246,0.15) 100%)', padding: '1px', boxShadow: '0 0 60px rgba(99,102,241,0.12)' }}>
                <div className="relative rounded-3xl p-8 sm:p-10 flex flex-col items-center text-center gap-8" style={{ background: 'rgba(8,8,8,0.92)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.04)' }}>

                    {/* File icon */}
                    <div className="relative w-24 h-24 transition-transform duration-500 hover:-translate-y-1">
                        <div className="absolute inset-0 rounded-3xl blur-2xl" style={{ background: 'rgba(99,102,241,0.35)' }} />
                        <div className="relative w-full h-full rounded-[1.5rem] flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', border: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 20px 60px rgba(99,102,241,0.3)' }}>
                            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.2), transparent)' }} />
                            <div className="absolute top-0 right-0 w-12 h-12 rounded-full blur-xl" style={{ background: 'rgba(255,255,255,0.2)' }} />
                            <FileText className="w-10 h-10 text-white relative drop-shadow-md" style={{ zIndex: 1 }} strokeWidth={1.5} />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <h2 className="text-3xl font-bold tracking-tight text-white">File Ready</h2>
                        <p className="text-sm font-medium text-zinc-400">
                            Shared securely via <span className="text-indigo-400">VanishDrop</span>
                        </p>
                    </div>

                    <button
                        onClick={handleDownload}
                        disabled={downloading}
                        className="w-full relative overflow-hidden rounded-2xl font-bold tracking-wide flex items-center justify-center gap-3 py-4 px-6 transition-all duration-300 active:scale-[0.98]"
                        style={downloading
                            ? { background: 'rgba(79,70,229,0.4)', border: '1px solid rgba(99,102,241,0.4)', color: 'rgba(255,255,255,0.6)', cursor: 'not-allowed' }
                            : { background: '#4f46e5', border: '1px solid rgba(99,102,241,0.6)', color: 'white', boxShadow: '0 0 30px rgba(79,70,229,0.35)', cursor: 'pointer' }
                        }
                        onMouseEnter={e => { if (!downloading) e.currentTarget.style.boxShadow = '0 0 50px rgba(79,70,229,0.6)'; }}
                        onMouseLeave={e => { if (!downloading) e.currentTarget.style.boxShadow = '0 0 30px rgba(79,70,229,0.35)'; }}
                    >
                        {downloading ? (
                            <div className="w-5 h-5 rounded-full" style={{ border: '2px solid rgba(255,255,255,0.25)', borderTopColor: 'white', animation: 'spin 0.8s linear infinite' }} />
                        ) : (
                            <ArrowDownToLine className="w-5 h-5 relative" style={{ zIndex: 1 }} />
                        )}
                        <span style={{ zIndex: 1 }}>
                            {downloading ? 'Downloading...' : 'Download Securely'}
                        </span>
                    </button>

                    <div className="pt-2 w-full flex items-center justify-center gap-2 text-xs font-semibold text-zinc-500" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                        <Zap className="w-3.5 h-3.5 text-amber-500" />
                        File self-destructs 5 mins after generation
                    </div>
                </div>
            </div>
        </div>
    );
};
