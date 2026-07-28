/**
 * DriverApp.jsx — driver mobile app (480px frame).
 * React export of "TR3SLOG Driver App.dc.html" (i18n pack `driver`).
 *
 * Screens: dash · routes · route · stop · scan · confirm · failed · incidents ·
 * profile. Bottom tab bar with 5 tabs; all touch targets ≥ 44px.
 *
 * Product rules kept: proof of delivery requires name + signature (and the
 * received checkbox on pickups), a geofence alone never closes a delivery,
 * scans made offline are queued on the device and labelled as such, stop
 * reordering is locked until the driver unlocks it, and the audit trail is
 * append-only.
 *
 * The photo slots are real file inputs here (the HTML module used a drop-in
 * placeholder component); nothing is uploaded — no backend is connected.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { C, FONT_HEAD, FONT_BODY, LANGS, LANG_STORE, primaryBtn } from './tokens.js';

const TAB_ICONS = {
  dash: 'M4 20V9l8-5 8 5v11|M9 20v-6h6v6',
  routes: 'M6 20V6a3 3 0 016 0v12a3 3 0 006 0V4',
  scan: 'M4 7V4h3M20 7V4h-3M4 17v3h3M20 17v3h-3M7 12h10',
  incidents: 'M12 3l9 16H3zM12 9v5M12 17v.1',
  profile: 'circle:12,8,3.6|M5 20a7 7 0 0114 0'
};

/* Placeholder route — replace with real data when the backend is connected. */
export const STOPS = [
  { name: 'Almacén Bayamón Sur', addr: 'Carr. 167 Km 4.2, Bayamón', type: 'pickup', eta: '09:20', dist: '4.2 mi', state: 'done' },
  { name: 'Farmacia Del Valle', addr: 'Ave. Roosevelt 1204, San Juan', type: 'delivery', eta: '10:05', dist: '7.8 mi', state: 'done' },
  { name: 'E-shop Isla Verde', addr: 'Calle Loíza 88, Carolina', type: 'pickup', eta: '11:15', dist: '3.1 mi', state: 'late' },
  { name: 'Tienda Caguas Centro', addr: 'Calle Betances 88, Caguas', type: 'delivery', eta: '12:40', dist: '11.4 mi', state: 'next' },
  { name: 'Supermercado Trujillo', addr: 'Ave. Campo Rico 45, Trujillo Alto', type: 'delivery', eta: '13:25', dist: '6.0 mi', state: 'pending' }
];

const GPS_VALUE = '18.4655° N, 66.1057° W';
const ROUTE_ID = 'RT-2607-A';
const ERR_BORDER = '#E0A0A0';
const STATE_TONE = { done: C.greenText, next: C.blueDark, late: C.red, pending: C.textMuted, failed: C.red };
const RUNNING_LABELS = { 'En curso': 1, 'In progress': 1, '进行中': 1 };

function Icon({ spec, color, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto' }}>
      {(spec || '').split('|').map((p, i) => {
        if (p.indexOf('circle:') === 0) {
          const [cx, cy, r] = p.slice(7).split(',');
          return <circle key={i} cx={cx} cy={cy} r={r} />;
        }
        return <path key={i} d={p} />;
      })}
    </svg>
  );
}

const eyebrow = { fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 10 };
const labelStyle = { display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 8 };
const field = invalid => ({ width: '100%', padding: '14px 15px', border: `1.5px solid ${invalid ? ERR_BORDER : C.border}`, borderRadius: 11, background: C.bg, fontSize: 15, color: C.navy, outline: 'none', font: 'inherit' });
const panel = { border: `1px solid ${C.border}`, borderRadius: 16, padding: 18, background: C.white };
const panelFlush = { border: `1px solid ${C.border}`, borderRadius: 16, overflow: 'hidden', background: C.white };
const panelHead = { padding: '14px 16px', borderBottom: `1px solid ${C.border}`, fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary };
const rowDivider = { borderTop: `1px solid ${C.divider}` };
const linkBtn = { background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: C.blue, font: 'inherit' };
const bigBtn = { ...primaryBtn, padding: 16, borderRadius: 12, fontSize: 15 };
const outlineBigBtn = { ...bigBtn, background: C.white, border: `1.5px solid ${C.border}`, color: C.navy, padding: 15, fontSize: 14 };

function H1({ children, size = 24, style }) {
  return <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: size, letterSpacing: '-.02em', margin: 0, ...style }}>{children}</h1>;
}

function Pill({ bg, fg, children, style }) {
  return <span style={{ display: 'inline-flex', padding: '5px 11px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: bg, color: fg, whiteSpace: 'nowrap', ...style }}>{children}</span>;
}

function Motif() {
  return (
    <div aria-hidden="true" style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
      <span style={{ width: 22, height: 4, background: C.gold, transform: 'skewX(-24deg)' }} />
      <span style={{ width: 8, height: 4, background: C.blue, transform: 'skewX(-24deg)' }} />
    </div>
  );
}

function PickList({ items, selected, onPick, direction = 'row', flex }) {
  return (
    <div style={{ display: 'flex', flexDirection: direction, gap: 8, flexWrap: direction === 'row' ? 'wrap' : 'nowrap' }}>
      {(items || []).map((l, i) => {
        const on = selected === i;
        return (
          <button key={i} type="button" onClick={() => onPick(i)}
            style={{ flex: flex ? 1 : undefined, textAlign: direction === 'column' ? 'left' : 'center', padding: direction === 'column' ? 14 : '11px 14px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: direction === 'column' ? 11 : 100, background: on ? 'rgba(8,124,240,.08)' : C.white, color: on ? C.blueDark : C.text, fontSize: direction === 'column' ? 14 : 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
            {l}
          </button>
        );
      })}
    </div>
  );
}

/** Photo capture slot. Local preview only — nothing is uploaded. */
function PhotoSlot({ placeholder, height = 170 }) {
  const [url, setUrl] = useState(null);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  return (
    <label style={{ display: 'block', height, borderRadius: 12, overflow: 'hidden', background: C.bg, border: `1.5px dashed ${C.border}`, cursor: 'pointer', position: 'relative' }}>
      <input type="file" accept="image/*" capture="environment" onChange={e => {
        const f = e.target.files && e.target.files[0];
        if (f) setUrl(URL.createObjectURL(f));
      }} style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }} />
      {url
        ? <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        : <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: C.textMuted, textAlign: 'center', padding: 12 }}>{placeholder}</span>}
    </label>
  );
}

