'use client';
import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Run, LitterItems, totalLitter, litterWeight } from '@/lib/mockData';
import confetti from 'canvas-confetti';

const C = { primary: '#1B4332', accent: '#AAFF00', bg: '#F8F5F0', card: '#fff', charcoal: '#1C1C1E', muted: '#6B7280' };

const LITTER_CATS: { key: keyof LitterItems; label: string; icon: string }[] = [
  { key: 'plasticBottles', label: 'Plastic Bottles', icon: '🧴' },
  { key: 'cans', label: 'Cans & Tins', icon: '🥫' },
  { key: 'foodPackaging', label: 'Food Packaging', icon: '🍔' },
  { key: 'cigaretteEnds', label: 'Cigarette Ends', icon: '🚬' },
  { key: 'glass', label: 'Glass', icon: '🍾' },
  { key: 'generalWaste', label: 'General Waste', icon: '🗑️' },
  { key: 'other', label: 'Other', icon: '📦' },
];

const STRAVA_MOCK = [
  { id: 's1', name: 'Morning Run', date: '13 Mar', distance: 6.4, duration: 37, pace: '5:47 /km' },
  { id: 's2', name: 'Clifton Loop', date: '11 Mar', distance: 8.2, duration: 47, pace: '5:44 /km' },
  { id: 's3', name: 'Easy Jog', date: '10 Mar', distance: 4.1, duration: 24, pace: '5:51 /km' },
];

