import React, { useEffect, useState, useRef } from 'react';
import { useRounds } from './useRounds';
import { startSession, endSession } from '../../utils/progressTracker';

const differences = [
  { id: 'a', cx: 100, cy: 60, r: 18 },
  { id: 'b', cx: 220, cy: 110, r: 18 },
  { id: 'c', cx: 320, cy: 70, r: 16 },
  { id: 'd', cx: 260, cy: 40, r: 12 },
];

export const SpotDifference: React.FC = () => {
  const rounds = useRounds(4);
  useEffect(() => { startSession('SpotDifference'); return () => { try { endSession('SpotDifference'); } catch {} }; }, []);
  const [found, setFound] = useState<string[]>([]);
  const [hintAvailableAt, setHintAvailableAt] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(90);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    timerRef.current = window.setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  }, []);

  useEffect(() => {
    if (found.length === differences.length) {
      try { endSession('SpotDifference'); } catch {}
      const res = rounds.advance();
      if (!res.done) {
        setTimeout(() => {
          setFound([]);
          setTimeLeft(90);
          try { startSession('SpotDifference'); } catch {}
        }, 900);
      }
    }
  }, [found.length]);

  const handleClickOnSecond = (e: React.MouseEvent) => {
    if (timeLeft === 0) return;
    const rect = (e.target as Element).getBoundingClientRect();
    const x = (e as any).clientX - rect.left;
    const y = (e as any).clientY - rect.top;
    for (const d of differences) {
      const dx = x - d.cx;
      const dy = y - d.cy;
      if (dx * dx + dy * dy <= d.r * d.r) {
        if (!found.includes(d.id)) setFound((s) => [...s, d.id]);
        return;
      }
    }
  };

  const giveHint = () => {
    const now = Date.now();
    if (now < hintAvailableAt) return;
    const next = differences.find((d) => !found.includes(d.id));
    if (!next) return;
    setFound((s) => [...s, next.id]);
    setHintAvailableAt(now + 15000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Spot the Difference</h2>
        <div className="flex items-center gap-2">
          <span style={{ color: '#852E4E' }}>Found: {found.length}/{differences.length}</span>
          <span style={{ color: '#A33757' }}>Time: {timeLeft}s</span>
          <button onClick={giveHint} disabled={Date.now() < hintAvailableAt} className="px-3 py-1 text-white rounded-md" style={{ backgroundColor: '#852E4E' }}>Hint</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 items-start">
        {/* First image: base */}
        <div className="border rounded-md overflow-hidden">
          <svg viewBox="0 0 400 220" className="w-full h-auto" style={{ backgroundColor: '#FFB894' }}>
            <rect x={0} y={0} width={400} height={220} fill="#FFFFFF" />
            <g>
              <rect x={20} y={20} width={120} height={80} rx={8} fill="#FFB894" />
              <circle cx={100} cy={60} r={28} fill="#FB9590" />
              <rect x={200} y={30} width={160} height={120} rx={12} fill="#DC586D" />
              <text x={60} y={170} fontSize={18} fill="#4C1D3D">Scene A</text>
            </g>
          </svg>
        </div>

        {/* Second image: has extra chaotic elements to find */}
        <div className="border rounded-md overflow-hidden">
          <svg viewBox="0 0 400 220" className="w-full h-auto bg-purple-50" onClick={handleClickOnSecond}>
            <rect x={0} y={0} width={400} height={220} fill="#FFFFFF" />

            {/* base shapes */}
            <rect x={20} y={20} width={120} height={80} rx={8} fill="#FFB894" />
            <circle cx={100} cy={60} r={28} fill="#FB9590" />
            <rect x={200} y={30} width={160} height={120} rx={12} fill="#DC586D" />
            <text x={60} y={170} fontSize={18} fill="#4C1D3D">Scene B</text>

            {/* differences (only in B) */}
            <g>
              <circle cx={100} cy={60} r={20} fill="#A33757" />
              <rect x={200} y={30} width={120} height={120} rx={12} fill="#852E4E" />
              <circle cx={320} cy={70} r={10} fill="#FB9590" />
              <path d="M250 160 q20 -30 40 0" stroke="#DC586D" strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>

            {/* found overlays */}
            {found.map((id) => {
              const d = differences.find((dd) => dd.id === id)!;
              return <circle key={id} cx={d.cx} cy={d.cy} r={d.r + 6} fill="rgba(220, 88, 109, 0.18)" stroke="#852E4E" />;
            })}
          </svg>
        </div>
      </div>

      {found.length === differences.length && (
        <div className="mt-4 p-3 rounded-md" style={{ backgroundColor: '#FFB894', borderColor: '#DC586D', border: '1px solid #DC586D', color: '#4C1D3D' }}>All differences found — nice work 🎉</div>
      )}

      <div className="mt-3 text-gray-600 text-sm">Click the right image to mark items that are present there but not in the left image. Use hints if you get stuck.</div>
    </div>
  );
};
