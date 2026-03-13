'use client';
import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { allBadges } from '@/lib/mockData';
import { useRouter } from 'next/navigation';

const C = { primary: '#1B4332', accent: '#AAFF00', bg: '#F8F5F0', card: '#fff', charcoal: '#1C1C1E', muted: '#6B7280' };

function Avatar({ name, color, size = 80 }: { name: string; color: string; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: size * 0.35, border: `3px solid ${C.accent}` }}>
      {name.split(' ').map(n => n[0]).join('')}
    </div>
  );
}

export default function ProfilePage() {
  const { currentUser, isDarkMode, toggleDarkMode, logout, showToast } = useApp();
  const router = useRouter();
  const [tab, setTab] = useState<'Stats' | 'Badges' | 'Settings'>('Stats');
  const [editing, setEditing] = useState(false);

  const joinedDate = new Date(currentUser.joinedDate).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  const totalBathtubs = Math.round(currentUser.stats.totalWeightKg * 0.043);
  const plasticBags = Math.round(currentUser.stats.totalLitterItems * 12);
  const co2Saved = Math.round(currentUser.stats.totalKm * 0.21);

  function handleLogout() {
    logout();
    router.replace('/onboarding');
  }

  return (
    <div style={{ overflowY: 'auto', height: 'calc(100dvh - 124px)' }}>
      {/* Hero */}
      <div style={{ background: `linear-gradient(160deg, ${C.primary} 0%, #2D6A4F 100%)`, padding: '24px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <Avatar name={currentUser.name} color={currentUser.avatarColor} size={84} />
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 30, color: '#fff', letterSpacing: 1 }}>{currentUser.name.toUpperCase()}</div>
          <div style={{ color: C.accent, fontWeight: 600, fontSize: 14 }}>{currentUser.role} · {currentUser.employer}</div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>📍 {currentUser.city} · Member since {joinedDate}</div>
        </div>
        {currentUser.bio && <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, textAlign: 'center', maxWidth: 300, lineHeight: 1.5 }}>{currentUser.bio}</p>}

        {/* Social stats */}
        <div style={{ display: 'flex', gap: 32 }}>
          {[
            { label: 'Following', val: currentUser.following },
            { label: 'Followers', val: currentUser.followers },
            { label: 'Streak 🔥', val: currentUser.streak },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 26, color: C.accent }}>{s.val}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Strava badge */}
        {currentUser.stravaConnected && (
          <div style={{ background: '#FC4C0225', borderRadius: 99, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 16 }}>🔶</span>
            <span style={{ color: '#FC4C02', fontWeight: 700, fontSize: 13 }}>Strava Connected</span>
          </div>
        )}

        <button className="press" onClick={() => setEditing(!editing)} style={{ padding: '10px 24px', borderRadius: 999, border: `2px solid rgba(255,255,255,0.3)`, background: 'transparent', color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
          {editing ? 'Done' : 'Edit Profile'}
        </button>
      </div>

      {/* Tab bar */}
      <div style={{ padding: '0 20px', background: C.card, borderBottom: '1px solid var(--border)', display: 'flex' }}>
        {(['Stats', 'Badges', 'Settings'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: '14px 8px', border: 'none', background: 'none', cursor: 'pointer',
            borderBottom: `3px solid ${tab === t ? C.primary : 'transparent'}`,
            color: tab === t ? C.primary : C.muted, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14,
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding: '20px 20px 80px' }}>

        {/* ── Stats ──────────────────────────────── */}
        {tab === 'Stats' && (
          <div className="fade-in">
            {/* Lifetime stats grid */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: C.charcoal, letterSpacing: 0.5, marginBottom: 12 }}>LIFETIME STATS</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { label: 'Total Runs', value: currentUser.stats.totalRuns, icon: '🏃', color: C.primary },
                  { label: 'Total Distance', value: `${currentUser.stats.totalKm} km`, icon: '📍', color: '#7c3aed' },
                  { label: 'Litter Items', value: currentUser.stats.totalLitterItems.toLocaleString(), icon: '🌿', color: '#0369a1' },
                  { label: 'Total Weight', value: `${currentUser.stats.totalWeightKg} kg`, icon: '⚖️', color: '#b45309' },
                  { label: 'Bags Collected', value: `${currentUser.stats.totalBags}`, icon: '🎒', color: '#be185d' },
                  { label: 'Longest Run', value: `${currentUser.stats.longestRun} km`, icon: '🏅', color: '#065f46' },
                ].map(s => (
                  <div key={s.label} style={{ background: C.card, borderRadius: 14, padding: '14px', border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: 26, color: s.color, lineHeight: 1 }}>{s.value}</div>
                    <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact section */}
            <div style={{ background: C.charcoal, borderRadius: 20, padding: 20, marginBottom: 20 }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: C.accent, letterSpacing: 0.5, marginBottom: 14 }}>🌍 YOUR ENVIRONMENTAL IMPACT</div>
              {[
                { icon: '🛁', text: `You've removed enough plastic to fill ${totalBathtubs} bathtubs!` },
                { icon: '🛍️', text: `Equivalent to collecting ${plasticBags.toLocaleString()} plastic bags off the streets.` },
                { icon: '🌬️', text: `Your running has saved an estimated ${co2Saved} kg of CO₂ vs driving.` },
                { icon: '🐠', text: `You've helped protect marine wildlife by removing ${Math.round(currentUser.stats.totalLitterItems * 0.3)} potential ocean-bound items.` },
              ].map(s => (
                <div key={s.text} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
                  <span style={{ fontSize: 26 }}>{s.icon}</span>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, margin: 0, lineHeight: 1.6 }}>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Badges ─────────────────────────────── */}
        {tab === 'Badges' && (
          <div className="fade-in">
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: C.charcoal, letterSpacing: 0.5, marginBottom: 4 }}>ACHIEVEMENTS</div>
            <p style={{ color: C.muted, fontSize: 13, marginBottom: 20 }}>
              {currentUser.badges.length} of {allBadges.length} badges unlocked
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {allBadges.map(b => {
                const unlocked = currentUser.badges.includes(b.id);
                return (
                  <div key={b.id} className={unlocked ? '' : 'badge-locked'} style={{
                    background: C.card, borderRadius: 16, padding: '16px 12px', border: `2px solid ${unlocked ? C.accent : 'var(--border)'}`,
                    textAlign: 'center', position: 'relative',
                  }}>
                    {unlocked && <div style={{ position: 'absolute', top: 8, right: 10, fontSize: 14 }}>✅</div>}
                    <div style={{ fontSize: 40, marginBottom: 8 }}>{b.icon}</div>
                    <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 13, marginBottom: 4 }}>{b.name}</div>
                    <div style={{ color: C.muted, fontSize: 11, lineHeight: 1.4 }}>{b.description}</div>
                    {unlocked && b.unlockedDate && (
                      <div style={{ color: C.primary, fontSize: 11, fontWeight: 600, marginTop: 6 }}>
                        Earned {new Date(b.unlockedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Settings ───────────────────────────── */}
        {tab === 'Settings' && (
          <div className="fade-in">
            {[
              {
                section: 'Preferences',
                items: [
                  {
                    label: 'Dark Mode', sub: 'Switch to dark theme', rightEl: (
                      <div onClick={toggleDarkMode} style={{ width: 48, height: 28, borderRadius: 14, background: isDarkMode ? C.primary : '#E5E7EB', position: 'relative', cursor: 'pointer', transition: 'background 0.2s' }}>
                        <div style={{ position: 'absolute', top: 3, left: isDarkMode ? 22 : 3, width: 22, height: 22, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
                      </div>
                    )
                  },
                  { label: 'Units', sub: 'Kilometres (km)', rightEl: <span style={{ color: C.muted, fontSize: 14 }}>km ›</span> },
                  { label: 'Notifications', sub: 'Group runs, achievements, weekly digest', rightEl: <span style={{ color: C.muted, fontSize: 14 }}>On ›</span> },
                ],
              },
              {
                section: 'Integrations',
                items: [
                  { label: 'Strava', sub: 'Connected — syncing runs', rightEl: <span style={{ color: '#FC4C02', fontWeight: 700, fontSize: 13 }}>🔶 Connected</span> },
                  { label: 'Apple Health', sub: 'Not connected', rightEl: <span style={{ color: C.muted, fontSize: 13 }}>Connect ›</span> },
                ],
              },
              {
                section: 'Weekly Digest Preview',
                items: [
                  {
                    label: 'Email Digest', sub: 'Preview your weekly summary email',
                    rightEl: <button onClick={() => showToast('Weekly digest email preview coming soon! 📬')} style={{ color: C.primary, fontWeight: 700, fontSize: 13, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>Preview ›</button>
                  },
                ],
              },
              {
                section: 'Account',
                items: [
                  { label: 'Privacy Settings', sub: 'Control who sees your runs', rightEl: <span style={{ color: C.muted, fontSize: 14 }}>›</span> },
                  {
                    label: 'Log Out', sub: '', rightEl: null,
                    danger: true, onClick: handleLogout,
                  },
                ],
              },
            ].map(section => (
              <div key={section.section} style={{ marginBottom: 24 }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 16, color: C.muted, letterSpacing: 1, marginBottom: 10, paddingLeft: 4 }}>{section.section.toUpperCase()}</div>
                <div style={{ background: C.card, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' }}>
                  {section.items.map((item, idx) => (
                    <div key={item.label} onClick={('onClick' in item ? item.onClick : undefined) as (() => void) | undefined} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px',
                      borderBottom: idx < section.items.length - 1 ? '1px solid var(--border)' : 'none',
                      cursor: 'onClick' in item ? 'pointer' : 'default',
                    }}>
                      <div>
                        <div style={{ fontWeight: 600, color: 'danger' in item && item.danger ? '#ef4444' : C.charcoal, fontSize: 15 }}>{item.label}</div>
                        {item.sub && <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>{item.sub}</div>}
                      </div>
                      {item.rightEl}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
