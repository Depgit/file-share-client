import React from 'react'
import { CloudRain } from 'lucide-react'

export const Layout = ({ children }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', color: '#f4f4f5', background: '#060606', overflow: 'hidden', fontFamily: "'Inter', sans-serif" }}>

            {/* Ambient background glows */}
            <div style={{
                position: 'fixed', top: '-20%', left: '-10%', width: '50vw', height: '50vw',
                borderRadius: '50%', background: 'rgba(55,48,163,0.12)', filter: 'blur(150px)',
                pointerEvents: 'none', mixBlendMode: 'screen',
                animation: 'pulse 6s cubic-bezier(0.4,0,0.6,1) infinite'
            }} />
            <div style={{
                position: 'fixed', bottom: '-20%', right: '-10%', width: '40vw', height: '40vw',
                borderRadius: '50%', background: 'rgba(76,29,149,0.12)', filter: 'blur(150px)',
                pointerEvents: 'none', mixBlendMode: 'screen',
                animation: 'pulse 6s 1.5s cubic-bezier(0.4,0,0.6,1) infinite'
            }} />

            {/* Noise overlay */}
            <div style={{
                position: 'fixed', inset: 0,
                backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')",
                opacity: 0.12, mixBlendMode: 'overlay', pointerEvents: 'none'
            }} />

            {/* Header */}
            <header style={{
                width: '100%', position: 'relative', zIndex: 10,
                padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(20px)'
            }}>
                <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}
                    className="group">
                    <div style={{
                        width: '2.5rem', height: '2.5rem', borderRadius: '0.875rem',
                        background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)',
                        padding: '1px', boxShadow: '0 4px 20px rgba(99,102,241,0.25)',
                        transition: 'box-shadow 0.4s, transform 0.4s',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 30px rgba(99,102,241,0.5)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
                        onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(99,102,241,0.25)'; e.currentTarget.style.transform = 'scale(1)'; }}
                    >
                        <div style={{ width: '100%', height: '100%', borderRadius: '0.8rem', background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
                            <CloudRain style={{ width: '1.25rem', height: '1.25rem', color: '#818cf8' }} />
                        </div>
                    </div>
                    <span style={{
                        fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.05em',
                        background: 'linear-gradient(135deg, #fff, #c7d2fe, #9ca3af)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
                    }}>
                        Vanish<span style={{ color: '#6366f1', WebkitTextFillColor: '#6366f1' }}>Drop</span>
                    </span>
                </a>
            </header>

            {/* Main */}
            <main style={{ flex: 1, position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', width: '100%', maxWidth: '64rem', margin: '0 auto' }}>
                {children}
            </main>

            {/* Footer */}
            <footer style={{ position: 'relative', zIndex: 10, padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <p style={{ color: '#71717a', fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.05em' }}>
                    Encrypted · Temporary · Fast
                </p>
                <p style={{ color: '#52525b', fontSize: '0.75rem' }}>
                    Files self-destruct into the void after 5 minutes.
                </p>
            </footer>
        </div>
    )
}

