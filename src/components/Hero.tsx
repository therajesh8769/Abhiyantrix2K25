"use client"

export function Hero() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Layered background effects */}
      <div className="absolute inset-0 bg-[url('/stars.png')] opacity-50 animate-twinkle"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.06)_0%,transparent_50%)]" />

      {/* Orbital ring decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full border border-blue-500/[0.07] hero-orbit" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[550px] md:h-[550px] rounded-full border border-cyan-400/[0.05] hero-orbit-reverse" />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <div className="relative text-center space-y-6">

          {/* Abhiyantrix 2027 Logo */}
          <div className="relative inline-block my-2">
            <img
              src="/images/abhiyantrix2027.png"
              alt="Abhiyantrix 2027"
              className="w-auto h-32 sm:h-40 md:h-52 lg:h-60 mx-auto"
              style={{
                filter: "drop-shadow(0 0 30px rgba(96, 165, 250, 0.3))",
              }}
            />
          </div>

          {/* Edition badge */}
          <div>
            <span className="inline-block px-5 py-1.5 border border-cyan-400/30 rounded-full text-xs md:text-sm tracking-[0.3em] uppercase text-cyan-300/80 font-light" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              5th Edition
            </span>
          </div>

          {/* Tagline */}
          <div className="space-y-3 pt-2">
            <p className="text-lg md:text-xl lg:text-2xl text-blue-200/90 font-light italic">
              Kolkata's Largest Space Technology Fest
            </p>
            <p className="text-xs md:text-sm text-gray-400/80 tracking-[0.4em] uppercase font-light">
              Aerospace • Aircraft • Space
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <span
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-sm tracking-widest uppercase border border-gray-600/40 text-gray-500 cursor-not-allowed"
              style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.75rem' }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 18h16" />
              </svg>
              Brochure Coming Soon
            </span>
          </div>

          {/* Scroll indicator */}
          <div className="relative pt-16 pb-4">
            <p className="text-xs text-gray-500 tracking-[0.3em] uppercase mb-4">Explore</p>
            <div className="flex justify-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 bg-blue-400/60 rounded-full"
                  style={{
                    animation: `heroPulse 1.5s ease-in-out ${i * 0.2}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-title-gradient {
          background: linear-gradient(
            135deg,
            #e0f2fe 0%,
            #7dd3fc 25%,
            #38bdf8 50%,
            #818cf8 75%,
            #c084fc 100%
          );
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 40px rgba(56, 189, 248, 0.3));
        }
        .hero-year-gradient {
          background: linear-gradient(135deg, #94a3b8 0%, #e2e8f0 50%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-orbit {
          animation: heroOrbit 30s linear infinite;
        }
        .hero-orbit-reverse {
          animation: heroOrbit 25s linear infinite reverse;
        }
        @keyframes heroOrbit {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes heroPulse {
          0%, 100% { transform: scale(0.5); opacity: 0.4; }
          50% { transform: scale(1.2); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
