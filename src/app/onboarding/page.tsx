'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/contexts/AppContext';

const C = { primary: '#1B4332', accent: '#AAFF00', bg: '#F8F5F0', card: '#fff', charcoal: '#1C1C1E', muted: '#6B7280' };

const ROLES = ['Bartender', 'Chef', 'Server', 'Manager', 'Barista', 'Kitchen Porter', 'Other'];
const PLATFORMS = [
  { name: 'Strava', color: '#FC4C02', connected: true, icon: '🔶' },
  { name: 'Garmin', color: '#007CC3', connected: false, icon: '🔵' },
  { name: 'Nike Run Club', color: '#111', connected: false, icon: '⚫' },
  { name: 'Apple Health', color: '#FF2D55', connected: false, icon: '❤️' },
  { name: 'Manual Entry', color: C.primary, connected: false, icon: '✏️' },
];

function LogoMark() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div style={{
        width: 80, height: 80, borderRadius: 20, background: C.accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40,
        boxShadow: '0 8px 32px rgba(170,255,0,0.4)',
      }}>
        🏃
      </div>
      <div style={{ fontFamily: 'var(--font-heading)', fontSize: 36, color: '#fff', letterSpacing: 2, lineHeight: 1 }}>
        RUBBISH
      </div>
      <div style={{ fontFamily: 'var(--font-heading)', fontSize: 36, color: C.accent, letterSpacing: 2, lineHeight: 1, marginTop: -8 }}>
        RUNNERS
      </div>
    </div>
  );
}