function InlineError({ text }) {
  return (
    <div role="alert" style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, fontWeight: 500, color: '#C0392B' }}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.2v.1" /></svg>{text}
    </div>
  );
}

function stampNow() {
  const d = new Date();
  const p = n => (n < 10 ? `0${n}` : `${n}`);
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} · ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export default function DriverApp({ startScreen = 'dash', dict = null, lang: langProp = null }) {
  const [lang, setLang] = useState(langProp || 'es');
  const [screen, setScreen] = useState(startScreen);
  const [available, setAvailable] = useState(true);
  const [offline, setOffline] = useState(false);
  const [queue, setQueue] = useState(3);
  const [routeState, setRouteState] = useState('idle');
  const [reorder, setReorder] = useState(false);
  const [stops, setStops] = useState(() => STOPS.map(s => ({ ...s })));
  const [activeIndex, setActiveIndex] = useState(3);
  const [query, setQuery] = useState('');
  const [routeTab, setRouteTab] = useState(0);

  const [scanCode, setScanCode] = useState('');
  const [scanStatus, setScanStatus] = useState('');
  const [scanned, setScanned] = useState(['TR3S-4587-8821', 'TR3S-4587-8790']);

  const [received, setReceived] = useState(false);
  const [personName, setPersonName] = useState('');
  const [qty, setQty] = useState('3');
  const [condition, setCondition] = useState(0);
  const [sigEmpty, setSigEmpty] = useState(true);
  const [confirmError, setConfirmError] = useState(false);

  const [failReason, setFailReason] = useState(-1);
  const [failNext, setFailNext] = useState(0);
  const [failError, setFailError] = useState(false);

  const [incCat, setIncCat] = useState(-1);
  const [incRef, setIncRef] = useState('');
  const [incDesc, setIncDesc] = useState('');
  const [incSev, setIncSev] = useState(1);
  const [incError, setIncError] = useState(false);

  const [audit, setAudit] = useState([]);
  const [toast, setToast] = useState('');
  const [toastKind, setToastKind] = useState('ok');
  const toastRef = useRef(null);
  const sigRef = useRef(null);
  const drawing = useRef(false);

  const all = dict || (typeof window !== 'undefined' ? window.TR3S_I18N : null) || {};
  const t = all[lang] || all.es || all.en || {};
  const drv = t.drv || {};
  const shell = drv.shell || {};
  const common = drv.common || {};

  useEffect(() => {
    if (langProp) return;
    let saved = null;
    try { saved = window.localStorage.getItem(LANG_STORE); } catch (e) { /* storage unavailable */ }
    const nl = (navigator.language || '').toLowerCase();
    setLang(LANGS.indexOf(saved) >= 0 ? saved : nl.indexOf('zh') === 0 ? 'zh-CN' : nl.indexOf('en') === 0 ? 'en' : 'es');
  }, [langProp]);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => () => clearTimeout(toastRef.current), []);

  const pickLang = useCallback(code => {
    try { window.localStorage.setItem(LANG_STORE, code); } catch (e) { /* storage unavailable */ }
    setLang(code);
  }, []);

  const notify = useCallback((text, kind = 'ok') => {
    setToast(text);
    setToastKind(kind);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(''), 5200);
  }, []);

  const logAudit = useCallback(text => {
    setAudit(prev => [{ t: text, m: `${stampNow()} · ${shell.driver || ''}` }, ...prev]);
  }, [shell.driver]);

  const go = useCallback(next => {
    setScreen(next);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const sigCtx = () => {
    const c = sigRef.current;
    if (!c) return null;
    const ctx = c.getContext('2d');
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = C.navy;
    return ctx;
  };

  const sigPoint = e => {
    const c = sigRef.current;
    const r = c.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (c.width / r.width), y: (e.clientY - r.top) * (c.height / r.height) };
  };

  const clearSig = () => {
    const c = sigRef.current;
    if (c) c.getContext('2d').clearRect(0, 0, c.width, c.height);
    setSigEmpty(true);
  };

  const moveStop = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= stops.length) return;
    const list = stops.slice();
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
    setStops(list);
    logAudit(`${(drv.route || {}).reorder} · ${list[j].name}`);
  };

  const finishStop = (nextState, message) => {
    const list = stops.slice();
    if (list[activeIndex]) list[activeIndex] = { ...list[activeIndex], state: nextState };
    const nextIdx = list.findIndex(s => s.state !== 'done' && s.state !== 'failed');
    if (nextIdx >= 0) list[nextIdx] = { ...list[nextIdx], state: 'next' };
    setStops(list);
    setScreen('route');
    setReceived(false);
    setPersonName('');
    setConfirmError(false);
    setFailError(false);
    setFailReason(-1);
    if (offline) setQueue(q => q + 1);
    clearSig();
    logAudit(`${message} · ${STOPS[activeIndex] ? STOPS[activeIndex].name : ''}`);
    notify(offline ? common.savedOffline : message, offline ? 'warn' : 'ok');
  };

  const verifyScan = () => {
    const raw = (scanCode || '').trim().toUpperCase();
    if (!/^TR3S-\d{4}-\d{4}$/.test(raw)) return setScanStatus('invalid');
    if (scanned.indexOf(raw) >= 0) return setScanStatus('duplicate');
    setScanStatus('ok');
    setScanned(prev => prev.concat([raw]));
    if (offline) {
      setQueue(q => q + 1);
      notify(common.savedOffline, 'warn');
    }
    logAudit(`${(drv.scan || {}).title} · ${raw}`);
  };

  const stopsDone = stops.filter(x => x.state === 'done').length;
  const nextIdx = Math.max(0, stops.findIndex(x => x.state === 'next'));
  const active = stops[activeIndex] || stops[0] || {};
  const isDelivery = active.type === 'delivery';
  const types = (drv.route && drv.route.types) || {};
  const states = (drv.route && drv.route.states) || {};

  const filteredRoutes = useMemo(() => ((drv.routes && drv.routes.items) || []).filter((r, i) => {
    const q = query.trim().toLowerCase();
    const matchQ = !q || `${r.id} ${r.date} ${r.veh}`.toLowerCase().indexOf(q) >= 0;
    const matchTab = routeTab === 0 ? i === 0 : routeTab === 1 ? (i === 1 || i === 2) : i >= 3;
    return matchQ && matchTab;
  }), [drv.routes, query, routeTab]);

  const scanTone = {
    ok: { text: (drv.scan || {}).verified, bg: '#F1FAF5', border: '#C6E6D4', fg: C.greenText },
    invalid: { text: (drv.scan || {}).invalid, bg: '#FDF2F1', border: '#F0C9C4', fg: C.red },
    duplicate: { text: (drv.scan || {}).duplicate, bg: 'rgba(217,154,0,.08)', border: 'rgba(217,154,0,.45)', fg: C.goldText }
  }[scanStatus] || null;

  /* ---------- screens ---------- */

  const dashScreen = () => {
    const d = drv.dash || {};
    const accents = [C.blue, C.blue, C.green, C.gold];
    const counts = [
      stops.filter(x => x.type === 'pickup' && x.state !== 'done' && x.state !== 'failed').length,
      stops.filter(x => x.type === 'delivery' && x.state !== 'done' && x.state !== 'failed').length,
      stopsDone,
      stops.filter(x => x.state === 'late').length
    ];
    const next = stops[nextIdx] || {};
    const running = routeState === 'running';
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <Motif />
          <H1 style={{ marginBottom: 4 }}>{d.title}</H1>
          <div style={{ fontSize: 13, color: C.textSecondary }}>{d.date} · {ROUTE_ID}</div>
        </div>

        <div style={{ borderRadius: 16, padding: '20px 18px', background: C.navy, position: 'relative', overflow: 'hidden' }}>
          <div aria-hidden="true" style={{ position: 'absolute', right: -30, top: 0, bottom: 0, width: 110, background: 'repeating-linear-gradient(102deg,rgba(217,154,0,.2) 0 3px,transparent 3px 20px)', pointerEvents: 'none' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, position: 'relative' }}>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: '#9DB2D4' }}>{d.progress}</span>
            <span style={{ marginLeft: 'auto', fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 13, color: running ? '#8FC6FF' : routeState === 'done' ? '#8FE3B4' : '#9DB2D4' }}>
              {running ? d.started : routeState === 'done' ? d.complete : d.notStarted}
            </span>
          </div>
          <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,.16)', overflow: 'hidden', marginBottom: 8, position: 'relative' }}>
            <div style={{ height: '100%', width: `${Math.round(stopsDone / stops.length * 100)}%`, background: C.gold }} />
          </div>
          <div style={{ fontSize: 12, color: '#9DB2D4', position: 'relative' }}>{stopsDone} / {stops.length} {common.stops}</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 18, position: 'relative' }}>
            <button type="button" style={{ ...primaryBtn, flex: 1, padding: 14 }}
              onClick={() => {
                const next2 = running ? 'paused' : 'running';
                setRouteState(next2);
                logAudit(next2 === 'running' ? d.start : d.pause);
              }}>
              {running ? d.pause : routeState === 'paused' ? d.resume : d.start}
            </button>
            {running && (
              <button type="button" onClick={() => { setRouteState('done'); logAudit(d.complete); notify(d.complete, 'ok'); }}
                style={{ padding: '14px 16px', background: 'rgba(255,255,255,.08)', border: '1.5px solid rgba(255,255,255,.35)', borderRadius: 11, color: C.white, fontSize: 14, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
                {d.complete}
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {(d.kpis || []).map((k, i) => (
            <div key={i} style={{ border: `1px solid ${C.border}`, borderRadius: 14, padding: 16, background: C.white }}>
              <div aria-hidden="true" style={{ width: 22, height: 4, background: accents[i], transform: 'skewX(-24deg)', marginBottom: 10 }} />
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 26, letterSpacing: '-.02em', color: C.navy }}>{counts[i]}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4 }}>{k.l}</div>
            </div>
          ))}
        </div>

        <div>
          <div style={eyebrow}>{d.nextT}</div>
          <button type="button" onClick={() => { setActiveIndex(nextIdx); go('stop'); }}
            style={{ width: '100%', textAlign: 'left', border: `1px solid ${C.border}`, borderRadius: 16, padding: 18, background: C.white, cursor: 'pointer', display: 'flex', gap: 14, alignItems: 'center', font: 'inherit' }}>
            <span style={{ width: 40, height: 40, borderRadius: 11, background: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 14, color: C.navy, flex: '0 0 auto' }}>{nextIdx + 1}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 15 }}>{next.name}</div>
              <div style={{ fontSize: 12, color: C.textSecondary }}>{next.addr}</div>
              <div style={{ fontSize: 12, color: C.blue, fontWeight: 600, marginTop: 4 }}>{types[next.type]} · {common.eta} {next.eta}</div>
            </div>
            <span style={{ color: C.blue, fontSize: 18 }}>→</span>
          </button>
        </div>

        <div>
          <div style={eyebrow}>{d.alertsT}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(d.alerts || []).map((a, i) => (
              <div key={i} style={{ border: '1px solid rgba(217,154,0,.4)', background: 'rgba(217,154,0,.07)', borderRadius: 12, padding: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.goldText }}>{a.t}</div>
                <div style={{ fontSize: 12, color: '#6C5220', marginTop: 3, lineHeight: 1.6 }}>{a.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const routesScreen = () => {
    const r = drv.routes || {};
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <H1>{r.title}</H1>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', border: `1.5px solid ${C.border}`, borderRadius: 11, background: C.bg, cursor: 'text' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth={1.8}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4.5-4.5" /></svg>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder={r.searchPh} style={{ flex: 1, border: 'none', background: 'none', outline: 'none', fontSize: 14, color: C.navy, font: 'inherit' }} />
        </label>
        <PickList items={r.tabs} selected={routeTab} onPick={setRouteTab} flex />
        {filteredRoutes.length === 0 && (
          <div style={{ border: `1px dashed ${C.border}`, borderRadius: 16, padding: '40px 20px', textAlign: 'center', fontSize: 14, color: C.text, background: C.bg }}>{r.empty}</div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filteredRoutes.map((row, i) => {
            const running = !!RUNNING_LABELS[row.st];
            return (
              <button key={i} type="button" onClick={() => go('route')}
                style={{ textAlign: 'left', border: `1px solid ${C.border}`, borderRadius: 16, padding: 18, background: C.white, cursor: 'pointer', font: 'inherit' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <span style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 15 }}>{row.id}</span>
                  <Pill style={{ marginLeft: 'auto' }} bg={running ? 'rgba(8,124,240,.1)' : C.bg} fg={running ? C.blueDark : C.text}>{row.st}</Pill>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 12, color: C.textSecondary }}>
                  <span>{row.date}</span>
                  <span>{row.id === ROUTE_ID ? stops.length : row.stops} {common.stops}</span>
                  <span>{row.id === ROUTE_ID ? '2 h 15 m' : row.dur}</span>
                  <span>{row.veh}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const routeScreen = () => {
    const r = drv.route || {};
    const totals = [
      { l: common.stops, v: String(stops.length) },
      { l: common.distance, v: '32.5 mi' },
      { l: common.duration, v: '2 h 15 m' }
    ];
    const log = audit.length ? audit : [{ t: common.audit, m: `${stampNow()} · ${shell.hub || ''}` }];
    const next = stops[nextIdx] || {};
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <button type="button" onClick={() => go('routes')} style={{ ...linkBtn, alignSelf: 'flex-start' }}>← {common.back}</button>
        <div>
          <H1 style={{ marginBottom: 4 }}>{r.title}</H1>
          <div style={{ fontSize: 13, color: C.textSecondary }}>{ROUTE_ID} · {(drv.dash || {}).date}</div>
        </div>

        <div style={panelFlush}>
          <div style={panelHead}>{r.mapT}</div>
          <div style={{ background: C.bg, padding: 14 }}>
            <svg viewBox="0 0 400 240" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <g stroke={C.border} strokeWidth="1"><path d="M0 60H400M0 120H400M0 180H400M80 0V240M160 0V240M240 0V240M320 0V240" /></g>
              <path d="M40 200C90 180 110 130 170 120" stroke={C.blue} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M170 120C230 108 250 70 320 56" stroke={C.blue} strokeWidth="2.5" fill="none" strokeDasharray="6 7" strokeLinecap="round" />
              <g fill={C.blue}><circle cx="40" cy="200" r="6" /><circle cx="170" cy="120" r="6" /></g>
              <circle cx="320" cy="56" r="6" fill={C.gold} />
              <g fontFamily="Montserrat,sans-serif" fontSize="11" fontWeight="600" fill={C.navy}>
                <text x="34" y="222">{shell.hub}</text>
                <text x="150" y="106">{next.name}</text>
              </g>
            </svg>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1, background: C.border, borderTop: `1px solid ${C.border}` }}>
            {totals.map((x, i) => (
              <div key={i} style={{ background: C.white, padding: 14 }}>
                <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>{x.l}</div>
                <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 16, marginTop: 4 }}>{x.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ ...panel, background: C.bg }}>
          <div style={{ ...eyebrow, marginBottom: 8 }}>{r.instructionsT}</div>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: C.navy }}>{r.instructions}</p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span style={{ ...eyebrow, marginBottom: 0 }}>{common.stops}</span>
            <button type="button" onClick={() => setReorder(v => !v)}
              style={{ marginLeft: 'auto', padding: '8px 12px', border: `1px solid ${reorder ? C.blue : C.border}`, borderRadius: 100, background: reorder ? 'rgba(8,124,240,.08)' : C.white, color: reorder ? C.blueDark : C.text, fontSize: 11, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
              {r.reorder}
            </button>
          </div>
          <div style={{ fontSize: 12, color: reorder ? C.greenText : C.textSecondary, marginBottom: 12 }}>{reorder ? r.reorderOn : r.reorderLocked}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {stops.map((x, i) => (
              <div key={i} style={{ border: `1px solid ${x.state === 'next' ? C.blue : C.border}`, borderRadius: 14, padding: 14, background: x.state === 'next' ? 'rgba(8,124,240,.05)' : C.white, display: 'flex', gap: 12, alignItems: 'center' }}>
                <span style={{ width: 32, height: 32, borderRadius: 9, background: C.white, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 12, flex: '0 0 auto' }}>{i + 1}</span>
                <button type="button" onClick={() => { setActiveIndex(i); go('stop'); }}
                  style={{ flex: 1, minWidth: 0, textAlign: 'left', background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit' }}>
                  <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 14, color: C.navy }}>{x.name}</div>
                  <div style={{ fontSize: 12, color: C.textSecondary }}>{types[x.type]} · {x.eta}</div>
                </button>
                {reorder && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <button type="button" onClick={() => moveStop(i, -1)} aria-label={r.moveUp} style={{ width: 30, height: 26, border: `1px solid ${C.border}`, borderRadius: 7, background: C.white, cursor: 'pointer', fontSize: 11, color: C.navy }}>▲</button>
                    <button type="button" onClick={() => moveStop(i, 1)} aria-label={r.moveDown} style={{ width: 30, height: 26, border: `1px solid ${C.border}`, borderRadius: 7, background: C.white, cursor: 'pointer', fontSize: 11, color: C.navy }}>▼</button>
                  </div>
                )}
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: STATE_TONE[x.state] || C.textMuted }}>{states[x.state] || states.pending}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={panel}>
          <div style={{ ...eyebrow, marginBottom: 12 }}>{common.audit}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {log.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: C.blue, marginTop: 6, flex: '0 0 auto' }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{a.t}</div>
                  <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>{a.m}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const stopScreen = () => {
    const st = drv.stop || {};
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <button type="button" onClick={() => go('route')} style={{ ...linkBtn, alignSelf: 'flex-start' }}>← {common.back}</button>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: C.blue, marginBottom: 6 }}>{types[active.type]} · {common.stops} {activeIndex + 1}</div>
          <H1 size={23} style={{ marginBottom: 6 }}>{active.name}</H1>
          <div style={{ fontSize: 14, color: C.text, lineHeight: 1.6 }}>{active.addr}</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
          <a href="tel:+17875550184" style={{ padding: '13px 8px', border: `1.5px solid ${C.border}`, borderRadius: 11, textAlign: 'center', fontSize: 12, fontWeight: 600, color: C.navy, textDecoration: 'none' }}>{common.call}</a>
          <a href="sms:+17875550184" style={{ padding: '13px 8px', border: `1.5px solid ${C.border}`, borderRadius: 11, textAlign: 'center', fontSize: 12, fontWeight: 600, color: C.navy, textDecoration: 'none' }}>{common.message}</a>
          <button type="button" onClick={() => notify(`${common.navigate} · ${active.addr}`, 'ok')} style={{ ...primaryBtn, padding: '13px 8px', fontSize: 12 }}>{common.navigate}</button>
        </div>
        <div style={{ ...panel, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div style={{ ...eyebrow, marginBottom: 6 }}>{st.pkgT}</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{st.pkg}</div>
          </div>
          <div style={{ borderTop: `1px solid ${C.divider}`, paddingTop: 12 }}>
            <div style={{ ...eyebrow, marginBottom: 6 }}>{st.instructionsT}</div>
            <div style={{ fontSize: 14, lineHeight: 1.7, color: C.text }}>{st.instructions}</div>
          </div>
          <div style={{ borderTop: `1px solid ${C.divider}`, paddingTop: 12, display: 'flex', gap: 20 }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>{common.eta}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{active.eta}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>{common.distance}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{active.dist}</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button type="button" onClick={() => go('confirm')} style={bigBtn}>{isDelivery ? st.completeDelivery : st.completePickup}</button>
          <button type="button" onClick={() => go('scan')} style={outlineBigBtn}>{(drv.nav || {}).scan}</button>
          {isDelivery && (
            <button type="button" onClick={() => go('failed')} style={{ ...outlineBigBtn, border: '1.5px solid rgba(217,154,0,.6)', color: C.goldText }}>{st.failed}</button>
          )}
        </div>
      </div>
    );
  };

  const scanScreen = () => {
    const sc = drv.scan || {};
    const lastSt = ((sc.history || [])[2] || {}).st;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <H1>{sc.title}</H1>
        <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', background: C.navy, height: 230, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '74%', height: '56%', border: '2px solid rgba(255,255,255,.5)', borderRadius: 14, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: C.gold }} />
          </div>
          <div style={{ position: 'absolute', bottom: 14, left: 16, right: 16, fontSize: 12, color: '#C8D6EC', textAlign: 'center' }}>{sc.hint}</div>
        </div>
        <div>
          <label style={labelStyle} htmlFor="scan-code">{sc.manual}</label>
          <div style={{ display: 'flex', gap: 10 }}>
            <input id="scan-code" value={scanCode} onChange={e => { setScanCode(e.target.value); setScanStatus(''); }} placeholder={sc.manualPh}
              style={{ ...field(scanStatus === 'invalid'), flex: 1, fontWeight: 600, letterSpacing: '.05em' }} />
            <button type="button" onClick={verifyScan} style={{ ...primaryBtn, padding: '14px 18px', fontSize: 13, whiteSpace: 'nowrap' }}>{sc.scanBtn}</button>
          </div>
          {scanTone && (
            <div style={{ marginTop: 12, display: 'flex', gap: 10, alignItems: 'flex-start', padding: 14, border: `1px solid ${scanTone.border}`, background: scanTone.bg, borderRadius: 12, fontSize: 13, lineHeight: 1.6, color: scanTone.fg }}>{scanTone.text}</div>
          )}
        </div>
        <div style={panelFlush}>
          <div style={panelHead}>{sc.historyT}</div>
          {(sc.history || []).map((h, i) => {
            const pending = h.st === lastSt;
            return (
              <div key={i} style={{ ...rowDivider, display: 'flex', gap: 12, alignItems: 'center', padding: '14px 16px' }}>
                <span style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13, flex: 1 }}>{h.id}</span>
                <span style={{ fontSize: 12, color: C.textSecondary }}>{h.t}</span>
                <Pill bg={pending ? 'rgba(217,154,0,.14)' : 'rgba(19,122,69,.12)'} fg={pending ? C.goldText : C.greenText}>{h.st}</Pill>
              </div>
            );
          })}
        </div>
        {offline && (
          <div style={{ border: '1px solid rgba(217,154,0,.45)', background: 'rgba(217,154,0,.07)', borderRadius: 14, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.goldText }}>{sc.queueT} · {queue}</div>
            <div style={{ fontSize: 12, color: '#6C5220', marginTop: 4, lineHeight: 1.6 }}>{sc.queueNote}</div>
          </div>
        )}
      </div>
    );
  };

  const confirmScreen = () => {
    const del = drv.delivery || {};
    const pick = drv.pickup || {};
    const st = drv.stop || {};
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <button type="button" onClick={() => go('stop')} style={{ ...linkBtn, alignSelf: 'flex-start' }}>← {common.back}</button>
        <div>
          <H1 size={23} style={{ marginBottom: 6 }}>{isDelivery ? del.title : pick.title}</H1>
          <div style={{ fontSize: 13, color: C.textSecondary }}>{active.name} · {active.addr}</div>
        </div>
        <div style={{ ...panel, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <button type="button" role="checkbox" aria-checked={received} onClick={() => setReceived(v => !v)}
            style={{ display: 'flex', gap: 12, alignItems: 'center', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, border: `1.5px solid ${received ? C.blue : (confirmError && !isDelivery && !received ? ERR_BORDER : C.border)}`, background: received ? C.blue : C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.white, fontSize: 13, flex: '0 0 auto' }}>{received ? '✓' : ''}</span>
            <span style={{ fontSize: 14, fontWeight: 600 }}>{isDelivery ? del.gpsVerified : pick.received}</span>
          </button>

          <div>
            <label style={labelStyle} htmlFor="person">{isDelivery ? del.recipient : pick.senderName}</label>
            <input id="person" value={personName} onChange={e => setPersonName(e.target.value)} placeholder={isDelivery ? del.recipientPh : pick.senderPh}
              style={field(confirmError && !personName.trim())} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={labelStyle} htmlFor="qty">{common.qty}</label>
              <input id="qty" value={qty} onChange={e => setQty(e.target.value)} placeholder="3" style={field(false)} />
            </div>
            <div>
              <div style={{ ...labelStyle, marginBottom: 8 }}>{common.condition}</div>
              <PickList items={common.conditions} selected={condition} onPick={setCondition} />
            </div>
          </div>

          <div>
            <div style={{ ...eyebrow, marginBottom: 8 }}>{common.photo}</div>
            <PhotoSlot placeholder={common.addPhoto} />
          </div>

          <div>
            <div style={{ ...eyebrow, marginBottom: 8 }}>{common.signature}</div>
            <div style={{ border: `1.5px dashed ${confirmError && sigEmpty ? ERR_BORDER : C.border}`, borderRadius: 12, background: C.bg, position: 'relative' }}>
              <canvas ref={sigRef} width={600} height={200}
                onPointerDown={e => {
                  const ctx = sigCtx();
                  if (!ctx) return;
                  drawing.current = true;
                  const p = sigPoint(e);
                  ctx.beginPath();
                  ctx.moveTo(p.x, p.y);
                  if (sigEmpty) setSigEmpty(false);
                }}
                onPointerMove={e => {
                  if (!drawing.current) return;
                  const ctx = sigCtx();
                  if (!ctx) return;
                  const p = sigPoint(e);
                  ctx.lineTo(p.x, p.y);
                  ctx.stroke();
                }}
                onPointerUp={() => { drawing.current = false; }}
                onPointerLeave={() => { drawing.current = false; }}
                style={{ width: '100%', height: 150, display: 'block', borderRadius: 12, cursor: 'crosshair', touchAction: 'none' }} />
              {sigEmpty && (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', fontSize: 13, color: C.textMuted }}>{common.signHere}</div>
              )}
            </div>
            <button type="button" onClick={clearSig} style={{ ...linkBtn, marginTop: 8, fontSize: 12 }}>{common.clear}</button>
          </div>

          <div>
            <label style={labelStyle} htmlFor="notes">{common.notes}</label>
            <textarea id="notes" rows={3} placeholder={common.notesPh} style={{ ...field(false), resize: 'vertical' }} />
          </div>

          <div style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, background: C.bg, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 12, color: C.text }}>
              <Icon spec="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z|circle:12,10,2.4" color={C.blue} size={15} />
              <span>{common.gps} · {GPS_VALUE}</span>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 12, color: C.text }}>
              <Icon spec="circle:12,12,9|M12 7v5l3 2" color={C.blue} size={15} />
              <span>{common.timestamp} · {stampNow()}</span>
            </div>
            {isDelivery && (
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 12, color: C.greenText }}>
                <Icon spec="circle:12,12,9|M8.5 12.5l2.5 2.5 4.5-5" color={C.green} size={15} />
                <span>{del.gpsVerified}</span>
              </div>
            )}
          </div>

          {confirmError && <InlineError text={common.required} />}

          <button type="button" style={bigBtn}
            onClick={() => {
              if (!personName.trim() || sigEmpty || (!isDelivery && !received)) return setConfirmError(true);
              finishStop('done', isDelivery ? del.done : pick.done);
            }}>
            {isDelivery ? st.completeDelivery : st.completePickup}
          </button>
          {isDelivery && (
            <button type="button" onClick={() => notify(`${del.receipt} · ${active.name}`, 'ok')} style={outlineBigBtn}>{del.receiptBtn}</button>
          )}
        </div>
      </div>
    );
  };

  const failedScreen = () => {
    const f = drv.failed || {};
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <button type="button" onClick={() => go('stop')} style={{ ...linkBtn, alignSelf: 'flex-start' }}>← {common.back}</button>
        <div>
          <H1 size={23} style={{ marginBottom: 6 }}>{f.title}</H1>
          <div style={{ fontSize: 13, color: C.textSecondary }}>{active.name} · {active.addr}</div>
        </div>
        <div style={{ ...panel, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div style={eyebrow}>{f.reasonT}</div>
            <PickList items={f.reasons} selected={failReason} onPick={i => { setFailReason(i); setFailError(false); }} direction="column" />
          </div>
          {(failReason === 4 || failReason === 5) && (
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.goldText, marginBottom: 8 }}>{f.photoRequired}</div>
              <PhotoSlot placeholder={common.addPhoto} />
            </div>
          )}
          <div>
            <label style={labelStyle} htmlFor="fail-notes">{common.notes}</label>
            <textarea id="fail-notes" rows={3} placeholder={common.notesPh} style={{ ...field(false), resize: 'vertical' }} />
          </div>
          <div>
            <div style={eyebrow}>{f.nextT}</div>
            <PickList items={f.next} selected={failNext} onPick={setFailNext} flex />
          </div>
          <div style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, background: C.bg, fontSize: 12, color: C.text, lineHeight: 1.8 }}>
            {common.gps} · {GPS_VALUE}<br />{common.timestamp} · {stampNow()}
          </div>
          {failError && <InlineError text={common.required} />}
          <button type="button" style={bigBtn}
            onClick={() => {
              if (failReason < 0) return setFailError(true);
              finishStop('failed', f.done);
            }}>
            {common.submit}
          </button>
        </div>
      </div>
    );
  };

  const incidentsScreen = () => {
    const inc = drv.incident || {};
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <H1>{inc.title}</H1>
        <div style={{ ...panel, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div style={eyebrow}>{inc.catT}</div>
            <PickList items={inc.cats} selected={incCat} onPick={i => { setIncCat(i); setIncError(false); }} />
          </div>
          <div>
            <label style={labelStyle} htmlFor="inc-ref">{inc.refT}</label>
            <input id="inc-ref" value={incRef} onChange={e => setIncRef(e.target.value)} placeholder={inc.refPh} style={field(incError && !incRef.trim())} />
          </div>
          <div>
            <label style={labelStyle} htmlFor="inc-desc">{inc.descT}</label>
            <textarea id="inc-desc" value={incDesc} onChange={e => setIncDesc(e.target.value)} rows={4} placeholder={inc.descPh}
              style={{ ...field(incError && !incDesc.trim()), resize: 'vertical' }} />
          </div>
          <div>
            <div style={eyebrow}>{inc.sevT}</div>
            <PickList items={inc.sev} selected={incSev} onPick={setIncSev} flex />
          </div>
          <div>
            <div style={{ ...eyebrow, marginBottom: 8 }}>{common.photo}</div>
            <PhotoSlot placeholder={common.addPhoto} />
          </div>
          <div style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, background: C.bg, fontSize: 12, color: C.text, lineHeight: 1.8 }}>
            {common.gps} · {GPS_VALUE}<br />{common.timestamp} · {stampNow()}
          </div>
          {incError && <InlineError text={common.required} />}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button type="button" style={bigBtn}
              onClick={() => {
                if (incCat < 0 || !incDesc.trim() || !incRef.trim()) return setIncError(true);
                setIncError(false);
                logAudit(`${inc.title} · ${(inc.cats || [])[incCat]}`);
                setIncDesc('');
                setIncRef('');
                setIncCat(-1);
                notify(inc.done, 'ok');
              }}>
              {inc.submit}
            </button>
            <a href="tel:911" style={{ padding: 15, border: '1.5px solid rgba(192,57,43,.5)', borderRadius: 12, color: C.red, fontSize: 14, fontWeight: 600, textAlign: 'center', textDecoration: 'none' }}>{inc.emergency}</a>
          </div>
        </div>
        <div style={panelFlush}>
          <div style={panelHead}>{inc.openT}</div>
          {(inc.open || []).map((x, i) => (
            <div key={i} style={{ ...rowDivider, padding: 16 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 13 }}>{x.id}</span>
                <Pill style={{ marginLeft: 'auto' }} bg="rgba(217,154,0,.14)" fg={C.goldText}>{x.st}</Pill>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{x.t}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 3 }}>{x.ship} · {x.when} · {x.sev}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const profileScreen = () => {
    const p = drv.profile || {};
    const facts = [
      { l: p.name, v: shell.driver },
      { l: p.phone, v: '+1 787 555 0142' },
      { l: p.email, v: 'e.rivera@tr3slog.com' },
      { l: p.vehicleT, v: shell.vehicle }
    ];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <H1>{p.title}</H1>
        <div style={{ ...panel, display: 'flex', gap: 16, alignItems: 'center' }}>
          <div style={{ width: 120, height: 120, flex: '0 0 auto' }}><PhotoSlot placeholder={common.photo} height={120} /></div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 17 }}>{shell.driver}</div>
            <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 2 }}>{p.id} · DRV-0412</div>
            <div style={{ fontSize: 13, color: C.textSecondary }}>{shell.vehicle}</div>
          </div>
        </div>
        <div style={panel}>
          <div style={{ ...eyebrow, marginBottom: 14 }}>{p.personalT}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {facts.map((f, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, fontSize: 14 }}>
                <span style={{ color: C.textSecondary, flex: '0 0 42%' }}>{f.l}</span>
                <span style={{ fontWeight: 600 }}>{f.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={panelFlush}>
          <div style={panelHead}>{p.docsT}</div>
          {(p.docs || []).map((d, i) => (
            <div key={i} style={{ ...rowDivider, padding: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{d.t}</div>
                <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>{d.n} · {d.exp}</div>
              </div>
              <Pill bg={d.ok ? 'rgba(19,122,69,.12)' : 'rgba(217,154,0,.16)'} fg={d.ok ? C.greenText : C.goldText}>{d.ok ? p.valid : p.expSoon}</Pill>
            </div>
          ))}
        </div>
        <div style={panel}>
          <div style={{ ...eyebrow, marginBottom: 14 }}>{p.trainingT}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(p.training || []).map((x, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 14 }}>
                <span style={{ flex: 1 }}>{x.t}</span>
                <Pill bg={i === 2 ? 'rgba(217,154,0,.16)' : 'rgba(19,122,69,.12)'} fg={i === 2 ? C.goldText : C.greenText}>{x.st}</Pill>
              </div>
            ))}
          </div>
        </div>
        <div style={panel}>
          <div style={{ ...eyebrow, marginBottom: 8 }}>{p.emergencyT}</div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{p.emergency}</div>
        </div>
        <div style={panel}>
          <div style={{ ...eyebrow, marginBottom: 12 }}>{p.langT}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {LANGS.map(code => {
              const on = code === lang;
              return (
                <button key={code} type="button" onClick={() => pickLang(code)}
                  style={{ flex: 1, padding: '13px 6px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 11, background: on ? 'rgba(8,124,240,.08)' : C.white, color: on ? C.blueDark : C.text, fontSize: 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
                  {(all[code] || {}).name || code}
                </button>
              );
            })}
          </div>
        </div>
        <div style={panelFlush}>
          <div style={panelHead}>{p.securityT}</div>
          {(p.security || []).map((s, i) => (
            <button key={i} type="button" style={{ width: '100%', textAlign: 'left', padding: 16, border: 'none', ...rowDivider, background: C.white, cursor: 'pointer', fontSize: 14, fontWeight: 600, color: C.navy, display: 'flex', alignItems: 'center', font: 'inherit' }}>
              <span style={{ flex: 1 }}>{s}</span><span style={{ color: C.blue }}>→</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => notify(shell.signout, 'ok')} style={{ padding: 15, border: 'none', borderRadius: 12, background: C.bg, color: C.navy, fontSize: 14, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>{shell.signout}</button>
      </div>
    );
  };

  const screens = {
    dash: dashScreen, routes: routesScreen, route: routeScreen, stop: stopScreen,
    scan: scanScreen, confirm: confirmScreen, failed: failedScreen,
    incidents: incidentsScreen, profile: profileScreen
  };

  const tabKeys = ['dash', 'routes', 'scan', 'incidents', 'profile'];
  const nestedInDash = ['route', 'stop', 'confirm', 'failed'];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', background: C.bg, fontFamily: FONT_BODY, color: C.navy }}>
      <div style={{ width: '100%', maxWidth: 480, background: C.white, borderLeft: `1px solid ${C.border}`, borderRight: `1px solid ${C.border}`, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <header style={{ position: 'sticky', top: 0, zIndex: 30, background: C.navy, color: C.white, padding: '16px 18px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 15, letterSpacing: '.02em' }}>TR3SLOG</span>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: '#8FA8CC' }}>{shell.app}</span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 3 }}>
              {LANGS.map(code => {
                const on = code === lang;
                return (
                  <button key={code} type="button" onClick={() => pickLang(code)}
                    style={{ padding: '6px 10px', border: `1px solid ${on ? C.white : 'rgba(255,255,255,.3)'}`, borderRadius: 100, background: on ? C.white : 'transparent', color: on ? C.navy : '#C8D6EC', fontSize: 11, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
                    {(all[code] || {}).label || code}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 }}>
            <span style={{ width: 38, height: 38, borderRadius: 11, background: 'rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 13, flex: '0 0 auto' }}>ER</span>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 14 }}>{shell.driver}</div>
              <div style={{ fontSize: 11, color: '#8FA8CC' }}>{shell.vehicle} · {shell.hub}</div>
            </div>
            <button type="button" onClick={() => setAvailable(v => !v)}
              style={{ padding: '9px 13px', border: `1px solid ${available ? C.green : 'rgba(255,255,255,.3)'}`, borderRadius: 100, background: available ? C.green : 'rgba(255,255,255,.1)', color: C.white, fontSize: 11, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', font: 'inherit' }}>
              {available ? shell.online : shell.offline}
            </button>
          </div>
          <button type="button" onClick={() => setOffline(v => !v)}
            style={{ marginTop: 12, width: '100%', display: 'flex', alignItems: 'center', gap: 9, padding: '10px 12px', border: `1px solid ${offline ? 'rgba(217,154,0,.5)' : 'rgba(255,255,255,.18)'}`, borderRadius: 10, background: offline ? 'rgba(217,154,0,.16)' : 'rgba(255,255,255,.08)', color: offline ? '#F0C169' : '#C8D6EC', fontSize: 12, fontWeight: 600, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>
            <Icon size={16} color={offline ? '#F0C169' : '#C8D6EC'}
              spec={offline ? 'M3 3l18 18M8 8a10 10 0 00-4 3M12 20v.1' : 'M5 13a10 10 0 0114 0M8.5 16.5a6 6 0 017 0M12 20v.1'} />
            <span>{offline ? shell.syncOff : shell.syncOn}</span>
          </button>
        </header>

        <main style={{ flex: 1, padding: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {(screens[screen] || dashScreen)()}
        </main>

        <nav style={{ position: 'sticky', bottom: 0, zIndex: 30, background: C.white, borderTop: `1px solid ${C.border}`, display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', padding: '8px 6px 10px' }}>
          {tabKeys.map(k => {
            const on = screen === k || (k === 'dash' && nestedInDash.indexOf(screen) >= 0);
            return (
              <button key={k} type="button" onClick={() => go(k)}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, padding: '9px 2px', minHeight: 48, border: 'none', background: 'none', cursor: 'pointer', color: on ? C.blue : C.textSecondary, borderRadius: 10, font: 'inherit' }}>
                <Icon spec={TAB_ICONS[k]} color={on ? C.blue : C.textSecondary} size={21} />
                <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.02em', textAlign: 'center', lineHeight: 1.25 }}>{(drv.nav || {})[k]}</span>
              </button>
            );
          })}
        </nav>

        {toast && (
          <div role="status" style={{ position: 'fixed', left: '50%', transform: 'translateX(-50%)', bottom: 96, zIndex: 60, width: 'min(440px,92vw)', display: 'flex', gap: 12, alignItems: 'flex-start', background: C.white, border: `1px solid ${C.border}`, borderLeft: `4px solid ${toastKind === 'warn' ? C.gold : C.green}`, borderRadius: 14, padding: '16px 18px', boxShadow: '0 20px 50px rgba(0,27,69,.24)' }}>
            <Icon size={20} color={toastKind === 'warn' ? C.gold : C.green}
              spec={toastKind === 'warn' ? 'M12 3l9 16H3zM12 9v5M12 17v.1' : 'M8.5 12.5l2.5 2.5 4.5-5|circle:12,12,9'} />
            <span style={{ fontSize: 14, lineHeight: 1.6 }}>{toast}</span>
          </div>
        )}
      </div>
    </div>
  );
}
