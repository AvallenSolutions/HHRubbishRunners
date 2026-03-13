'use client';
import { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const C = { primary: '#1B4332', accent: '#AAFF00', bg: '#F8F5F0', card: '#fff', charcoal: '#1C1C1E', muted: '#6B7280', danger: '#ef4444' };

// ─── Mock admin data ──────────────────────────────────────────────────────────
const signupData = [
  { month: 'Oct', users: 12 }, { month: 'Nov', users: 28 }, { month: 'Dec', users: 41 },
  { month: 'Jan', users: 67 }, { month: 'Feb', users: 89 }, { month: 'Mar', users: 124 },
];
const monthlyRuns = [
  { month: 'Oct', runs: 34 }, { month: 'Nov', runs: 78 }, { month: 'Dec', runs: 95 },
  { month: 'Jan', runs: 187 }, { month: 'Feb', runs: 231 }, { month: 'Mar', runs: 289 },
];
const monthlyLitter = [
  { month: 'Oct', items: 420 }, { month: 'Nov', items: 980 }, { month: 'Dec', items: 1150 },
  { month: 'Jan', items: 2340 }, { month: 'Feb', items: 2890 }, { month: 'Mar', items: 3610 },
];
const roleData = [
  { name: 'Bartender', value: 31 }, { name: 'Chef', value: 24 }, { name: 'Server', value: 28 },
  { name: 'Manager', value: 14 }, { name: 'Barista', value: 18 }, { name: 'Other', value: 9 },
];
const ROLE_COLORS = ['#1B4332', '#2D6A4F', '#AAFF00', '#7c3aed', '#0369a1', '#b45309'];
const cityData = [
  { city: 'Bristol', users: 34 }, { city: 'London', users: 28 }, { city: 'Manchester', users: 22 },
  { city: 'Edinburgh', users: 14 }, { city: 'Leeds', users: 11 }, { city: 'Birmingham', users: 8 },
  { city: 'Liverpool', users: 6 }, { city: 'Cardiff', users: 5 }, { city: 'Newcastle', users: 4 }, { city: 'Brighton', users: 3 },
];

const adminUsers = [
  { id: 1, name: 'Jamie Chen', email: 'jamie@theanchor.co.uk', role: 'Bartender', city: 'Bristol', runs: 30, joined: '2026-01-09', active: true },
  { id: 2, name: 'Marcus Williams', email: 'marcus@londonkitchen.com', role: 'Chef', city: 'London', runs: 24, joined: '2026-01-12', active: true },
  { id: 3, name: 'Sophie Reid', email: 'sophie@cafecentral.co.uk', role: 'Server', city: 'Manchester', runs: 19, joined: '2025-12-20', active: true },
  { id: 4, name: 'Aiden Murphy', email: 'aiden@thewhistle.ie', role: 'Bartender', city: 'Edinburgh', runs: 17, joined: '2025-11-30', active: false },
  { id: 5, name: 'Priya Sharma', email: 'priya@spiceroute.co.uk', role: 'Chef', city: 'Bristol', runs: 22, joined: '2026-01-15', active: true },
  { id: 6, name: 'Tom Fletcher', email: 'tom@thecoach.com', role: 'Manager', city: 'Leeds', runs: 14, joined: '2025-12-05', active: true },
  { id: 7, name: 'Zara Ahmed', email: 'zara@brews.co.uk', role: 'Barista', city: 'London', runs: 18, joined: '2026-02-01', active: true },
  { id: 8, name: 'Liam O\'Brien', email: 'liam@theirishpub.com', role: 'Server', city: 'Manchester', runs: 11, joined: '2026-01-22', active: false },
];

const pendingPhotos = [
  { id: 1, user: 'Sophie Reid', caption: 'Found 3 bags of rubbish near Piccadilly! 🌿', date: '2026-03-12', img: '🖼️' },
  { id: 2, user: 'Aiden Murphy', caption: 'Saturday morning clean up around Arthur\'s Seat 💚', date: '2026-03-11', img: '🖼️' },
  { id: 3, user: 'Zara Ahmed', caption: 'Canal run — grabbed about 2kg today!', date: '2026-03-10', img: '🖼️' },
];

const groupRunsList = [
  { id: 1, name: 'Bristol Harbourside Plogging', organiser: 'Jamie Chen', date: '2026-03-22', spots: '14/20', city: 'Bristol' },
  { id: 2, name: 'Manchester Canal Clean', organiser: 'Sophie Reid', date: '2026-03-29', spots: '8/15', city: 'Manchester' },
  { id: 3, name: 'London Riverside Plogging', organiser: 'Marcus Williams', date: '2026-04-05', spots: '22/25', city: 'London' },
];

// ─── Metric card ─────────────────────────────────────────────────────────────
function MetricCard({ label, value, sub, color = C.primary, icon }: { label: string; value: string | number; sub?: string; color?: string; icon: string }) {
  return (
    <div style={{ background: C.card, borderRadius: 16, padding: '18px 20px', border: '1px solid #E5E7EB', flex: 1, minWidth: 140 }}>
      <div style={{ fontSize: 28, marginBottom: 6 }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-heading)', fontSize: 32, color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontWeight: 600, color: C.charcoal, fontSize: 14, marginTop: 4 }}>{label}</div>
      {sub && <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

// ─── Section heading ──────────────────────────────────────────────────────────
function SectionHeading({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: C.charcoal, letterSpacing: 0.5, marginBottom: 16 }}>{children}</div>;
}

// ─── Main admin page ──────────────────────────────────────────────────────────
export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [pwError, setPwError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'moderation' | 'groups' | 'announcements'>('overview');
  const [search, setSearch] = useState('');
  const [sortCol, setSortCol] = useState<'name' | 'runs' | 'joined'>('joined');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [photos, setPhotos] = useState(pendingPhotos);
  const [groups, setGroups] = useState(groupRunsList);
  const [announcement, setAnnouncement] = useState('');
  const [toast, setToast] = useState('');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  function login() {
    if (pw === 'healthyhospo2025') { setAuthed(true); }
    else { setPwError('Incorrect password. Try again.'); }
  }

  const filteredUsers = adminUsers
    .filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()) || u.city.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      if (sortCol === 'name') return a.name.localeCompare(b.name) * dir;
      if (sortCol === 'runs') return (a.runs - b.runs) * dir;
      return (new Date(a.joined).getTime() - new Date(b.joined).getTime()) * dir;
    });

  function toggleSort(col: typeof sortCol) {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('desc'); }
  }

  function exportCSV() {
    const header = 'Name,Email,Role,City,Runs,Joined,Active';
    const rows = filteredUsers.map(u => `${u.name},${u.email},${u.role},${u.city},${u.runs},${u.joined},${u.active}`);
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'rubbish_runners_users.csv'; a.click();
    showToast('CSV exported! 📥');
  }

  if (!authed) {
    return (
      <div style={{ minHeight: '100dvh', background: C.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ background: C.card, borderRadius: 24, padding: 40, width: '100%', maxWidth: 400, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔒</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 32, color: C.charcoal, letterSpacing: 1 }}>ADMIN PANEL</div>
            <p style={{ color: C.muted, fontSize: 14, marginTop: 8 }}>Rubbish Runners — Staff Only</p>
          </div>
          <input
            type="password"
            placeholder="Enter admin password"
            value={pw}
            onChange={e => { setPw(e.target.value); setPwError(''); }}
            onKeyDown={e => e.key === 'Enter' && login()}
            style={{ width: '100%', padding: '14px 16px', borderRadius: 12, border: `2px solid ${pwError ? C.danger : '#E5E7EB'}`, fontSize: 16, fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box', color: C.charcoal }}
          />
          {pwError && <p style={{ color: C.danger, fontSize: 13, margin: '6px 0 0' }}>{pwError}</p>}
          <button onClick={login} style={{ width: '100%', marginTop: 16, padding: '16px', borderRadius: 999, background: C.primary, border: 'none', color: C.accent, fontFamily: 'var(--font-heading)', fontSize: 20, letterSpacing: 1, cursor: 'pointer' }}>
            ENTER →
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'users', label: '👥 Users' },
    { id: 'moderation', label: '🛡️ Moderation' },
    { id: 'groups', label: '🏃 Groups' },
    { id: 'announcements', label: '📢 Announce' },
  ] as const;

  return (
    <div style={{ minHeight: '100dvh', background: C.bg, fontFamily: 'var(--font-body)' }}>
      {/* Header */}
      <div style={{ background: C.primary, padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 28, color: '#fff', letterSpacing: 1 }}>ADMIN PANEL</div>
          <div style={{ color: C.accent, fontSize: 13, fontWeight: 600 }}>Rubbish Runners · Staff Portal</div>
        </div>
        <button onClick={() => setAuthed(false)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontFamily: 'var(--font-body)' }}>
          Sign Out
        </button>
      </div>

      {/* Tab bar */}
      <div style={{ background: C.card, borderBottom: '1px solid #E5E7EB', padding: '0 32px', display: 'flex', gap: 4, overflowX: 'auto' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            padding: '14px 20px', border: 'none', background: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
            borderBottom: `3px solid ${activeTab === t.id ? C.primary : 'transparent'}`,
            color: activeTab === t.id ? C.primary : C.muted, fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14,
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 32px 60px' }}>

        {/* ── Overview ─────────────────────────────────────── */}
        {activeTab === 'overview' && (
          <div>
            {/* Metric cards */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 40 }}>
              <MetricCard label="Total Users" value={124} sub="+14 this month" icon="👥" color={C.primary} />
              <MetricCard label="Active Users" value={89} sub="72% active (30d)" icon="🔥" color="#7c3aed" />
              <MetricCard label="Total Runs" value={914} sub="All time" icon="🏃" color="#0369a1" />
              <MetricCard label="Total Distance" value="4,831 km" sub="All time" icon="📍" color="#065f46" />
              <MetricCard label="Litter Items" value="11,203" sub="Collected" icon="🌿" color="#b45309" />
              <MetricCard label="Total Weight" value="482 kg" sub="Removed" icon="⚖️" color="#be185d" />
              <MetricCard label="Bags Collected" value={1247} sub="All time" icon="🎒" color="#DC2626" />
              <MetricCard label="New This Month" value={14} sub="March 2026" icon="🆕" color={C.primary} />
            </div>

            {/* Charts row 1 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
              <div style={{ background: C.card, borderRadius: 20, padding: 24, border: '1px solid #E5E7EB' }}>
                <SectionHeading>USER SIGNUPS</SectionHeading>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={signupData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke={C.primary} strokeWidth={3} dot={{ fill: C.accent, strokeWidth: 2, r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: C.card, borderRadius: 20, padding: 24, border: '1px solid #E5E7EB' }}>
                <SectionHeading>MONTHLY RUNS</SectionHeading>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={monthlyRuns}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="runs" fill={C.primary} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Charts row 2 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
              <div style={{ background: C.card, borderRadius: 20, padding: 24, border: '1px solid #E5E7EB' }}>
                <SectionHeading>MONTHLY LITTER ITEMS</SectionHeading>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={monthlyLitter}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="items" fill="#AAFF00" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: C.card, borderRadius: 20, padding: 24, border: '1px solid #E5E7EB' }}>
                <SectionHeading>USERS BY JOB ROLE</SectionHeading>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={roleData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                      {roleData.map((_, i) => <Cell key={i} fill={ROLE_COLORS[i % ROLE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top cities chart */}
            <div style={{ background: C.card, borderRadius: 20, padding: 24, border: '1px solid #E5E7EB' }}>
              <SectionHeading>TOP 10 CITIES BY USER COUNT</SectionHeading>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={cityData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis type="category" dataKey="city" tick={{ fontSize: 12 }} width={80} />
                  <Tooltip />
                  <Bar dataKey="users" fill={C.primary} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── Users ────────────────────────────────────────── */}
        {activeTab === 'users' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
              <SectionHeading>USER MANAGEMENT</SectionHeading>
              <div style={{ display: 'flex', gap: 12 }}>
                <input
                  placeholder="Search users..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{ padding: '10px 16px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none', color: C.charcoal, width: 220 }}
                />
                <button onClick={exportCSV} style={{ padding: '10px 20px', borderRadius: 10, background: C.primary, border: 'none', color: C.accent, fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                  Export CSV
                </button>
              </div>
            </div>

            <div style={{ background: C.card, borderRadius: 16, overflow: 'hidden', border: '1px solid #E5E7EB' }}>
              {/* Table header */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr 1fr 80px', gap: 12, padding: '12px 20px', background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                {[
                  { label: 'Name', col: 'name' as const },
                  { label: 'Email', col: null },
                  { label: 'Role', col: null },
                  { label: 'City', col: null },
                  { label: 'Runs', col: 'runs' as const },
                  { label: 'Joined', col: 'joined' as const },
                  { label: 'Status', col: null },
                ].map(({ label, col }) => (
                  <div key={label} onClick={col ? () => toggleSort(col) : undefined} style={{ fontWeight: 700, fontSize: 12, color: C.muted, textTransform: 'uppercase', letterSpacing: 0.5, cursor: col ? 'pointer' : 'default', display: 'flex', alignItems: 'center', gap: 4 }}>
                    {label}
                    {col && sortCol === col && <span>{sortDir === 'asc' ? '↑' : '↓'}</span>}
                  </div>
                ))}
              </div>
              {filteredUsers.map((u, i) => (
                <div key={u.id} style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr 1fr 80px', gap: 12, padding: '14px 20px', borderBottom: i < filteredUsers.length - 1 ? '1px solid #F3F4F6' : 'none', alignItems: 'center' }}>
                  <div style={{ fontWeight: 600, color: C.charcoal, fontSize: 14 }}>{u.name}</div>
                  <div style={{ color: C.muted, fontSize: 13 }}>{u.email}</div>
                  <div style={{ fontSize: 13, color: C.charcoal }}>{u.role}</div>
                  <div style={{ fontSize: 13, color: C.charcoal }}>{u.city}</div>
                  <div style={{ fontWeight: 700, color: C.primary, fontSize: 14 }}>{u.runs}</div>
                  <div style={{ color: C.muted, fontSize: 13 }}>{new Date(u.joined).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' })}</div>
                  <div>
                    <span style={{ padding: '4px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700, background: u.active ? '#DCFCE7' : '#FEE2E2', color: u.active ? '#166534' : '#991B1B' }}>
                      {u.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              ))}
              {filteredUsers.length === 0 && (
                <div style={{ padding: '40px', textAlign: 'center', color: C.muted }}>No users match your search.</div>
              )}
            </div>
            <p style={{ color: C.muted, fontSize: 13, marginTop: 12 }}>Showing {filteredUsers.length} of {adminUsers.length} users</p>
          </div>
        )}

        {/* ── Moderation ───────────────────────────────────── */}
        {activeTab === 'moderation' && (
          <div>
            <SectionHeading>CONTENT MODERATION</SectionHeading>
            <p style={{ color: C.muted, fontSize: 14, marginBottom: 24 }}>
              {photos.length} photo{photos.length !== 1 ? 's' : ''} pending review
            </p>
            {photos.length === 0 ? (
              <div style={{ background: C.card, borderRadius: 20, padding: 60, textAlign: 'center', border: '1px solid #E5E7EB' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 18 }}>All clear!</div>
                <p style={{ color: C.muted, fontSize: 14, marginTop: 8 }}>No photos pending review.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {photos.map(p => (
                  <div key={p.id} style={{ background: C.card, borderRadius: 20, padding: 20, border: '1px solid #E5E7EB', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    {/* Photo placeholder */}
                    <div style={{ width: 100, height: 100, borderRadius: 12, background: 'linear-gradient(135deg, #1B4332, #2D6A4F)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>
                      {p.img}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 15 }}>{p.user}</div>
                      <div style={{ color: C.muted, fontSize: 12, marginBottom: 8 }}>{new Date(p.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                      <p style={{ color: C.charcoal, fontSize: 14, margin: 0, lineHeight: 1.5 }}>{p.caption}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button onClick={() => { setPhotos(prev => prev.filter(x => x.id !== p.id)); showToast('Photo approved ✅'); }} style={{ padding: '8px 16px', borderRadius: 8, background: '#DCFCE7', border: 'none', color: '#166534', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                        Approve
                      </button>
                      <button onClick={() => { setPhotos(prev => prev.filter(x => x.id !== p.id)); showToast('Photo removed 🗑️'); }} style={{ padding: '8px 16px', borderRadius: 8, background: '#FEE2E2', border: 'none', color: '#991B1B', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Group Runs ───────────────────────────────────── */}
        {activeTab === 'groups' && (
          <div>
            <SectionHeading>GROUP RUNS MANAGEMENT</SectionHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {groups.map(g => (
                <div key={g.id} style={{ background: C.card, borderRadius: 20, padding: 24, border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 16, marginBottom: 4 }}>{g.name}</div>
                    <div style={{ color: C.muted, fontSize: 13 }}>
                      Organiser: <span style={{ color: C.charcoal, fontWeight: 600 }}>{g.organiser}</span> · {g.city}
                    </div>
                    <div style={{ color: C.muted, fontSize: 13, marginTop: 2 }}>
                      {new Date(g.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })} · {g.spots} signed up
                    </div>
                  </div>
                  <button
                    onClick={() => { setGroups(prev => prev.filter(x => x.id !== g.id)); showToast(`"${g.name}" cancelled.`); }}
                    style={{ padding: '10px 20px', borderRadius: 10, background: '#FEE2E2', border: 'none', color: '#991B1B', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)' }}
                  >
                    Cancel Run
                  </button>
                </div>
              ))}
              {groups.length === 0 && (
                <div style={{ background: C.card, borderRadius: 20, padding: 60, textAlign: 'center', border: '1px solid #E5E7EB' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🏁</div>
                  <div style={{ fontWeight: 700, color: C.charcoal, fontSize: 18 }}>No upcoming group runs</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Announcements ────────────────────────────────── */}
        {activeTab === 'announcements' && (
          <div style={{ maxWidth: 640 }}>
            <SectionHeading>SEND ANNOUNCEMENT</SectionHeading>
            <p style={{ color: C.muted, fontSize: 14, marginBottom: 24 }}>Send a push notification + in-app message to all 124 active users.</p>
            <div style={{ background: C.card, borderRadius: 20, padding: 28, border: '1px solid #E5E7EB' }}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontWeight: 700, fontSize: 13, color: C.charcoal, marginBottom: 8 }}>MESSAGE</label>
                <textarea
                  rows={5}
                  placeholder="Write your announcement here... E.g. 'New Spring Challenge launching this weekend! 🌱'"
                  value={announcement}
                  onChange={e => setAnnouncement(e.target.value)}
                  style={{ width: '100%', padding: '14px 16px', borderRadius: 12, border: '1px solid #E5E7EB', fontSize: 15, fontFamily: 'var(--font-body)', resize: 'none', outline: 'none', color: C.charcoal, lineHeight: 1.6, boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  onClick={() => { if (announcement.trim()) { showToast('📢 Announcement sent to 124 users!'); setAnnouncement(''); } }}
                  disabled={!announcement.trim()}
                  style={{ flex: 1, padding: '14px', borderRadius: 12, background: announcement.trim() ? C.primary : '#E5E7EB', border: 'none', color: announcement.trim() ? C.accent : C.muted, fontFamily: 'var(--font-heading)', fontSize: 18, letterSpacing: 1, cursor: announcement.trim() ? 'pointer' : 'default' }}
                >
                  SEND TO ALL USERS
                </button>
                <button
                  onClick={() => { if (announcement.trim()) showToast('Preview sent to your account 📬'); }}
                  style={{ padding: '14px 20px', borderRadius: 12, background: '#F3F4F6', border: 'none', color: C.charcoal, fontWeight: 700, fontSize: 14, cursor: 'pointer', fontFamily: 'var(--font-body)' }}
                >
                  Preview
                </button>
              </div>
            </div>

            <div style={{ marginTop: 32 }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: C.charcoal, letterSpacing: 0.5, marginBottom: 16 }}>RECENT ANNOUNCEMENTS</div>
              {[
                { msg: '🌿 April Challenge: Hit 50km this month and earn the Marathon Month badge!', date: '2026-03-01', sent: 111 },
                { msg: '🎉 Welcome to our 100th member! Community is growing fast.', date: '2026-02-14', sent: 98 },
                { msg: '🧹 Big Bristol Clean-Up Day this Saturday — see Group Runs for details!', date: '2026-02-01', sent: 82 },
              ].map(a => (
                <div key={a.date} style={{ background: C.card, borderRadius: 16, padding: '16px 20px', border: '1px solid #E5E7EB', marginBottom: 12 }}>
                  <p style={{ color: C.charcoal, fontSize: 14, margin: '0 0 8px', lineHeight: 1.5 }}>{a.msg}</p>
                  <div style={{ color: C.muted, fontSize: 12 }}>
                    Sent {new Date(a.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · {a.sent} users
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)', background: C.charcoal, color: '#fff', padding: '12px 24px', borderRadius: 999, fontSize: 14, fontWeight: 600, zIndex: 1000, boxShadow: '0 8px 24px rgba(0,0,0,0.3)', whiteSpace: 'nowrap' }}>
          {toast}
        </div>
      )}
    </div>
  );
}