export default function Onboarding() {
  const { login } = useApp();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', role: '', employer: '', city: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [platforms, setPlatforms] = useState(PLATFORMS);
  const [animating, setAnimating] = useState(false);

  function next() {
    if (step === 1) {
      const e: Record<string, string> = {};
      if (!form.name.trim()) e.name = 'Name is required';
      if (!form.role) e.role = 'Please select your role';
      if (!form.employer.trim()) e.employer = 'Venue name is required';
      if (!form.city.trim()) e.city = 'City is required';
      if (Object.keys(e).length) { setErrors(e); return; }
    }
    setAnimating(true);
    setTimeout(() => { setStep(s => s + 1); setAnimating(false); }, 150);
  }

  function togglePlatform(name: string) {
    setPlatforms(prev => prev.map(p => p.name === name ? { ...p, connected: !p.connected } : p));
  }

  function finish() {
    login();
    router.replace('/home');
  }

  const inp = (field: keyof typeof form) => ({
    value: form[field],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm(f => ({ ...f, [field]: e.target.value }));
      setErrors(er => ({ ...er, [field]: '' }));
    },
    style: {
      width: '100%', padding: '14px 16px', borderRadius: 12, border: `2px solid ${errors[field] ? '#ef4444' : '#E5E7EB'}`,
      fontSize: 16, fontFamily: 'var(--font-body)', background: '#fff', outline: 'none',
      color: C.charcoal,
    },
  });

  return (
    <div style={{ minHeight: '100dvh', background: step === 0 ? C.primary : C.bg, display: 'flex', flexDirection: 'column' }}>

      {/* Step 0: Welcome */}
      {step === 0 && (
        <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 32px', gap: 32 }}>
          <LogoMark />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 52, color: '#fff', letterSpacing: 3, lineHeight: 1 }}>
              RUN.<br />COLLECT.<br />CONNECT.
            </div>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, marginTop: 16, fontFamily: 'var(--font-body)', lineHeight: 1.6 }}>
              The app for hospitality workers who pick up litter on their runs. Join thousands making our streets cleaner.
            </p>
          </div>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="press" onClick={next} style={{ width: '100%', padding: '18px', borderRadius: 999, background: C.accent, border: 'none', fontFamily: 'var(--font-heading)', fontSize: 20, letterSpacing: 1, cursor: 'pointer', color: C.charcoal }}>
              GET STARTED
            </button>
            <button className="press" onClick={() => { login(); router.replace('/home'); }} style={{ width: '100%', padding: '16px', borderRadius: 999, background: 'transparent', border: '2px solid rgba(255,255,255,0.3)', color: '#fff', fontFamily: 'var(--font-body)', fontSize: 16, cursor: 'pointer' }}>
              I already have an account
            </button>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, textAlign: 'center' }}>
            For hospitality workers in the UK 🇬🇧
          </p>
        </div>
      )}

      {/* Step 1: Sign Up */}
      {step === 1 && (
        <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: C.primary, padding: '44px 24px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 36, color: '#fff', letterSpacing: 1 }}>CREATE YOUR PROFILE</div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, margin: 0 }}>Tell us a bit about yourself</p>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 24px 100px' }}>

            {/* Avatar picker (mock) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: C.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, border: `3px solid ${C.accent}` }}>
                🏃
              </div>
              <div>
                <div style={{ fontWeight: 600, color: C.charcoal, fontSize: 14 }}>Profile photo</div>
                <button style={{ color: C.primary, fontSize: 14, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', padding: 0, fontWeight: 600 }}>Upload photo →</button>
              </div>
            </div>

            {/* Fields */}
            {[
              { label: 'Full Name', field: 'name' as const, placeholder: 'E.g. Jamie Chen', type: 'text' },
              { label: 'Venue / Employer', field: 'employer' as const, placeholder: 'E.g. The Anchor, Bristol', type: 'text' },
              { label: 'City', field: 'city' as const, placeholder: 'E.g. Bristol', type: 'text' },
            ].map(({ label, field, placeholder, type }) => (
              <div key={field} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontWeight: 600, fontSize: 14, color: C.charcoal, marginBottom: 6 }}>{label}</label>
                <input type={type} placeholder={placeholder} {...inp(field)} />
                {errors[field] && <p style={{ color: '#ef4444', fontSize: 12, margin: '4px 0 0' }}>{errors[field]}</p>}
              </div>
            ))}

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontWeight: 600, fontSize: 14, color: C.charcoal, marginBottom: 6 }}>Job Role</label>
              <select {...inp('role') as React.SelectHTMLAttributes<HTMLSelectElement>} style={{ ...inp('role').style, appearance: 'none' }}>
                <option value="">Select your role...</option>
                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              {errors.role && <p style={{ color: '#ef4444', fontSize: 12, margin: '4px 0 0' }}>{errors.role}</p>}
            </div>
          </div>

          <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '16px 24px 32px', background: C.bg, borderTop: '1px solid #E5E7EB' }}>
            <button className="press" onClick={next} style={{ width: '100%', padding: 18, borderRadius: 999, background: C.primary, border: 'none', color: C.accent, fontFamily: 'var(--font-heading)', fontSize: 20, letterSpacing: 1, cursor: 'pointer' }}>
              CONTINUE →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Connect Fitness */}
      {step === 2 && (
        <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: C.primary, padding: '44px 24px 24px' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 36, color: '#fff', letterSpacing: 1 }}>CONNECT YOUR APPS</div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, margin: '4px 0 0' }}>Sync your runs automatically</p>
          </div>

          <div style={{ flex: 1, padding: '24px 24px 120px' }}>
            <p style={{ color: C.muted, fontSize: 14, marginBottom: 20 }}>Connect your fitness platform to automatically import your runs. You can always add runs manually too.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {platforms.map(p => (
                <button key={p.name} className="press" onClick={() => togglePlatform(p.name)} style={{
                  width: '100%', padding: '16px 20px', borderRadius: 16, border: `2px solid ${p.connected ? C.primary : '#E5E7EB'}`,
                  background: p.connected ? `${C.primary}10` : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{p.icon}</div>
                    <span style={{ fontWeight: 600, color: C.charcoal, fontFamily: 'var(--font-body)', fontSize: 16 }}>{p.name}</span>
                  </div>
                  <div style={{
                    padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-body)',
                    background: p.connected ? C.accent : '#F3F4F6', color: p.connected ? C.charcoal : C.muted,
                  }}>
                    {p.connected ? '✓ Connected' : 'Connect'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '16px 24px 32px', background: C.bg, borderTop: '1px solid #E5E7EB', display: 'flex', gap: 12 }}>
            <button className="press" onClick={finish} style={{ flex: 1, padding: 18, borderRadius: 999, background: C.primary, border: 'none', color: C.accent, fontFamily: 'var(--font-heading)', fontSize: 20, letterSpacing: 1, cursor: 'pointer' }}>
              LET&apos;S GO! 🚀
            </button>
          </div>
          <button onClick={finish} style={{ position: 'fixed', bottom: 98, left: '50%', transform: 'translateX(-50%)', background: 'none', border: 'none', color: C.muted, fontSize: 14, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
            Skip for now
          </button>
        </div>
      )}
    </div>
  );
}
