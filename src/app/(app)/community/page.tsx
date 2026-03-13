'use client';
import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { allUsers, activeChallenges, pastChallenges } from '@/lib/mockData';

const C = { primary: '#1B4332', accent: '#AAFF00', bg: '#F8F5F0', card: '#fff', charcoal: '#1C1C1E', muted: '#6B7280' };
type Tab = 'Group Runs' | 'Members' | 'Challenges';

function Avatar({ name, color, size = 40 }: { name: string; color: string; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: size * 0.35 }}>
      {name.split(' ').map(n => n[0]).join('')}
    </div>
  );
}

function ProgressBar({ value, max, color = C.primary }: { value: number; max: number; color?: string }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div style={{ height: 8, background: '#E5E7EB', borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 4, transition: 'width 0.6s ease' }} />
    </div>
  );
}

export default function CommunityPage() {
  const { groupRuns, joinGroupRun, users, toggleFollow, showToast } = useApp();
  const [tab, setTab] = useState<Tab>('Group Runs');
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');
  const [showOrganise, setShowOrganise] = useState(false);
  const [toast2, setToast2] = useState('');

  const cities = ['All', ...Array.from(new Set(allUsers.map(u => u.city)))];
  const roles = ['All', 'Bartender', 'Chef', 'Server', 'Manager', 'Barista', 'Kitchen Porter', 'Other'];

  const filteredMembers = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.employer.toLowerCase().includes(search.toLowerCase());
    const matchCity = cityFilter === 'All' || u.city === cityFilter;
    const matchRole = roleFilter === 'All' || u.role === roleFilter;
    return matchSearch && matchCity && matchRole && u.id !== 'user-1';
  });

  function getUserById(id: string) { return allUsers.find(u => u.id === id); }

  return (
    <div style={{ overflowY: 'auto', height: 'calc(100dvh - 124px)' }}>
      {/* Header */}
      <div style={{ background: C.primary, padding: '0 20px 20px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 34, color: '#fff', letterSpacing: 1, marginBottom: 4 }}>COMMUNITY</div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: '0 0 16px' }}>Connect with hospo runners near you</p>

        {/* Tab bar */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: 4 }}>
          {(['Group Runs', 'Members', 'Challenges'] as Tab[]).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: '9px 4px', borderRadius: 9, border: 'none', cursor: 'pointer',
              background: tab === t ? '#fff' : 'transparent',
              color: tab === t ? C.primary : 'rgba(255,255,255,0.7)',
              fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13,
              transition: 'all 0.2s',
            }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 20px 80px' }}>

        {/* ── Group Runs ─────────────────────────── */}
        {tab === 'Group Runs' && (
          <div className="fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 16 }}>Upcoming Group Runs</div>
              <button className="press" onClick={() => setShowOrganise(!showOrganise)} style={{ padding: '8px 16px', borderRadius: 999, border: 'none', background: C.primary, color: C.accent, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
                + Organise
              </button>
            </div>

            {showOrganise && (
              <div className="fade-in" style={{ background: C.card, borderRadius: 16, padding: 20, marginBottom: 20, border: `2px solid ${C.primary}` }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: C.charcoal, marginBottom: 14, letterSpacing: 0.5 }}>ORGANISE A RUN</div>
                {['Title', 'Meeting Point', 'Planned Distance (km)', 'Pace (e.g. Easy 5:45 /km)', 'Max Participants', 'Description'].map(label => (
                  <div key={label} style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.charcoal, marginBottom: 5 }}>{label}</label>
                    {label === 'Description' ? (
                      <textarea rows={3} placeholder={`Enter ${label.toLowerCase()}...`} style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 15, fontFamily: 'var(--font-body)', resize: 'none', outline: 'none', color: C.charcoal }} />
                    ) : (
                      <input type="text" placeholder={`Enter ${label.toLowerCase()}...`} style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 15, fontFamily: 'var(--font-body)', outline: 'none', color: C.charcoal }} />
                    )}
                  </div>
                ))}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                  {['Date', 'Time'].map(label => (
                    <div key={label}>
                      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.charcoal, marginBottom: 5 }}>{label}</label>
                      <input type={label === 'Date' ? 'date' : 'time'} style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 15, fontFamily: 'var(--font-body)', outline: 'none', color: C.charcoal }} />
                    </div>
                  ))}
                </div>
                <button className="press" onClick={() => { setShowOrganise(false); showToast('Group run created! 🎉'); }} style={{ width: '100%', padding: 14, borderRadius: 999, border: 'none', background: C.primary, color: C.accent, fontFamily: 'var(--font-heading)', fontSize: 18, letterSpacing: 1, cursor: 'pointer' }}>
                  CREATE RUN
                </button>
              </div>
            )}

            {/* Static map placeholder */}
            <div style={{ background: `linear-gradient(135deg, ${C.primary} 0%, #2D6A4F 100%)`, borderRadius: 16, height: 160, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
                {[...Array(6)].map((_, i) => (
                  <div key={i} style={{ position: 'absolute', left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%`, width: 8, height: 8, borderRadius: '50%', background: C.accent, boxShadow: `0 0 12px ${C.accent}` }} />
                ))}
              </div>
              <div style={{ textAlign: 'center', zIndex: 1 }}>
                <div style={{ fontSize: 28, marginBottom: 4 }}>🗺️</div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>Group run locations map</div>
                <div style={{ color: C.accent, fontSize: 12, fontWeight: 600 }}>{groupRuns.filter(g => !g.joined).length} runs near you</div>
              </div>
            </div>

            {groupRuns.map(g => {
              const organiser = getUserById(g.organiserId);
              return (
                <div key={g.id} style={{ background: C.card, borderRadius: 16, padding: '16px', marginBottom: 14, border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 16 }}>{g.title}</div>
                      <div style={{ color: C.muted, fontSize: 12, marginTop: 3 }}>
                        📅 {new Date(g.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' })} at {g.time}
                      </div>
                      <div style={{ color: C.muted, fontSize: 12 }}>📍 {g.meetingPoint} · {g.city}</div>
                      <div style={{ color: C.muted, fontSize: 12 }}>🏃 {g.plannedDistanceKm} km · {g.pace}</div>
                    </div>
                    <button className="press" onClick={() => joinGroupRun(g.id)} style={{
                      padding: '9px 18px', borderRadius: 999, border: 'none', cursor: 'pointer', flexShrink: 0, marginLeft: 10,
                      background: g.joined ? `${C.primary}20` : C.primary,
                      color: g.joined ? C.primary : C.accent,
                      fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14,
                    }}>{g.joined ? '✓ Going' : 'Join'}</button>
                  </div>
                  <p style={{ color: C.charcoal, fontSize: 13, lineHeight: 1.5, margin: '0 0 10px' }}>{g.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {organiser && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Avatar name={organiser.name} color={organiser.avatarColor} size={28} />
                        <span style={{ color: C.muted, fontSize: 12 }}>Organised by {organiser.name}</span>
                      </div>
                    )}
                    <span style={{ color: g.spotsRemaining <= 3 ? '#ef4444' : C.muted, fontSize: 12, fontWeight: g.spotsRemaining <= 3 ? 700 : 400 }}>
                      {g.spotsRemaining}/{g.spotsTotal} spots left
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Members ─────────────────────────────── */}
        {tab === 'Members' && (
          <div className="fade-in">
            <input type="search" placeholder="Search runners..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ width: '100%', padding: '12px 16px', borderRadius: 12, border: '1.5px solid var(--border)', background: C.card, fontSize: 15, fontFamily: 'var(--font-body)', outline: 'none', color: C.charcoal, marginBottom: 12 }} />

            <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto' }}>
              {[{ label: 'City', val: cityFilter, options: cities, set: setCityFilter },
                { label: 'Role', val: roleFilter, options: roles, set: setRoleFilter }].map(f => (
                <select key={f.label} value={f.val} onChange={e => f.set(e.target.value)} style={{ padding: '8px 12px', borderRadius: 10, border: '1.5px solid var(--border)', background: '#fff', fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none', color: C.charcoal, flexShrink: 0 }}>
                  {f.options.map(o => <option key={o} value={o}>{f.label === 'City' && o !== 'All' ? `📍 ${o}` : o}</option>)}
                </select>
              ))}
            </div>

            {filteredMembers.length === 0 && <div style={{ textAlign: 'center', color: C.muted, padding: '40px 0' }}>No runners found</div>}
            {filteredMembers.map(u => (
              <div key={u.id} style={{ background: C.card, borderRadius: 16, padding: '16px', marginBottom: 12, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14 }}>
                <Avatar name={u.name} color={u.avatarColor} size={52} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 15 }}>{u.name}</div>
                  <div style={{ color: C.muted, fontSize: 12 }}>{u.role} · {u.employer}</div>
                  <div style={{ color: C.muted, fontSize: 12 }}>📍 {u.city}</div>
                  <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                    <span style={{ fontSize: 12, color: C.primary, fontWeight: 600 }}>🏃 {u.stats.totalKm} km</span>
                    <span style={{ fontSize: 12, color: C.primary, fontWeight: 600 }}>🌿 {u.stats.totalLitterItems.toLocaleString()} items</span>
                  </div>
                </div>
                <button className="press" onClick={() => toggleFollow(u.id)} style={{
                  padding: '9px 16px', borderRadius: 999, border: `1.5px solid ${u.isFollowing ? C.primary : '#E5E7EB'}`,
                  background: u.isFollowing ? `${C.primary}15` : '#fff', cursor: 'pointer',
                  color: u.isFollowing ? C.primary : C.muted, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13, flexShrink: 0,
                }}>
                  {u.isFollowing ? '✓ Following' : 'Follow'}
                </button>
              </div>
            ))}

            {/* Referral */}
            <div style={{ background: C.primary, borderRadius: 16, padding: '16px 20px', marginTop: 8 }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: C.accent, letterSpacing: 0.5, marginBottom: 6 }}>INVITE A COLLEAGUE</div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, margin: '0 0 12px' }}>Get your workmates running for cleaner streets!</p>
              <button className="press" onClick={() => showToast('Link copied: rubbish-runners.app/invite/jamie-chen 🔗')} style={{ width: '100%', padding: '12px', borderRadius: 999, border: 'none', background: C.accent, color: C.charcoal, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
                📋 Copy Invite Link
              </button>
            </div>
          </div>
        )}

        {/* ── Challenges ─────────────────────────── */}
        {tab === 'Challenges' && (
          <div className="fade-in">
            <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 16, marginBottom: 14 }}>Active This Month</div>
            {activeChallenges.map(ch => (
              <div key={ch.id} style={{ background: C.card, borderRadius: 20, padding: 20, marginBottom: 16, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ fontSize: 36 }}>{ch.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: C.charcoal, letterSpacing: 0.5 }}>{ch.title}</div>
                    <p style={{ color: C.muted, fontSize: 13, margin: '4px 0 0' }}>{ch.description}</p>
                  </div>
                </div>
                <div style={{ background: '#F8F9FA', borderRadius: 12, padding: 14, marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: C.charcoal, fontWeight: 600 }}>Your Progress</span>
                    <span style={{ fontSize: 13, color: C.primary, fontWeight: 700 }}>{ch.personalProgress}/{ch.personalTarget} {ch.unit}</span>
                  </div>
                  <ProgressBar value={ch.personalProgress} max={ch.personalTarget} color={C.primary} />
                </div>
                <div style={{ background: `${C.accent}20`, borderRadius: 12, padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: C.charcoal, fontWeight: 600 }}>Community Progress</span>
                    <span style={{ fontSize: 13, color: C.primary, fontWeight: 700 }}>{ch.communityTotal.toLocaleString()}/{ch.communityTarget.toLocaleString()}</span>
                  </div>
                  <ProgressBar value={ch.communityTotal} max={ch.communityTarget} color={C.accent} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                  <span style={{ color: C.muted, fontSize: 12 }}>Ends {new Date(ch.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}</span>
                </div>
              </div>
            ))}

            <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 16, margin: '8px 0 14px' }}>Past Challenges</div>
            {pastChallenges.map(ch => (
              <div key={ch.id} style={{ background: C.card, borderRadius: 16, padding: '16px', marginBottom: 10, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12, opacity: 0.75 }}>
                <div style={{ fontSize: 30 }}>{ch.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 14 }}>{ch.title}</div>
                  <div style={{ color: C.muted, fontSize: 12 }}>{ch.description}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 18 }}>{ch.completed ? '✅' : '❌'}</div>
                  <div style={{ color: C.muted, fontSize: 12 }}>{ch.personalResult}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
