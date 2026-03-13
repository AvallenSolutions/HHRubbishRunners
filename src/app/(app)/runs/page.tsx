'use client';
import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { totalLitter } from '@/lib/mockData';

const C = { primary: '#1B4332', accent: '#AAFF00', bg: '#F8F5F0', card: '#fff', charcoal: '#1C1C1E', muted: '#6B7280' };

type Filter = 'All' | 'Runs' | 'Litter' | 'Photos';

const MAP_COLOURS = ['#4ade80', '#22c55e', '#16a34a', '#15803d', '#166534', '#86efac'];

function RouteMap({ seed }: { seed: number }) {
  const h1 = MAP_COLOURS[seed % MAP_COLOURS.length];
  const h2 = MAP_COLOURS[(seed + 2) % MAP_COLOURS.length];
  return (
    <div style={{ width: 80, height: 80, borderRadius: 12, background: `linear-gradient(135deg, ${h1} 0%, ${h2} 100%)`, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
      <svg width="70" height="70" viewBox="0 0 70 70" fill="none">
        <path d={`M10 ${30 + (seed % 10)} Q25 ${15 + (seed % 8)} 35 ${25 + (seed % 6)} Q45 ${35 + (seed % 7)} 60 ${20 + (seed % 9)}`} stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="10" cy={30 + (seed % 10)} r="3" fill="white" opacity="0.9" />
        <circle cx="60" cy={20 + (seed % 9)} r="3" fill="white" opacity="0.9" />
      </svg>
    </div>
  );
}

export default function RunsPage() {
  const { myRuns, currentUser } = useApp();
  const [filter, setFilter] = useState<Filter>('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const totalKm = myRuns.reduce((s, r) => s + r.distanceKm, 0);
  const totalItems = myRuns.reduce((s, r) => s + totalLitter(r.litterItems), 0);

  const filtered = myRuns.filter(r => {
    if (filter === 'Litter') return r.littered;
    if (filter === 'Photos') return r.photos.length > 0;
    return true;
  });

  return (
    <div style={{ overflowY: 'auto', height: 'calc(100dvh - 124px)' }}>
      {/* Header */}
      <div style={{ background: C.primary, padding: '0 20px 20px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 34, color: '#fff', letterSpacing: 1, marginBottom: 16 }}>MY RUNS</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[
            { label: 'Total Runs', value: currentUser.stats.totalRuns },
            { label: 'Total KM', value: `${Math.round(totalKm)}` },
            { label: 'Items', value: totalItems.toLocaleString() },
          ].map(s => (
            <div key={s.label} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 10px', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 24, color: C.accent }}>{s.value}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ padding: '16px 20px 12px', background: C.card, borderBottom: '1px solid var(--border)', display: 'flex', gap: 8, overflowX: 'auto' }}>
        {(['All', 'Runs', 'Litter', 'Photos'] as Filter[]).map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '8px 18px', borderRadius: 999, border: 'none', cursor: 'pointer', flexShrink: 0,
            background: filter === f ? C.primary : '#F3F4F6',
            color: filter === f ? C.accent : C.muted,
            fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14,
          }}>{f}</button>
        ))}
      </div>

      {/* Run list */}
      <div style={{ padding: '16px 20px 80px' }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', color: C.muted, padding: '40px 0' }}>No runs match this filter</div>
        )}
        {filtered.map((run, idx) => {
          const litter = totalLitter(run.litterItems);
          const isExp = expanded === run.id;
          return (
            <div key={run.id} onClick={() => setExpanded(isExp ? null : run.id)} style={{ background: C.card, borderRadius: 16, padding: '16px', marginBottom: 12, border: '1px solid var(--border)', cursor: 'pointer', transition: 'all 0.2s' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <RouteMap seed={idx} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 15, flex: 1 }}>{run.routeName}</div>
                    <div style={{ color: C.muted, fontSize: 12, flexShrink: 0, marginLeft: 8 }}>
                      {new Date(run.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>
                  <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>{run.startTime} · {run.pace}</div>

                  {/* Stats row */}
                  <div style={{ display: 'flex', gap: 12, marginTop: 10, flexWrap: 'wrap' }}>
                    {[
                      { icon: '📍', val: `${run.distanceKm} km` },
                      { icon: '⏱️', val: `${run.durationMins} min` },
                    ].map((s, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ fontSize: 13 }}>{s.icon}</span>
                        <span style={{ fontWeight: 700, color: C.charcoal, fontSize: 13 }}>{s.val}</span>
                      </div>
                    ))}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <span style={{ fontSize: 11, background: run.source === 'strava' ? '#FC4C0220' : '#F3F4F6', color: run.source === 'strava' ? '#FC4C02' : C.muted, borderRadius: 6, padding: '2px 6px', fontWeight: 700 }}>
                        {run.source === 'strava' ? '⚡ STRAVA' : '✏️ MANUAL'}
                      </span>
                    </div>
                  </div>

                  {/* Litter badge */}
                  {run.littered && (
                    <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                      <div style={{ background: `${C.primary}15`, borderRadius: 8, padding: '4px 10px', fontSize: 12, color: C.primary, fontWeight: 700 }}>
                        🌿 {litter} items · {run.bagsCollected} bag{run.bagsCollected !== 1 ? 's' : ''}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Expanded detail */}
              {isExp && (
                <div className="fade-in" style={{ marginTop: 16, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                  {run.caption && <p style={{ color: C.charcoal, fontSize: 14, lineHeight: 1.5, marginBottom: 14, fontStyle: 'italic' }}>&ldquo;{run.caption}&rdquo;</p>}

                  {run.littered && (
                    <>
                      <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 13, marginBottom: 10 }}>LITTER BREAKDOWN</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
                        {[
                          { key: 'plasticBottles', label: '🧴 Plastic Bottles', v: run.litterItems.plasticBottles },
                          { key: 'cans', label: '🥫 Cans', v: run.litterItems.cans },
                          { key: 'foodPackaging', label: '🍔 Food Packaging', v: run.litterItems.foodPackaging },
                          { key: 'cigaretteEnds', label: '🚬 Cigarette Ends', v: run.litterItems.cigaretteEnds },
                          { key: 'glass', label: '🍾 Glass', v: run.litterItems.glass },
                          { key: 'other', label: '📦 Other', v: run.litterItems.other + run.litterItems.generalWaste },
                        ].filter(c => c.v > 0).map(c => (
                          <div key={c.key} style={{ display: 'flex', justifyContent: 'space-between', background: '#F8F9FA', borderRadius: 8, padding: '8px 10px' }}>
                            <span style={{ fontSize: 13, color: C.charcoal }}>{c.label}</span>
                            <span style={{ fontWeight: 700, color: C.primary, fontSize: 13 }}>{c.v}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ background: `${C.primary}15`, borderRadius: 10, padding: '10px 14px', display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: C.primary, fontWeight: 700 }}>Total: {litter} items</span>
                        <span style={{ color: C.primary, fontWeight: 700 }}>≈{run.estimatedWeightKg}kg</span>
                      </div>
                    </>
                  )}

                  {run.photos.length > 0 && (
                    <>
                      <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 13, margin: '14px 0 10px' }}>PHOTOS</div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {run.photos.map((color, i) => (
                          <div key={i} style={{ width: 80, height: 80, borderRadius: 10, background: color, flex: '0 0 auto' }} />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
