'use client';
import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { allUsers, leaderboardData } from '@/lib/mockData';

const C = { primary: '#1B4332', accent: '#AAFF00', bg: '#F8F5F0', card: '#fff', charcoal: '#1C1C1E', muted: '#6B7280' };
const CITIES = ['All Cities', 'Bristol', 'Manchester', 'London', 'Edinburgh', 'Leeds', 'Birmingham'];

type Period = 'This Week' | 'This Month' | 'All Time';
type Category = 'Distance 🏃' | 'Litter 🗑️' | 'Runs ✅' | 'Combo ⭐';

function Avatar({ name, color, size = 40 }: { name: string; color: string; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: size * 0.35 }}>
      {name.split(' ').map(n => n[0]).join('')}
    </div>
  );
}

const MEDAL = { 1: '🥇', 2: '🥈', 3: '🥉' } as Record<number, string>;
const MEDAL_BG = { 1: 'linear-gradient(135deg,#FFD700,#FFA500)', 2: 'linear-gradient(135deg,#C0C0C0,#A8A9AD)', 3: 'linear-gradient(135deg,#CD7F32,#B87333)' } as Record<number, string>;

export default function LeaderboardPage() {
  const { currentUser } = useApp();
  const [period, setPeriod] = useState<Period>('This Week');
  const [category, setCategory] = useState<Category>('Distance 🏃');
  const [city, setCity] = useState('All Cities');

  // Build ranked list from mock data
  function buildRanking() {
    const catKey = category.includes('Distance') ? 'distance' : category.includes('Litter') ? 'litter' : category.includes('Runs') ? 'runs' : 'combo';
    const data = leaderboardData.weekly[catKey];

    let sorted = [...data].sort((a, b) => b.value - a.value);
    if (city !== 'All Cities') {
      sorted = sorted.filter(entry => {
        const u = allUsers.find(u => u.id === entry.userId);
        return u?.city === city;
      });
    }
    return sorted;
  }

  const ranked = buildRanking();
  const myRank = ranked.findIndex(r => r.userId === 'user-1') + 1;
  const myEntry = ranked.find(r => r.userId === 'user-1');

  function formatValue(v: number): string {
    if (category.includes('Distance')) return `${v.toFixed(1)} km`;
    if (category.includes('Combo')) return v.toLocaleString('en-GB');
    return `${v}`;
  }

  return (
    <div style={{ overflowY: 'auto', height: 'calc(100dvh - 124px)' }}>
      {/* Header */}
      <div style={{ background: C.primary, padding: '0 20px 20px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 34, color: '#fff', letterSpacing: 1, marginBottom: 4 }}>LEADERBOARD</div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: '0 0 16px' }}>Who&apos;s running hardest for clean streets?</p>

        {/* Period tabs */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
          {(['This Week', 'This Month', 'All Time'] as Period[]).map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              flex: 1, padding: '9px 4px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: period === p ? C.accent : 'rgba(255,255,255,0.12)',
              color: period === p ? C.charcoal : 'rgba(255,255,255,0.7)',
              fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 12,
            }}>{p}</button>
          ))}
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
          {(['Distance 🏃', 'Litter 🗑️', 'Runs ✅', 'Combo ⭐'] as Category[]).map(c => (
            <button key={c} onClick={() => setCategory(c)} style={{
              padding: '7px 14px', borderRadius: 10, border: 'none', cursor: 'pointer', flexShrink: 0,
              background: category === c ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.08)',
              color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13,
            }}>{c}</button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{ padding: '12px 20px', background: C.card, borderBottom: '1px solid var(--border)', display: 'flex', gap: 10, alignItems: 'center' }}>
        <span style={{ color: C.muted, fontSize: 13, flexShrink: 0 }}>City:</span>
        <select value={city} onChange={e => setCity(e.target.value)} style={{ flex: 1, padding: '8px 12px', borderRadius: 10, border: '1px solid var(--border)', background: '#fff', fontSize: 14, fontFamily: 'var(--font-body)', color: C.charcoal, outline: 'none' }}>
          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Combo explanation */}
      {category === 'Combo ⭐' && (
        <div style={{ margin: '14px 20px 0', background: `${C.accent}20`, borderRadius: 12, padding: '10px 14px', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 18 }}>ℹ️</span>
          <p style={{ color: C.primary, fontSize: 13, margin: 0, fontWeight: 600 }}>
            Combo Score = Distance (pts) + Litter collected (pts) + Consistency bonus. The truest measure of a Rubbish Runner!
          </p>
        </div>
      )}

      {/* Ranked list */}
      <div style={{ padding: '14px 20px 80px' }}>
        {ranked.map((entry, idx) => {
          const rank = idx + 1;
          const user = allUsers.find(u => u.id === entry.userId);
          if (!user) return null;
          const isMe = entry.userId === 'user-1';
          const isTop3 = rank <= 3;

          return (
            <div key={entry.userId} style={{
              background: isMe ? `${C.primary}12` : C.card,
              borderRadius: 16, padding: '14px 16px', marginBottom: 10,
              border: isMe ? `2px solid ${C.primary}` : '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              {/* Rank */}
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: isTop3 ? MEDAL_BG[rank] : '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {isTop3 ? <span style={{ fontSize: 22 }}>{MEDAL[rank]}</span> : <span style={{ fontFamily: 'var(--font-heading)', fontSize: 18, color: C.muted }}>#{rank}</span>}
              </div>

              {/* Avatar */}
              <Avatar name={user.name} color={user.avatarColor} size={44} />

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 15, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {user.name} {isMe && <span style={{ fontSize: 12, background: C.accent, color: C.charcoal, borderRadius: 6, padding: '1px 6px', fontFamily: 'var(--font-body)' }}>YOU</span>}
                </div>
                <div style={{ color: C.muted, fontSize: 12, marginTop: 1 }}>{user.role} · {user.city}</div>
              </div>

              {/* Value */}
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: isTop3 ? C.primary : C.charcoal, letterSpacing: 0.5 }}>{formatValue(entry.value)}</div>
              </div>
            </div>
          );
        })}

        {/* Sticky current user (if not in top list) */}
        {myRank === 0 && myEntry && (
          <div style={{ position: 'sticky', bottom: 90, background: C.primary, borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, border: `2px solid ${C.accent}` }}>
            <div style={{ color: C.accent, fontFamily: 'var(--font-heading)', fontSize: 18 }}>#{ranked.length + 1}</div>
            <Avatar name={currentUser.name} color={currentUser.avatarColor} size={40} />
            <div style={{ flex: 1 }}>
              <div style={{ color: '#fff', fontWeight: 700 }}>{currentUser.name} <span style={{ fontSize: 11, background: C.accent, color: C.charcoal, borderRadius: 5, padding: '1px 5px' }}>YOU</span></div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{currentUser.role}</div>
            </div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: C.accent }}>{formatValue(myEntry.value)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
