'use client';
import { useState, useEffect, useRef } from 'react';
import { useApp } from '@/contexts/AppContext';
import { allUsers, groupRuns as gRuns, totalLitter } from '@/lib/mockData';
import Link from 'next/link';

const C = { primary: '#1B4332', accent: '#AAFF00', bg: '#F8F5F0', card: '#fff', charcoal: '#1C1C1E', muted: '#6B7280' };

function Avatar({ name, color, size = 40 }: { name: string; color: string; size?: number }) {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: size * 0.35 }}>
      {initials}
    </div>
  );
}

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const dur = 1400, step = 16;
    const inc = target / (dur / step);
    let cur = 0;
    const timer = setInterval(() => {
      cur += inc;
      if (cur >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(cur));
    }, step);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{val.toLocaleString('en-GB')}{suffix}</span>;
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

export default function HomePage() {
  const { currentUser, feedRuns, myRuns, groupRuns, toggleLike, joinGroupRun, setIsLogOpen } = useApp();
  const [pullY, setPullY] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening';

  // Community totals (mock)
  const communityKm = 18471;
  const communityItems = 97342;

  // Combine feed: Jamie's latest + others
  const allFeed = [...myRuns.slice(0, 3), ...feedRuns].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  function getUserById(id: string) { return allUsers.find(u => u.id === id); }

  // Pull-to-refresh simulation
  function onTouchStart(e: React.TouchEvent) { startY.current = e.touches[0].clientY; }
  function onTouchMove(e: React.TouchEvent) {
    const el = scrollRef.current;
    if (!el || el.scrollTop > 0) return;
    const dy = e.touches[0].clientY - startY.current;
    if (dy > 0) setPullY(Math.min(dy, 70));
  }
  function onTouchEnd() {
    if (pullY > 50) { setRefreshing(true); setTimeout(() => { setRefreshing(false); setPullY(0); }, 1200); }
    else setPullY(0);
  }

  return (
    <div
      ref={scrollRef} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}
      style={{ overflowY: 'auto', height: 'calc(100dvh - 124px)', position: 'relative' }}
    >
      {/* Pull indicator */}
      {pullY > 0 && (
        <div style={{ position: 'absolute', top: pullY - 40, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
          {refreshing ? '🔄' : '↓'}
        </div>
      )}

      {/* Header */}
      <div style={{ background: C.primary, padding: '0 20px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, margin: 0, fontFamily: 'var(--font-body)' }}>{greeting},</p>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 30, color: '#fff', letterSpacing: 1 }}>
              {currentUser.name.split(' ')[0]} 👋
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>Bristol, UK</div>
            <div style={{ color: C.accent, fontWeight: 700, fontSize: 14 }}>16°C · Partly Cloudy ⛅</div>
          </div>
        </div>

        {/* Streak banner */}
        {currentUser.streak >= 3 && (
          <div className="streak-pulse" style={{ background: C.accent, borderRadius: 12, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 22 }}>🔥</span>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, color: C.charcoal, letterSpacing: 0.5 }}>{currentUser.streak}-DAY STREAK!</div>
              <div style={{ color: C.charcoal, fontSize: 12, opacity: 0.7 }}>Keep going — you&apos;re on a roll</div>
            </div>
          </div>
        )}

        {/* Weekly summary card */}
        <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 16, padding: '16px' }}>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 10, fontFamily: 'var(--font-body)' }}>THIS WEEK</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            {[
              { label: 'Distance', value: `${currentUser.weeklyStats.distanceKm} km`, icon: '🏃' },
              { label: 'Bags', value: `${currentUser.weeklyStats.bagsCollected}`, icon: '🎒' },
              { label: 'Runs', value: `${currentUser.weeklyStats.runsCompleted}`, icon: '✅' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22 }}>{s.icon}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: C.accent, letterSpacing: 0.5 }}>{s.value}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: '20px 20px 0' }}>

        {/* Impact Counter */}
        <div style={{ background: C.charcoal, borderRadius: 20, padding: '20px', marginBottom: 20 }}>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>🌍 Community Impact</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 32, color: C.accent, lineHeight: 1 }}>
                <AnimatedNumber target={communityKm} /><span style={{ fontSize: 16 }}> km</span>
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginTop: 4 }}>Total distance run</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 32, color: C.accent, lineHeight: 1 }}>
                <AnimatedNumber target={communityItems} />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginTop: 4 }}>Litter items collected</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 28, color: '#fff', lineHeight: 1 }}>
                <AnimatedNumber target={12} suffix=" 🌳" />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginTop: 4 }}>Active runners</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 28, color: '#fff', lineHeight: 1 }}>
                <AnimatedNumber target={248} suffix=" kg" />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginTop: 4 }}>Rubbish removed</div>
            </div>
          </div>
        </div>

        {/* Your Impact */}
        <div style={{ background: C.card, borderRadius: 20, padding: 20, marginBottom: 20, border: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: C.charcoal, letterSpacing: 0.5, marginBottom: 14 }}>YOUR IMPACT</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            {[
              { label: 'Total Distance', value: `${currentUser.stats.totalKm} km`, color: C.primary },
              { label: 'Items Collected', value: currentUser.stats.totalLitterItems.toLocaleString(), color: '#7c3aed' },
            ].map(s => (
              <div key={s.label} style={{ background: `${s.color}12`, borderRadius: 12, padding: '12px 14px' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 26, color: s.color }}>{s.value}</div>
                <div style={{ color: C.muted, fontSize: 12 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ background: `${C.accent}20`, borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 28 }}>🌊</span>
            <div>
              <div style={{ fontWeight: 700, color: C.primary, fontSize: 14 }}>You&apos;ve removed enough plastic to fill 4 bathtubs!</div>
              <div style={{ color: C.muted, fontSize: 12 }}>Equivalent to {Math.round(currentUser.stats.totalWeightKg * 0.43)} fewer plastic bags in the ocean</div>
            </div>
          </div>
        </div>

        {/* Upcoming Group Runs */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: C.charcoal, letterSpacing: 0.5 }}>UPCOMING NEAR YOU</div>
            <Link href="/community" style={{ color: C.primary, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>See all</Link>
          </div>
          {groupRuns.slice(0, 2).map(g => {
            const organiser = getUserById(g.organiserId);
            return (
              <div key={g.id} style={{ background: C.card, borderRadius: 16, padding: '16px', marginBottom: 12, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 15 }}>{g.title}</div>
                    <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>📍 {g.meetingPoint} · {g.plannedDistanceKm} km</div>
                    <div style={{ color: C.muted, fontSize: 12 }}>📅 {new Date(g.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} at {g.time}</div>
                  </div>
                  <button className="press" onClick={() => joinGroupRun(g.id)} style={{
                    padding: '8px 16px', borderRadius: 999, border: 'none', cursor: 'pointer',
                    background: g.joined ? `${C.primary}20` : C.primary,
                    color: g.joined ? C.primary : C.accent, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13, flexShrink: 0,
                  }}>
                    {g.joined ? 'Joined ✓' : 'Join'}
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  {organiser && <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Avatar name={organiser.name} color={organiser.avatarColor} size={22} />
                    <span style={{ color: C.muted, fontSize: 12 }}>by {organiser.name}</span>
                  </div>}
                  <span style={{ color: g.spotsRemaining <= 3 ? '#ef4444' : C.muted, fontSize: 12, fontWeight: g.spotsRemaining <= 3 ? 700 : 400 }}>
                    {g.spotsRemaining} spots left
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Activity Feed */}
        <div style={{ marginBottom: 80 }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: C.charcoal, letterSpacing: 0.5, marginBottom: 14 }}>ACTIVITY FEED</div>
          {allFeed.slice(0, 8).map(run => {
            const user = getUserById(run.userId);
            if (!user) return null;
            const litter = totalLitter(run.litterItems);
            return (
              <div key={run.id} style={{ background: C.card, borderRadius: 16, padding: '16px', marginBottom: 14, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                  <Avatar name={user.name} color={user.avatarColor} size={44} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 15 }}>{user.name}</div>
                    <div style={{ color: C.muted, fontSize: 12 }}>{user.role} · {user.city} · {formatDate(run.date)}</div>
                  </div>
                  {run.source === 'strava' && <div style={{ background: '#FC4C0220', borderRadius: 8, padding: '4px 8px', fontSize: 11, color: '#FC4C02', fontWeight: 700, height: 'fit-content' }}>STRAVA</div>}
                </div>

                {/* Stats row */}
                <div style={{ display: 'flex', gap: 8, marginBottom: run.caption ? 10 : 0 }}>
                  {[
                    { icon: '📍', val: `${run.distanceKm} km` },
                    { icon: '⏱️', val: `${run.durationMins} min` },
                    run.littered ? { icon: '🌿', val: `${litter} items` } : null,
                  ].filter(Boolean).map((s, i) => (
                    <div key={i} style={{ background: '#F3F4F6', borderRadius: 8, padding: '5px 10px', fontSize: 13, color: C.charcoal, fontWeight: 600 }}>
                      {s!.icon} {s!.val}
                    </div>
                  ))}
                </div>

                {run.caption && <p style={{ color: C.charcoal, fontSize: 14, lineHeight: 1.5, margin: '8px 0 10px', fontStyle: 'italic' }}>&ldquo;{run.caption}&rdquo;</p>}

                {/* Photos */}
                {run.photos.length > 0 && (
                  <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                    {run.photos.slice(0, 3).map((color, i) => (
                      <div key={i} style={{ flex: 1, height: 72, borderRadius: 10, background: color, maxWidth: 100 }} />
                    ))}
                  </div>
                )}

                {/* Like button */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                  <button className="press" onClick={() => toggleLike(run.id)} style={{ display: 'flex', alignItems: 'center', gap: 5, border: 'none', cursor: 'pointer', padding: '4px 12px 4px 4px', borderRadius: 8, background: run.liked ? `${C.primary}12` : 'transparent' } as React.CSSProperties}>
                    <span style={{ fontSize: 18 }}>{run.liked ? '💚' : '🤍'}</span>
                    <span style={{ color: run.liked ? C.primary : C.muted, fontWeight: 600, fontSize: 14 }}>{run.likes}</span>
                  </button>
                  <span style={{ color: C.muted, fontSize: 13 }}>Great run!</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FAB */}
      <button className="press" onClick={() => setIsLogOpen(true)} style={{
        position: 'fixed', bottom: 100, right: 20, width: 56, height: 56, borderRadius: '50%',
        background: C.accent, border: 'none', cursor: 'pointer', fontSize: 24,
        boxShadow: '0 4px 20px rgba(170,255,0,0.5)', zIndex: 40,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        +
      </button>
    </div>
  );
}
