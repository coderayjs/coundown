'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import LeaderboardTable from '../components/LeaderboardTable';
import LeaderboardSkeleton from '../components/LeaderboardSkeleton';
import GradientButton from '../components/GradientButton';

interface LeaderboardEntry {
  rank: number;
  address: string;
  score: number;
  totalTransactions: number;
  profitLoss: string;
  balance?: string;
}

export default function LeaderboardPage() {
  const router = useRouter();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [tokenInfo, setTokenInfo] = useState<{ symbol: string; name: string; address: string } | null>(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/leaderboard');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        console.log('Leaderboard API response:', data);
        
        if (data.error) {
          console.error('API returned error:', data.error);
          setLeaderboard([]);
        } else {
          if (data.leaderboard && Array.isArray(data.leaderboard)) {
            console.log('Setting leaderboard data:', data.leaderboard.length, 'entries');
            setLeaderboard(data.leaderboard);
          } else {
            console.warn('Unexpected data format:', data);
            setLeaderboard([]);
          }
          
          if (data.tokenInfo) {
            setTokenInfo(data.tokenInfo);
          }
        }
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
        setLeaderboard([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);


  return (
    <div className="min-h-screen text-white relative overflow-hidden" style={{ backgroundColor: '#065f46' }}>
      {/* Background Image */}
      <div 
        className="absolute bottom-0 left-0 overflow-hidden pointer-events-none bg-no-repeat opacity-30"
        style={{
          backgroundImage: 'url(/happy/nn.png)',
          backgroundPosition: 'bottom left',
          backgroundSize: 'contain',
          width: '300px',
          height: '300px',
        }}
      ></div>
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="stars"></div>
      </div>

      {/* Header */}
      <Header showBackButton={true} />

      <div className="relative z-10 container mx-auto px-4 pt-28 md:pt-32 pb-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 
            className="text-2xl md:text-3xl font-bold font-mono mb-2"
            style={{
              background: 'linear-gradient(180deg, #ffffff 0%, #f8f8f8 50%, #f0f0f0 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            pumpcountdown.fun Leaderboard
          </h1>
          <p className="text-zinc-400 text-sm font-mono mb-3">
            Top traders
          </p>
          
          {/* Token Info */}
          {tokenInfo && (
            <div className="flex flex-col items-center gap-2 mt-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-700/30 bg-zinc-900/20 backdrop-blur-sm">
                <span className="text-white font-bold font-mono text-sm md:text-base">
                  {tokenInfo.symbol}
                </span>
                <span className="text-zinc-400 font-mono text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(16, 0, 55, 0.5)' }}>
                  {tokenInfo.name}
                </span>
              </div>
              <a
                href={`https://bscscan.com/address/${tokenInfo.address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white font-mono text-xs transition-colors flex items-center gap-1"
              >
                <span className="truncate max-w-[200px] md:max-w-none">
                  {tokenInfo.address.slice(0, 6)}...{tokenInfo.address.slice(-4)}
                </span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          )}
        </div>

        {loading ? (
          <LeaderboardSkeleton />
        ) : leaderboard.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-zinc-400 font-mono text-sm">No leaderboard data available</p>
          </div>
        ) : (
          <>
            <LeaderboardTable 
              leaderboard={leaderboard.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)} 
            />
            {leaderboard.length > itemsPerPage && (
              <div className="flex items-center justify-center gap-2 mt-6">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-md font-mono text-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-white"
                  style={{
                    background: currentPage === 1 
                      ? 'rgba(16, 0, 55, 0.5)' 
                      : 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                    boxShadow: currentPage === 1 
                      ? 'none' 
                      : '0 4px 15px rgba(34, 197, 94, 0.3), 0 2px 5px rgba(0, 0, 0, 0.2)',
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== 1) {
                      const target = e.currentTarget as HTMLElement;
                      target.style.boxShadow = '0 8px 30px rgba(34, 197, 94, 0.5), 0 4px 15px rgba(74, 222, 128, 0.4), 0 0 60px rgba(34, 197, 94, 0.3)';
                      target.style.filter = 'brightness(1.15)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== 1) {
                      const target = e.currentTarget as HTMLElement;
                      target.style.boxShadow = '0 4px 15px rgba(34, 197, 94, 0.3), 0 2px 5px rgba(0, 0, 0, 0.2)';
                      target.style.filter = 'brightness(1)';
                    }
                  }}
                >
                  Previous
                </button>
                <span className="text-white font-mono text-sm px-4">
                  Page {currentPage} of {Math.ceil(leaderboard.length / itemsPerPage)}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(Math.ceil(leaderboard.length / itemsPerPage), prev + 1))}
                  disabled={currentPage >= Math.ceil(leaderboard.length / itemsPerPage)}
                  className="px-4 py-2 rounded-md font-mono text-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-white"
                  style={{
                    background: currentPage >= Math.ceil(leaderboard.length / itemsPerPage)
                      ? 'rgba(16, 0, 55, 0.5)' 
                      : 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                    boxShadow: currentPage >= Math.ceil(leaderboard.length / itemsPerPage)
                      ? 'none' 
                      : '0 4px 15px rgba(34, 197, 94, 0.3), 0 2px 5px rgba(0, 0, 0, 0.2)',
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage < Math.ceil(leaderboard.length / itemsPerPage)) {
                      const target = e.currentTarget as HTMLElement;
                      target.style.boxShadow = '0 8px 30px rgba(34, 197, 94, 0.5), 0 4px 15px rgba(74, 222, 128, 0.4), 0 0 60px rgba(34, 197, 94, 0.3)';
                      target.style.filter = 'brightness(1.15)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage < Math.ceil(leaderboard.length / itemsPerPage)) {
                      const target = e.currentTarget as HTMLElement;
                      target.style.boxShadow = '0 4px 15px rgba(34, 197, 94, 0.3), 0 2px 5px rgba(0, 0, 0, 0.2)';
                      target.style.filter = 'brightness(1)';
                    }
                  }}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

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
      `}</style>

    </div>
  );
}

