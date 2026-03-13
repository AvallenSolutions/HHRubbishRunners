'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AppProvider, useApp } from '@/contexts/AppContext';
import LogModal from '@/components/LogModal';

const C = { primary: '#1B4332', accent: '#AAFF00', bg: '#F8F5F0', card: '#fff', charcoal: '#1C1C1E', muted: '#6B7280' };

function BottomNav({ onLogTap }: { onLogTap: () => void }) {
  const path = usePathname();
  const tabs = [
    { href: '/home', label: 'Home', icon: HomeIcon },
    { href: '/runs', label: 'Runs', icon: RunIcon },
    { href: null, label: 'Log', icon: LogIcon, action: true },
    { href: '/leaderboard', label: 'Board', icon: TrophyIcon },
    { href: '/community', label: 'Community', icon: PeopleIcon },
  ];

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430, height: 80,
      background: 'var(--card)', borderTop: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      zIndex: 50, paddingBottom: 'env(safe-area-inset-bottom, 8px)',
    }}>
      {tabs.map(tab => {
        const active = tab.href ? path === tab.href : false;
        if (tab.action) {
          return (
            <button key="log" onClick={onLogTap} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              border: 'none', background: 'none', cursor: 'pointer', padding: 0,
            }}>
              <div className="press" style={{
                width: 56, height: 56, borderRadius: '50%', background: C.primary,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginTop: -20, boxShadow: '0 4px 20px rgba(27,67,50,0.4)',
              }}>
                <tab.icon color={C.accent} />
              </div>
              <span style={{ fontSize: 10, color: C.muted, fontFamily: 'var(--font-body)', fontWeight: 600, marginTop: 2 }}>Log</span>
            </button>
          );
        }
        return (
          <Link key={tab.href} href={tab.href!} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, textDecoration: 'none', padding: '4px 12px' }}>
            <tab.icon color={active ? C.primary : C.muted} />
            <span style={{ fontSize: 10, color: active ? C.primary : C.muted, fontFamily: 'var(--font-body)', fontWeight: active ? 700 : 500 }}>{tab.label}</span>
            {active && <div style={{ width: 4, height: 4, borderRadius: '50%', background: C.accent, marginTop: -2 }} />}
          </Link>
        );
      })}
    </nav>
  );
}

function AppShell({ children }: { children: React.ReactNode }) {
  const { isLogOpen, setIsLogOpen, toast } = useApp();

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--bg)', paddingBottom: 80 }}>
      {/* Status bar */}
      <div style={{ height: 44, background: C.primary }} />

      <main className="tab-content">{children}</main>

      <BottomNav onLogTap={() => setIsLogOpen(true)} />

      {isLogOpen && (
        <>
          <div className="overlay" onClick={() => setIsLogOpen(false)} />
          <LogModal onClose={() => setIsLogOpen(false)} />
        </>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <AppShell>{children}</AppShell>
    </AppProvider>
  );
}

// ─── Icons ────────────────────────────────────────────────────────────────────
function HomeIcon({ color }: { color: string }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 21V12h6v9" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function RunIcon({ color }: { color: string }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="4" r="2" fill={color} /><path d="M10 8.5l-2 3.5H5l2.5 2.5-1 5 4-2.5 4 2.5-1-5L16 12h-3L10 8.5z" fill={color} /><path d="M13 9l3-1M9 14l-3 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" /></svg>;
}
function LogIcon({ color }: { color: string }) {
  return <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2.5" strokeLinecap="round" /></svg>;
}
function TrophyIcon({ color }: { color: string }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M8 21h8M12 17v4M5 3h14v6a7 7 0 01-14 0V3z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 6H3a2 2 0 000 4h2M19 6h2a2 2 0 010 4h-2" stroke={color} strokeWidth="2" strokeLinecap="round" /></svg>;
}
function PeopleIcon({ color }: { color: string }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="3" stroke={color} strokeWidth="2" /><circle cx="16" cy="8" r="2.5" stroke={color} strokeWidth="1.5" /><path d="M3 20c0-4 2.686-6 6-6s6 2 6 6" stroke={color} strokeWidth="2" strokeLinecap="round" /><path d="M16 14c2.5 0 5 1.5 5 5" stroke={color} strokeWidth="1.5" strokeLinecap="round" /></svg>;
}