function Stepper({ value, onChange, min = 0, max = 99 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <button onClick={() => onChange(Math.max(min, value - 1))} style={{ width: 32, height: 32, borderRadius: '50%', border: `1.5px solid #E5E7EB`, background: '#fff', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
      <span style={{ fontWeight: 700, fontSize: 18, minWidth: 32, textAlign: 'center', color: C.charcoal }}>{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))} style={{ width: 32, height: 32, borderRadius: '50%', border: `1.5px solid ${C.primary}`, background: C.primary, cursor: 'pointer', color: C.accent, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
    </div>
  );
}

export default function LogModal({ onClose }: { onClose: () => void }) {
  const { addRun, showToast } = useApp();
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<'strava' | 'manual'>('strava');
  const [selectedStrava, setSelectedStrava] = useState<string | null>(null);
  const [manualForm, setManualForm] = useState({ date: '2026-03-13', startTime: '07:00', distance: '', duration: '', routeName: '' });
  const [littered, setLittered] = useState(true);
  const [bags, setBags] = useState(1);
  const [items, setItems] = useState<LitterItems>({ plasticBottles: 0, cans: 0, foodPackaging: 0, cigaretteEnds: 0, glass: 0, generalWaste: 0, other: 0 });
  const [caption, setCaption] = useState('');
  const [shareToFeed, setShareToFeed] = useState(true);
  const [shareToStrava, setShareToStrava] = useState(false);
  const [success, setSuccess] = useState(false);

  const selectedRun = STRAVA_MOCK.find(r => r.id === selectedStrava);
  const totalItems = totalLitter(items);
  const weight = litterWeight(items);

  function getRun() {
    if (mode === 'strava' && selectedRun) {
      return { distance: selectedRun.distance, duration: selectedRun.duration, routeName: selectedRun.name, source: 'strava' as const };
    }
    return {
      distance: parseFloat(manualForm.distance) || 0,
      duration: parseInt(manualForm.duration) || 0,
      routeName: manualForm.routeName || 'My Run',
      source: 'manual' as const,
    };
  }

  function handleSubmit() {
    const r = getRun();
    const paceStr = r.duration && r.distance ? `${Math.floor((r.duration * 60 / r.distance) / 60)}:${String(Math.round((r.duration * 60 / r.distance) % 60)).padStart(2, '0')} /km` : '0:00 /km';
    const run: Run = {
      id: `run-${Date.now()}`, userId: 'user-1',
      date: manualForm.date, startTime: manualForm.startTime,
      routeName: r.routeName, distanceKm: r.distance, durationMins: r.duration, pace: paceStr,
      littered, litterItems: items, bagsCollected: littered ? bags : 0,
      estimatedWeightKg: littered ? weight : 0, photos: [],
      source: r.source, caption, likes: 0, liked: false,
    };
    addRun(run);
    setSuccess(true);
    confetti({ particleCount: 180, spread: 90, origin: { y: 0.6 }, colors: ['#1B4332', '#AAFF00', '#F8F5F0', '#ffffff'] });
    setTimeout(() => { onClose(); showToast('Run logged! Keep it up 🎉'); }, 2200);
  }

  if (success) {
    return (
      <div className="slide-up" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, height: '60vh', background: C.primary, borderRadius: '24px 24px 0 0', zIndex: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
        <div className="bounce-in" style={{ fontSize: 72 }}>🎉</div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 44, color: C.accent, letterSpacing: 2, textAlign: 'center' }}>RUN LOGGED!</div>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, textAlign: 'center', maxWidth: 260, lineHeight: 1.5 }}>
          {littered ? `You collected ${totalItems} items${weight > 0 ? ` (≈${weight}kg)` : ''}. Brilliant work! 🌿` : 'Every kilometre counts. Keep it going!'}
        </p>
      </div>
    );
  }

  return (
    <div className="slide-up" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, height: '92dvh', background: C.bg, borderRadius: '24px 24px 0 0', zIndex: 200, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: C.card }}>
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 24, color: C.charcoal, letterSpacing: 1 }}>LOG ACTIVITY</div>
          <div style={{ color: C.muted, fontSize: 12 }}>Step {step + 1} of 3</div>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, color: C.muted }}>✕</button>
      </div>

      {/* Progress */}
      <div style={{ height: 3, background: '#E5E7EB' }}>
        <div style={{ height: '100%', background: C.accent, width: `${((step + 1) / 3) * 100}%`, transition: 'width 0.3s ease' }} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>

        {/* Step 0: Run Details */}
        {step === 0 && (
          <div className="fade-in">
            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              {(['strava', 'manual'] as const).map(m => (
                <button key={m} onClick={() => setMode(m)} style={{
                  flex: 1, padding: '12px', borderRadius: 12, border: `2px solid ${mode === m ? C.primary : '#E5E7EB'}`,
                  background: mode === m ? `${C.primary}10` : '#fff', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, color: mode === m ? C.primary : C.muted,
                }}>
                  {m === 'strava' ? '🔶 Import from Strava' : '✏️ Log Manually'}
                </button>
              ))}
            </div>

            {mode === 'strava' ? (
              <div>
                <p style={{ color: C.muted, fontSize: 13, marginBottom: 12 }}>Recent Strava activities:</p>
                {STRAVA_MOCK.map(s => (
                  <button key={s.id} onClick={() => setSelectedStrava(s.id)} style={{
                    width: '100%', padding: '14px 16px', borderRadius: 14, border: `2px solid ${selectedStrava === s.id ? C.primary : '#E5E7EB'}`,
                    background: selectedStrava === s.id ? `${C.primary}10` : '#fff', marginBottom: 10, cursor: 'pointer', textAlign: 'left',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <div>
                      <div style={{ fontWeight: 700, color: C.charcoal, fontFamily: 'var(--font-body)' }}>{s.name}</div>
                      <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>{s.date} · {s.pace}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, color: C.primary, fontFamily: 'var(--font-body)' }}>{s.distance} km</div>
                      <div style={{ color: C.muted, fontSize: 12 }}>{s.duration} min</div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { label: 'Route Name', key: 'routeName', type: 'text', placeholder: 'E.g. Clifton Village Loop' },
                  { label: 'Date', key: 'date', type: 'date', placeholder: '' },
                  { label: 'Start Time', key: 'startTime', type: 'time', placeholder: '' },
                  { label: 'Distance (km)', key: 'distance', type: 'number', placeholder: 'E.g. 8.5' },
                  { label: 'Duration (minutes)', key: 'duration', type: 'number', placeholder: 'E.g. 48' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: C.charcoal, marginBottom: 6 }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} value={(manualForm as Record<string, string>)[f.key]} onChange={e => setManualForm(fm => ({ ...fm, [f.key]: e.target.value }))}
                      style={{ width: '100%', padding: '13px 16px', borderRadius: 12, border: '2px solid #E5E7EB', fontSize: 16, fontFamily: 'var(--font-body)', background: '#fff', outline: 'none', color: C.charcoal }} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 1: Litter */}
        {step === 1 && (
          <div className="fade-in">
            <p style={{ fontWeight: 700, fontSize: 16, color: C.charcoal, marginBottom: 16 }}>Did you collect litter on this run?</p>
            <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
              {[true, false].map(v => (
                <button key={String(v)} onClick={() => setLittered(v)} style={{
                  flex: 1, padding: '14px', borderRadius: 12, border: `2px solid ${littered === v ? C.primary : '#E5E7EB'}`,
                  background: littered === v ? C.primary : '#fff', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 16,
                  color: littered === v ? C.accent : C.muted,
                }}>
                  {v ? 'Yes! 🌿' : 'Not this time'}
                </button>
              ))}
            </div>

            {littered && (
              <>
                <div style={{ background: '#fff', borderRadius: 16, padding: '16px', marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontWeight: 600, color: C.charcoal }}>Total Bags Collected</span>
                    <Stepper value={bags} onChange={setBags} max={20} />
                  </div>
                </div>

                <div style={{ background: '#fff', borderRadius: 16, padding: '16px', marginBottom: 16 }}>
                  <p style={{ fontWeight: 600, color: C.charcoal, marginBottom: 12, margin: '0 0 12px' }}>Item Breakdown</p>
                  {LITTER_CATS.map(cat => (
                    <div key={cat.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid #F3F4F6', marginTop: 8 }}>
                      <span style={{ color: C.charcoal, fontSize: 14 }}>{cat.icon} {cat.label}</span>
                      <Stepper value={items[cat.key]} onChange={v => setItems(i => ({ ...i, [cat.key]: v }))} />
                    </div>
                  ))}
                </div>

                {totalItems > 0 && (
                  <div style={{ background: `${C.primary}10`, borderRadius: 12, padding: '12px 16px', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: C.primary, fontWeight: 600 }}>Total: {totalItems} items</span>
                    <span style={{ color: C.primary, fontWeight: 600 }}>≈{weight}kg</span>
                  </div>
                )}

                <div style={{ marginTop: 16 }}>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: C.charcoal, marginBottom: 6 }}>Notes / Caption</label>
                  <textarea value={caption} onChange={e => setCaption(e.target.value)} placeholder="Tell the community about your run..."
                    style={{ width: '100%', padding: '13px 16px', borderRadius: 12, border: '2px solid #E5E7EB', fontSize: 15, fontFamily: 'var(--font-body)', background: '#fff', outline: 'none', color: C.charcoal, resize: 'none', height: 100 }} />
                </div>
              </>
            )}
          </div>
        )}

        {/* Step 2: Share */}
        {step === 2 && (
          <div className="fade-in">
            <p style={{ fontWeight: 700, fontSize: 16, color: C.charcoal, marginBottom: 16 }}>Activity Preview</p>
            {/* Summary card */}
            <div style={{ background: C.primary, borderRadius: 20, padding: 20, marginBottom: 24, color: '#fff' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, letterSpacing: 1, color: C.accent, marginBottom: 8 }}>
                {mode === 'strava' && selectedRun ? selectedRun.name : (manualForm.routeName || 'My Run')}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { label: 'Distance', value: mode === 'strava' && selectedRun ? `${selectedRun.distance} km` : `${manualForm.distance || 0} km` },
                  { label: 'Duration', value: mode === 'strava' && selectedRun ? `${selectedRun.duration} min` : `${manualForm.duration || 0} min` },
                  { label: 'Items Collected', value: littered ? `${totalItems}` : '—' },
                  { label: 'Bags Filled', value: littered ? `${bags}` : '—' },
                ].map(s => (
                  <div key={s.label} style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '10px 14px' }}>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginBottom: 2 }}>{s.label}</div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: '#fff' }}>{s.value}</div>
                  </div>
                ))}
              </div>
              {caption && <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 12, lineHeight: 1.5 }}>&ldquo;{caption}&rdquo;</p>}
            </div>

            {/* Share toggles */}
            {[
              { label: 'Share to Community Feed', sub: 'Your run will appear in the activity feed', val: shareToFeed, set: setShareToFeed },
              { label: 'Post to Strava', sub: 'Cross-post a summary to your Strava account', val: shareToStrava, set: setShareToStrava },
            ].map(t => (
              <div key={t.label} onClick={() => t.set(!t.val)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: '#fff', borderRadius: 14, marginBottom: 12, cursor: 'pointer' }}>
                <div>
                  <div style={{ fontWeight: 600, color: C.charcoal, fontSize: 15 }}>{t.label}</div>
                  <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>{t.sub}</div>
                </div>
                <div style={{ width: 48, height: 28, borderRadius: 14, background: t.val ? C.primary : '#E5E7EB', position: 'relative', transition: 'background 0.2s' }}>
                  <div style={{ position: 'absolute', top: 3, left: t.val ? 22 : 3, width: 22, height: 22, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer buttons */}
      <div style={{ padding: '16px 24px 28px', background: C.card, borderTop: '1px solid var(--border)', display: 'flex', gap: 12 }}>
        {step > 0 && (
          <button className="press" onClick={() => setStep(s => s - 1)} style={{ flex: 1, padding: 16, borderRadius: 999, border: `2px solid #E5E7EB`, background: '#fff', cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 16, color: C.charcoal }}>
            Back
          </button>
        )}
        <button className="press" onClick={() => step < 2 ? setStep(s => s + 1) : handleSubmit()} style={{ flex: 2, padding: 16, borderRadius: 999, border: 'none', background: C.primary, cursor: 'pointer', fontFamily: 'var(--font-heading)', fontSize: 20, letterSpacing: 1, color: C.accent }}>
          {step === 2 ? 'LOG IT! 🎉' : 'CONTINUE →'}
        </button>
      </div>
    </div>
  );
}
