'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from './components/Header';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [showMetrics, setShowMetrics] = useState(false);
  const [showMemorial, setShowMemorial] = useState(false);
  const [solPrice, setSolPrice] = useState<number | null>(null);
  const [solPriceChange, setSolPriceChange] = useState<number | null>(null);
  const [positiveMessage, setPositiveMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const positiveMessages = [
    '✨ 2026 is your year to shine! ✨',
    '🚀 Great things are coming your way!',
    '💚 You are capable of amazing things!',
    '🌟 Your future is bright and full of possibilities!',
    '🎯 Success is just around the corner!',
    '🌈 Every day is a new opportunity!',
    '🔥 You have the power to achieve anything!',
    '⭐ Believe in yourself and amazing things will happen!',
    '💪 You are stronger than you think!',
    '🎉 2026 will be your breakthrough year!',
    '🌺 Your dreams are within reach!',
    '⚡ You are unstoppable!',
    '🎊 The best is yet to come!',
    '🌱 Growth and success await you!',
    '💎 You are a diamond in the making!',
    '🏆 Victory is yours for the taking!',
    '🌅 New beginnings start now!',
    '🎁 2026 has amazing gifts in store for you!',
    '🦋 Transformation and growth await!',
    '🌙 Your time to shine is now!',
  ];

  const generatePositiveMessage = () => {
    const randomIndex = Math.floor(Math.random() * positiveMessages.length);
    setPositiveMessage(positiveMessages[randomIndex]);
  };

  const handleShare = async () => {
    if (!positiveMessage) return;

    const shareText = `${positiveMessage}\n\nExplore 2026 at pumpcountdown.fun`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Explore 2026 - Positive Message',
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        // User cancelled or error occurred
        console.log('Share cancelled or failed');
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
        alert('Message copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy:', err);
        alert('Failed to share. Please copy manually.');
      }
    }
  };

  // Set target date to January 1, 2026 at midnight New York time (EST/EDT)
  useEffect(() => {
    // Target: Jan 1, 2026 00:00:00 in America/New_York timezone
    // January 1st is EST (UTC-5), so midnight EST = 5 AM UTC
    const targetDate = new Date('2026-01-01T05:00:00Z').getTime();
    
    const timer = setInterval(() => {
      // Get current UTC time (targetDate is already in UTC representing NY midnight)
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Fetch Solana price
  useEffect(() => {
    const fetchSolPrice = async () => {
      try {
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd&include_24hr_change=true');
        const data = await response.json();
        if (data.solana) {
          setSolPrice(data.solana.usd);
          setSolPriceChange(data.solana.usd_24h_change);
        }
      } catch (error) {
        console.error('Error fetching Solana price:', error);
      }
    };

    fetchSolPrice();
    const interval = setInterval(fetchSolPrice, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen text-white relative overflow-hidden" style={{ backgroundColor: '#000000' }}>
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="stars"></div>
      </div>

      {/* Main Content - Centered Space Theme */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Top Left Branding */}
        <div className="absolute top-8 left-8 z-20">
          <h1 className="text-sm md:text-base font-bold font-mono" style={{ letterSpacing: '0.1em', display: 'flex', alignItems: 'center' }}>
            <span className="px-2 py-1 text-white" style={{ backgroundColor: '#22c55e' }}>
              PUMPCOUNTDOWN
            </span>
            <span className="px-2 py-1" style={{ backgroundColor: '#ffffff', color: '#000000' }}>
              .FUN
            </span>
          </h1>
        </div>

        {/* Top Right - Solana Price */}
        <div className="absolute top-4 right-4 md:top-8 md:right-8 z-20">
          <div className="bg-black/40 backdrop-blur-sm border border-green-500/30 px-2 py-1.5 md:px-3 md:py-2 rounded">
            <div className="flex items-center gap-1.5 md:gap-2">
              <span className="text-[10px] md:text-xs font-mono text-green-400 font-bold">SOL</span>
              {solPrice !== null ? (
                <div className="flex items-center gap-1.5 md:gap-2 flex-wrap">
                  <span className="text-xs md:text-sm lg:text-base font-mono text-white font-bold">
                    ${solPrice.toFixed(2)}
                  </span>
                  {solPriceChange !== null && (
                    <span 
                      className={`text-[10px] md:text-xs font-mono font-bold ${
                        solPriceChange >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {solPriceChange >= 0 ? '+' : ''}{solPriceChange.toFixed(2)}%
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-[10px] md:text-xs font-mono text-white/50">Loading...</span>
              )}
            </div>
          </div>
        </div>

        {/* Central Content */}
        <div className="flex flex-col items-center justify-center text-center relative z-10">
          {/* Green Globe GIF */}
          <div className="relative mb-6">
            <div className="w-32 h-32 md:w-40 md:h-40 relative">
              <img 
                src="/green globe.gif"
                alt="Green Globe"
                className="w-full h-full object-contain"
                style={{
                  filter: 'drop-shadow(0 0 60px rgba(34, 197, 94, 0.4))',
                }}
              />
            </div>
          </div>

          {/* 2026 Countdown Text */}
          <div className="mb-4 md:mb-8 text-center px-4">
            <h2 className="text-xl md:text-2xl lg:text-4xl font-bold font-mono text-white tracking-wider">
              2026 COUNTDOWN
            </h2>
            <div className="flex items-center justify-center gap-1.5 md:gap-2 mt-1.5 md:mt-2">
              <span className="text-xs md:text-sm lg:text-base font-mono text-white/60">ca:</span>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText('ca:');
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  } catch (err) {
                    console.error('Failed to copy:', err);
                  }
                }}
                className="text-white/60 hover:text-white transition-colors"
                title="Copy ca:"
              >
                <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {copied ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Countdown Timer Box */}
          <div className="mt-4 md:mt-8 px-4">
            <div 
              className="border px-4 py-4 md:px-10 md:py-8 lg:px-16 lg:py-12 bg-black/20 backdrop-blur-sm mx-auto"
              style={{
                minWidth: '280px',
                maxWidth: '100%',
                width: 'fit-content',
                borderColor: 'rgba(34, 197, 94, 0.4)',
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.2)',
              }}
            >
              <div className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl font-bold font-mono text-white tracking-wider">
                {String(Math.floor((timeLeft.days * 24) + timeLeft.hours)).padStart(2, '0')} : {String(timeLeft.minutes).padStart(2, '0')} : {String(timeLeft.seconds).padStart(2, '0')}
            </div>
          </div>
        </div>

          {/* Buttons */}
          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-4">
            {/* Memorial 2025 Button */}
            <button
              onClick={() => setShowMemorial(!showMemorial)}
              className="w-full sm:w-auto px-6 py-2.5 md:px-8 md:py-3 lg:px-12 lg:py-4 font-mono font-bold text-white text-xs md:text-sm lg:text-base tracking-wider uppercase border transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              style={{
                borderColor: 'rgba(34, 197, 94, 0.6)',
                background: 'rgba(34, 197, 94, 0.1)',
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(34, 197, 94, 0.2)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(34, 197, 94, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(34, 197, 94, 0.1)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(34, 197, 94, 0.3)';
              }}
            >
              <svg className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                <path d="M12 12l-2-2M12 12l2-2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
              Memorial 2025
            </button>

            {/* Explore 2026 Button */}
            <button
              onClick={() => {
                generatePositiveMessage();
                setShowMetrics(!showMetrics);
              }}
              className="w-full sm:w-auto px-6 py-2.5 md:px-8 md:py-3 lg:px-12 lg:py-4 font-mono font-bold text-white text-xs md:text-sm lg:text-base tracking-wider uppercase border transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
          style={{
                borderColor: 'rgba(34, 197, 94, 0.6)',
                background: 'rgba(34, 197, 94, 0.1)',
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(34, 197, 94, 0.2)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(34, 197, 94, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(34, 197, 94, 0.1)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(34, 197, 94, 0.3)';
              }}
            >
              <svg className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              Explore 2026
            </button>
          </div>

          {/* Animated Down Arrow */}
          <div className="mt-12 animate-bounce">
            <svg 
              className="w-6 h-6 md:w-8 md:h-8 text-white/60"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                d="M19 14l-7 7m0 0l-7-7m7 7V3" 
                />
              </svg>
          </div>
        </div>

        {/* Logo and About Section - Before Memorial */}
        {!showMemorial && (
          <div className="w-full max-w-6xl mx-auto px-4 py-12 mt-16 relative z-10">
            <div className="flex flex-col items-center mb-12">
              <img 
                src="/coundownlogo.jpg"
                alt="Countdown Logo"
                className="w-48 h-48 md:w-64 md:h-64 object-contain mb-6"
                style={{
                  filter: 'drop-shadow(0 0 30px rgba(34, 197, 94, 0.4))',
                }}
              />
              <div className="text-center text-white/80 font-mono text-sm md:text-base max-w-4xl space-y-4 px-4">
                <p>
                  As the clock strikes midnight on Dec 31, 2025, the world celebrates new beginnings, but in crypto, we're counting down to the BIGGEST PUMP of 2026! ⏰🔥 $PC is the official memecoin of those final seconds, capturing the hype, FOMO, and explosive balldrop energy.
                </p>
                <p>
                  Billions watching the countdown live, fireworks exploding, champagne popping, and YOUR bag pumping harder than ever! This ain't just a coin; it's the vibe of fresh starts, moonshots, and 100x gains blasting us into the new year stronger.
                </p>
                <p>
                  Don't miss the final countdown... This is YOUR ticket to starting 2026 as a crypto legend. Buy now, hold tight, watch the numbers climb! $PumpCountdown: Ticking down to 2026's meme apocalypse!
                </p>
                <p>
                  2025 was wild—Hawk Tuah, Labubu Dubai chocolate overload, 67 kid, Doakes staring, Italianrot brainrot, bloated JD Vance vibes, etc, and crypto bangers like $BEPE, $FARTCOIN, $MOG, $BONK. We're counting down live on pump.fun to the NEW ERA of gains & giggles! Pump before midnight hits zero—let's explode into 2026! Who's buying the dip? 🎉💥
                </p>
                <p className="text-green-400 font-bold text-base md:text-lg">
                  This is the memecoin of new beginnings and straight-up moonshots. Billions watching the countdown... but only degens like us get the real gains.
                </p>
                <p className="text-green-400 font-bold text-base md:text-lg">
                  Buy before zero hits. Hold for the explosion. Start 2026 as a legend.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Memorial Gallery - Visible on main page when modal is closed */}
        {!showMemorial && (
          <div className="w-full max-w-6xl mx-auto px-4 py-12 relative z-10">
            <h3 className="text-xl md:text-2xl font-bold font-mono text-white mb-6 text-center tracking-wider">
              MEMORIAL 2025
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                '/dead/image.png',
                '/dead/image copy.png',
                '/dead/image copy 2.png',
                '/dead/image copy 3.png',
                '/dead/image copy 4.png',
                '/dead/image copy 5.png',
                '/dead/image copy 6.png',
                '/dead/image copy 7.png',
                '/dead/image copy 8.png',
                '/dead/image copy 9.png',
                '/dead/IMG_3320.png',
                '/dead/IMG_3333.jpg',
              ].map((imagePath, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-lg overflow-hidden border border-green-500/30 group cursor-pointer"
                  style={{
                    boxShadow: '0 0 15px rgba(34, 197, 94, 0.2)',
                  }}
                >
                  <img
                    src={imagePath}
                    alt={`Memorial ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Memorial 2025 Screen */}
        {showMemorial && (
          <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 overflow-hidden">
            {/* Matrix Rain Effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 60 }).map((_, i) => {
                const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZ';
                const columnLength = 20 + Math.floor(Math.random() * 15);
                return (
                  <div
                    key={i}
                    className="absolute top-0 font-mono"
                    style={{
                      left: `${(i * 1.67) % 100}%`,
                      animation: `matrixRain ${2 + Math.random() * 3}s linear infinite`,
                      animationDelay: `${Math.random() * 3}s`,
                    }}
                  >
                    {Array.from({ length: columnLength }).map((_, j) => {
                      const char = chars[Math.floor(Math.random() * chars.length)];
                      const opacity = j === 0 ? 1 : Math.max(0.1, 1 - (j / columnLength));
                      return (
                        <div
                          key={j}
                          className="text-green-400"
                          style={{
                            fontSize: `${12 + Math.random() * 4}px`,
                            opacity: opacity,
                            textShadow: j === 0 ? '0 0 10px rgba(34, 197, 94, 1)' : '0 0 3px rgba(34, 197, 94, 0.5)',
                            color: j === 0 ? '#22c55e' : '#16a34a',
                          }}
                        >
                          {char}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            <div className="relative w-full max-w-4xl z-10">
              {/* Close Button */}
            <button
                onClick={() => setShowMemorial(false)}
                className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors z-10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
            </button>

              {/* Memorial Content */}
              <div className="bg-black/60 backdrop-blur-md border border-green-500/30 rounded-lg p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold font-mono text-white mb-6 text-center tracking-wider">
                  MEMORIAL 2025
                </h2>
                <div className="text-center text-white/80 font-mono text-sm md:text-base space-y-4">
                  <p className="mb-4">
                    In remembrance of those we lost in 2025.
                  </p>
                  <p className="text-green-400/80">
                    This space honors the memories of individuals who passed away during the year 2025.
                  </p>
                  <p className="text-white/60 text-xs md:text-sm mt-6">
                    May their memories be a blessing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Metrics Screen */}
        {showMetrics && (
          <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4 overflow-hidden">
            {/* Matrix Rain Effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 60 }).map((_, i) => {
                const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZ';
                const columnLength = 20 + Math.floor(Math.random() * 15);
                return (
                  <div
                    key={i}
                    className="absolute top-0 font-mono"
                    style={{
                      left: `${(i * 1.67) % 100}%`,
                      animation: `matrixRain ${2 + Math.random() * 3}s linear infinite`,
                      animationDelay: `${Math.random() * 3}s`,
                    }}
                  >
                    {Array.from({ length: columnLength }).map((_, j) => {
                      const char = chars[Math.floor(Math.random() * chars.length)];
                      const opacity = j === 0 ? 1 : Math.max(0.1, 1 - (j / columnLength));
                      return (
                        <div
                          key={j}
                          className="text-green-400"
                          style={{
                            fontSize: `${12 + Math.random() * 4}px`,
                            opacity: opacity,
                            textShadow: j === 0 ? '0 0 10px rgba(34, 197, 94, 1)' : '0 0 3px rgba(34, 197, 94, 0.5)',
                            color: j === 0 ? '#22c55e' : '#16a34a',
                          }}
                        >
                          {char}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
        </div>

            <div className="relative w-full max-w-4xl z-10">
              {/* Close Button */}
              <button
                onClick={() => setShowMetrics(false)}
                className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors z-10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
              </button>

              {/* Positive Message Display */}
              <div 
                className="relative overflow-hidden rounded-2xl border border-green-500/50 p-8 md:p-12 text-center cursor-pointer group"
                onClick={generatePositiveMessage}
                style={{
                  background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(34, 197, 94, 0.15) 100%)',
                  boxShadow: '0 0 40px rgba(34, 197, 94, 0.4), inset 0 0 30px rgba(34, 197, 94, 0.1)',
                  minHeight: '300px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 60px rgba(34, 197, 94, 0.6), inset 0 0 40px rgba(34, 197, 94, 0.2)';
                  e.currentTarget.style.transform = 'scale(1.02)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 40px rgba(34, 197, 94, 0.4), inset 0 0 30px rgba(34, 197, 94, 0.1)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                {/* Animated gradient background */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent, rgba(34, 197, 94, 0.4), transparent, rgba(34, 197, 94, 0.4), transparent)',
                    backgroundSize: '200% 200%',
                    animation: 'spin 8s linear infinite, gradientShift 6s ease infinite',
                  }}
                />
                
                {/* Corner glow effects */}
                <div className="absolute top-0 left-0 w-40 h-40 bg-green-500/30 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-green-500/30 rounded-full blur-3xl" />
                
                <div className="relative z-10 w-full">
                  {positiveMessage ? (
                    <>
                      <div 
                        className="text-3xl md:text-5xl lg:text-6xl font-bold font-mono text-green-400 mb-4"
                        style={{ 
                          textShadow: '0 0 30px rgba(34, 197, 94, 0.8), 0 0 60px rgba(34, 197, 94, 0.5)',
                          animation: 'pulse 3s ease-in-out infinite',
                          lineHeight: '1.2',
                        }}
                      >
                        {positiveMessage}
                      </div>
                      <p className="text-green-300/70 text-sm md:text-base font-mono mt-6 mb-4">
                        Click anywhere to get another message ✨
                      </p>
                      {/* Share Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShare();
                        }}
                        className="mt-4 px-6 py-3 bg-green-500/20 hover:bg-green-500/30 border border-green-500/50 rounded-lg font-mono text-sm md:text-base text-green-400 font-bold transition-all duration-300 flex items-center gap-2 mx-auto"
                        style={{
                          boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = '0 0 30px rgba(34, 197, 94, 0.5)';
                          e.currentTarget.style.transform = 'scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = '0 0 20px rgba(34, 197, 94, 0.3)';
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                        Share
                      </button>
                    </>
                  ) : (
                    <div 
                      className="text-2xl md:text-4xl font-bold font-mono text-green-400/80"
                      style={{ 
                        textShadow: '0 0 20px rgba(34, 197, 94, 0.6)',
                      }}
                    >
                      Click to receive your positive message! ✨
                    </div>
                  )}
                </div>
      </div>

              {/* Additional spinning elements */}
              <div className="mt-8 flex justify-center gap-8">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-16 h-16 md:w-20 md:h-20 border-2 border-green-500/40 rounded-full flex items-center justify-center"
                    style={{
                      animation: `spin ${2 + i}s linear infinite`,
                      boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)',
                    }}
                  >
                    <div className="w-8 h-8 md:w-12 md:h-12 border border-green-500/60 rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom Links - Twitter & DexScreener */}
        <div className="w-full flex justify-center items-center gap-6 py-8 relative z-20">
          <a
            href="https://x.com/pumpcountdownpc/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-colors"
            aria-label="Twitter"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          <a
            href="https://dexscreener.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-colors flex items-center gap-1.5"
            aria-label="DexScreener"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            <span className="text-xs font-mono">DexScreener</span>
              </a>
            </div>
          </div>



      <style jsx>{`
        .stars {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 60px 70px, #fff, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 50px 50px, #fff, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 130px 80px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 90px 10px, #fff, rgba(0,0,0,0));
          background-repeat: repeat;
          background-size: 200px 200px;
          animation: twinkle 5s ease-in-out infinite;
          opacity: 0.5;
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }

        @keyframes matrixRain {
          0% {
            transform: translateY(-100vh);
            opacity: 0;
          }
          10% {
            opacity: 0.7;
          }
          90% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(100vh);
            opacity: 0;
          }
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes pumpPulse {
          0%, 100% {
            transform: scale(1);
            filter: brightness(1);
          }
          50% {
            transform: scale(1.02);
            filter: brightness(1.2);
          }
        }

        @keyframes letterBounce {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-5px) scale(1.1);
          }
        }

        .pump-letter {
          display: inline-block;
          animation: letterBounce 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
