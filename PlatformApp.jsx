/**
 * PlatformApp.jsx — customer portal + operations console with auth.
 * React export of "TR3SLOG App.dc.html" (i18n pack `app`, plus `trk` for the
 * shipment timeline).
 *
 * Screens: signin · signup · reset · dash · shipments · detail · create ·
 * payments · addresses · support · ops · dispatch. The role switch toggles
 * between the customer portal and the operations console; each has its own
 * sidebar and primary action.
 *
 * Product rules kept: sign-up requires matching passwords and accepted terms,
 * discrepancies and incidents move a shipment to the incident status rather
 * than closing it, refunds/credits are not issued from here, and the customer
 * never sees the fleet. Every figure is a placeholder — no backend.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { C, FONT_HEAD, FONT_BODY, LANGS, LANG_STORE, card, sectionTitle, primaryBtn, outlineBtn } from './tokens.js';
import { NavIcon, Motif } from './blocks.jsx';

export const NAV_ICONS = {
  dashboard: 'M4 13h7V4H4zM13 20h7v-9h-7zM4 20h7v-4H4zM13 8h7V4h-7z',
  shipments: 'M3 7l9-4 9 4v10l-9 4-9-4V7z|M3 7l9 4 9-4',
  create: 'M12 5v14M5 12h14',
  payments: 'M3 7h18v10H3zM3 11h18',
  addresses: 'M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z|circle:12,10,2.6',
  support: 'M21 12a9 9 0 11-3.2-6.9|M8 20l-4 2 1-4',
  ops: 'M4 19V5M4 19h16M8 15l3-4 3 3 4-6',
  dispatch: 'M2 16V7h11v9M13 10h4l3 3v3|circle:6,17.5,1.8|circle:17,17.5,1.8',
  drivers: 'circle:12,8,3.6|M5 20a7 7 0 0114 0',
  incidents: 'M12 3l9 16H3zM12 9v5M12 17v.1'
};

const NAV_KEYS_CUSTOMER = ['dashboard', 'shipments', 'create', 'payments', 'addresses', 'support'];
const NAV_KEYS_ADMIN = ['ops', 'dispatch', 'drivers', 'incidents'];
const NAV_SCREEN = {
  dashboard: 'dash', shipments: 'shipments', create: 'create', payments: 'payments',
  addresses: 'addresses', support: 'support', ops: 'ops', dispatch: 'dispatch',
  drivers: 'ops', incidents: 'ops'
};

const ERR_BORDER = '#E0A0A0';
const TIMELINE_CURRENT = 3;

const STATUS_TONE = i => i >= 9 ? { bg: 'rgba(192,57,43,.1)', fg: C.red }
  : i === 8 ? { bg: 'rgba(19,122,69,.12)', fg: C.greenText }
  : i === 7 ? { bg: 'rgba(217,154,0,.16)', fg: C.goldText }
  : i >= 4 ? { bg: 'rgba(8,124,240,.1)', fg: C.blueDark }
  : { bg: C.bg, fg: C.text };

const eyebrow = { fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 10 };
const labelStyle = { display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 8 };
const field = invalid => ({ width: '100%', padding: '14px 15px', border: `1.5px solid ${invalid ? ERR_BORDER : C.border}`, borderRadius: 11, background: C.bg, fontSize: 15, color: C.navy, outline: 'none', font: 'inherit' });
const panelHead = { ...sectionTitle, padding: '18px 22px', borderBottom: `1px solid ${C.border}` };
const rowDivider = { borderTop: `1px solid ${C.divider}` };
const linkBtn = { background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: C.blue, font: 'inherit' };
const colHead = { display: 'grid', gap: 12, padding: '12px 22px', fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary };

function H1({ children, style }) {
  return <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 30, letterSpacing: '-.02em', margin: 0, ...style }}>{children}</h1>;
}

function Pill({ tone, children, style }) {
  return <span style={{ display: 'inline-flex', padding: '5px 11px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: tone.bg, color: tone.fg, whiteSpace: 'nowrap', ...style }}>{children}</span>;
}

function CheckBox({ on, onClick, label, invalid }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} onClick={onClick}
      style={{ display: 'flex', gap: 12, alignItems: 'center', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>
      <span style={{ width: 22, height: 22, borderRadius: 6, border: `1.5px solid ${on ? C.blue : invalid ? ERR_BORDER : C.border}`, background: on ? C.blue : C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto', color: C.white, fontSize: 13 }}>{on ? '✓' : ''}</span>
      <span style={{ fontSize: 14, color: C.text }}>{label}</span>
    </button>
  );
}

function InlineError({ text }) {
  return (
    <div role="alert" style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, fontWeight: 500, color: '#C0392B' }}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.2v.1" /></svg>{text}
    </div>
  );
}

function SuccessNote({ text }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: 16, border: '1px solid #C6E6D4', background: '#F1FAF5', borderRadius: 12, fontSize: 14, lineHeight: 1.6, color: C.greenText }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth={1.9} style={{ flex: '0 0 auto' }}><circle cx="12" cy="12" r="9" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></svg>{text}
    </div>
  );
}

/** Proof-of-delivery photo. Local preview only — nothing is uploaded. */
function PhotoSlot({ placeholder, height = 180 }) {
  const [url, setUrl] = useState(null);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  return (
    <label style={{ display: 'block', height, borderRadius: 12, overflow: 'hidden', background: C.bg, border: `1.5px dashed ${C.border}`, cursor: 'pointer', position: 'relative' }}>
      <input type="file" accept="image/*" onChange={e => {
        const f = e.target.files && e.target.files[0];
        if (f) setUrl(URL.createObjectURL(f));
      }} style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }} />
      {url
        ? <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        : <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: C.textMuted, textAlign: 'center', padding: 12 }}>{placeholder}</span>}
    </label>
  );
}

export default function PlatformApp({ startScreen = 'signin', dict = null, lang: langProp = null }) {
  const [lang, setLang] = useState(langProp || 'es');
  const [screen, setScreen] = useState(startScreen);
  const [role, setRole] = useState('customer');
  const [activeKey, setActiveKey] = useState('dashboard');

  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [pass2, setPass2] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [remember, setRemember] = useState(true);
  const [terms, setTerms] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(0);
  const [detailIndex, setDetailIndex] = useState(0);
  const [createStep, setCreateStep] = useState(0);
  const [createDone, setCreateDone] = useState(false);
  const [appMenuOpen, setAppMenuOpen] = useState(false);
  const [rowOverrides, setRowOverrides] = useState({});
  const [modal, setModal] = useState(null);
  const [modalRow, setModalRow] = useState(0);
  const [modalChoice, setModalChoice] = useState(0);
  const [primaryAddress, setPrimaryAddress] = useState(null);
  const [supSubject, setSupSubject] = useState('');
  const [supMsg, setSupMsg] = useState('');
  const [supError, setSupError] = useState(false);
  const [toast, setToast] = useState('');
  const toastRef = useRef(null);

  const all = dict || (typeof window !== 'undefined' ? window.TR3S_I18N : null) || {};
  const t = all[lang] || all.es || all.en || {};
  const app = t.app || {};
  const auth = app.auth || {};
  const shell = app.shell || {};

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
    setAuthError('');
  }, []);

  const showToast = useCallback(text => {
    setToast(text);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(''), 5000);
  }, []);

  const go = useCallback(next => {
    setScreen(next);
    setCreateDone(false);
    setAppMenuOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const admin = role === 'admin';
  const isAuth = screen === 'signin' || screen === 'signup' || screen === 'reset';

  const rows = useMemo(() => (app.rows || []).map((r, i) => {
    const o = rowOverrides[i] || {};
    return {
      id: r.id, client: r.client, route: r.route, svc: r.svc, eta: r.eta,
      status: o.status != null ? o.status : r.status,
      driver: o.driver != null ? o.driver : r.driver
    };
  }), [app.rows, rowOverrides]);

  const decorate = (r, i) => {
    const tone = STATUS_TONE(r.status);
    const disp = app.disp || {};
    return {
      ...r,
      statusLabel: (disp.statuses || [])[r.status],
      bg: tone.bg, fg: tone.fg,
      driverLabel: r.driver || disp.unassigned,
      driverFg: r.driver ? C.text : C.textMuted,
      open: () => { setDetailIndex(i); go('detail'); },
      openAssign: () => { setModal('driver'); setModalRow(i); setModalChoice(0); },
      openStatus: () => { setModal('status'); setModalRow(i); setModalChoice(r.status); },
      openIncident: () => { setModal('incident'); setModalRow(i); setModalChoice(0); }
    };
  };

  const applyModal = () => {
    const disp = app.disp || {};
    const next = { ...rowOverrides };
    const cur = { ...(next[modalRow] || {}) };
    if (modal === 'driver') {
      cur.driver = ((app.drivers || [])[modalChoice] || {}).n || '';
      next[modalRow] = cur;
      setRowOverrides(next);
      showToast(disp.assigned);
    } else if (modal === 'status') {
      cur.status = modalChoice;
      next[modalRow] = cur;
      setRowOverrides(next);
      showToast(disp.saved);
    } else {
      /* An incident never closes a shipment — it moves it to the incident status. */
      cur.status = 9;
      next[modalRow] = cur;
      setRowOverrides(next);
      showToast(disp.incidentSaved);
    }
    setModal(null);
  };

  const submitAuth = () => {
    if (!/\S+@\S+\.\S+/.test(email)) { setAuthSuccess(''); return setAuthError(auth.errEmail); }
    if (screen === 'reset') { setAuthError(''); return setAuthSuccess(auth.resetSent); }
    if (pass.length < 8) { setAuthSuccess(''); return setAuthError(auth.errPass); }
    if (screen === 'signup') {
      if (pass !== pass2) { setAuthSuccess(''); return setAuthError(auth.errMatch); }
      if (!terms) { setAuthSuccess(''); return setAuthError(auth.errTerms); }
    }
    setAuthError('');
    setAuthSuccess('');
    setRole('customer');
    setActiveKey('dashboard');
    setScreen('dash');
  };

  const createFieldsFor = step => {
    const f = (app.create || {}).f || {};
    if (step === 0 || step === 1) return [
      { label: f.name, ph: f.name, span: 1 }, { label: f.company, ph: f.company, span: 1 },
      { label: f.address, ph: f.address, span: 2 }, { label: f.city, ph: f.city, span: 1 },
      { label: f.zip, ph: f.zip, span: 1 }, { label: f.phone, ph: f.phone, span: 1 },
      { label: f.email, ph: f.email, span: 1 }
    ];
    if (step === 2) return [
      { label: f.pieces, ph: f.pieces, span: 1 }, { label: f.weight, ph: f.weight, span: 1 },
      { label: f.dims, ph: f.dims, span: 1 }, { label: f.declared, ph: f.declared, span: 1 },
      { label: f.contents, ph: f.contents, span: 2 }
    ];
    if (step === 3) return [
      { label: f.service, ph: f.service, span: 1 }, { label: f.date, ph: f.date, span: 1 },
      { label: f.window, ph: f.window, span: 1 }, { label: f.notes, ph: f.notes, span: 2 }
    ];
    return [{ label: f.payment, ph: f.card, span: 1 }, { label: f.invoiceMe, ph: f.invoiceMe, span: 1 }];
  };

  const langChips = (variant = 'pill') => LANGS.map(code => {
    const on = code === lang;
    return (
      <button key={code} type="button" onClick={() => pickLang(code)}
        style={{ flex: variant === 'block' ? 1 : undefined, padding: variant === 'block' ? '9px 0' : '8px 13px', border: `1px solid ${on ? C.navy : C.border}`, borderRadius: variant === 'block' ? 9 : 100, background: on ? C.navy : C.white, color: on ? C.white : C.text, fontSize: 12, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
        {(all[code] || {}).label || code}
      </button>
    );
  });

  /* ---------- auth ---------- */

  const authScreen = () => {
    const emailField = { label: auth.email, ph: auth.emailPh, type: 'email', value: email, set: setEmail, invalid: authError === auth.errEmail };
    const passField = { label: auth.password, ph: auth.passwordPh, type: 'password', value: pass, set: setPass, invalid: authError === auth.errPass };
    const fields = screen === 'reset' ? [emailField]
      : screen === 'signup' ? [
        { label: auth.name, ph: auth.namePh, type: 'text', value: name, set: setName },
        { label: auth.company, ph: auth.companyPh, type: 'text', value: '', set: null },
        emailField,
        { label: auth.phone, ph: auth.phonePh, type: 'tel', value: phone, set: setPhone },
        passField,
        { label: auth.confirm, ph: auth.passwordPh, type: 'password', value: pass2, set: setPass2, invalid: authError === auth.errMatch }
      ]
      : [emailField, passField];

    return (
      <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1.05fr .95fr' }}>
        <div style={{ background: C.navy, padding: 56, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'repeating-linear-gradient(102deg,rgba(217,154,0,.14) 0 2px,transparent 2px 44px)', pointerEvents: 'none' }} />
          <span style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 22, color: C.white, alignSelf: 'flex-start', letterSpacing: '.02em' }}>TR3SLOG</span>
          <div style={{ marginTop: 'auto', position: 'relative' }}>
            <h2 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 34, lineHeight: 1.2, color: C.white, margin: '0 0 14px', maxWidth: 420, textWrap: 'balance' }}>{(t.home || {}).title}</h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: '#C8D6EC', margin: 0, maxWidth: 420 }}>{(t.foot || {}).tagline}</p>
          </div>
        </div>
        <div style={{ background: C.white, padding: '56px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ width: '100%', maxWidth: 420, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 32 }}>{langChips()}</div>
            <H1 style={{ marginBottom: 10 }}>{screen === 'signup' ? auth.signupT : screen === 'reset' ? auth.resetT : auth.signinT}</H1>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: C.text, margin: '0 0 28px' }}>{screen === 'signup' ? auth.signupSub : screen === 'reset' ? auth.resetSub : auth.signinSub}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {fields.map((f, i) => (
                <label key={i}>
                  <span style={labelStyle}>{f.label}</span>
                  <input type={f.type} value={f.value} placeholder={f.ph} onChange={e => f.set && f.set(e.target.value)} style={{ ...field(f.invalid), padding: 15 }} />
                </label>
              ))}

              {screen === 'signup' && (
                <CheckBox on={terms} invalid={authError === auth.errTerms} label={auth.terms} onClick={() => setTerms(v => !v)} />
              )}

              {screen === 'signin' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <CheckBox on={remember} label={auth.remember} onClick={() => setRemember(v => !v)} />
                  <button type="button" onClick={() => go('reset')} style={{ ...linkBtn, marginLeft: 'auto', fontSize: 14 }}>{auth.forgot}</button>
                </div>
              )}

              {authError && <InlineError text={authError} />}
              {authSuccess && <SuccessNote text={authSuccess} />}

              <button type="button" onClick={submitAuth} style={{ ...primaryBtn, padding: 16 }}>
                {screen === 'signup' ? auth.signupBtn : screen === 'reset' ? auth.resetBtn : auth.signinBtn}
              </button>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, color: C.text }}>
                <span>{screen === 'signin' ? auth.noAccount : auth.haveAccount}</span>
                <button type="button" onClick={() => go(screen === 'signin' ? 'signup' : 'signin')} style={{ ...linkBtn, fontSize: 14 }}>
                  {screen === 'signin' ? auth.createLink : auth.signinLink}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* ---------- app screens ---------- */

  const dashScreen = () => {
    const d = app.dash || {};
    const shipCols = ((app.ship || {}).cols) || [];
    const cols = '1.2fr 1.2fr 1fr .7fr';
    const quickTargets = ['create', 'create', 'shipments', 'dash'];
    return (
      <div>
        <Motif />
        <div style={{ fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>{d.greeting}, {name.trim() || 'Lourdes'}</div>
        <H1 style={{ marginBottom: 24 }}>{d.title}</H1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 16, marginBottom: 22 }}>
          {(d.kpis || []).map((k, i) => (
            <div key={i} style={{ ...card, padding: 22 }}>
              <div style={eyebrow}>{k.l}</div>
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 34, letterSpacing: '-.03em', color: C.navy }}>{k.v}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.divider}` }}>{k.n}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.45fr .55fr', gap: 16, alignItems: 'start' }}>
          <div style={card}>
            <div style={{ padding: '18px 22px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ ...sectionTitle, fontSize: 14 }}>{d.activeT}</span>
              <button type="button" style={{ ...linkBtn, marginLeft: 'auto' }} onClick={() => { setActiveKey('shipments'); go('shipments'); }}>{d.seeAll}</button>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <div style={{ minWidth: 600 }}>
                <div style={{ ...colHead, gridTemplateColumns: cols }}>
                  <span>{shipCols[0]}</span><span>{shipCols[1]}</span><span>{shipCols[3]}</span><span>{shipCols[4]}</span>
                </div>
                {rows.slice(0, 5).map((r, i) => {
                  const dr = decorate(r, i);
                  return (
                    <button key={i} type="button" onClick={dr.open}
                      style={{ width: '100%', display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '15px 22px', border: 'none', ...rowDivider, background: C.white, cursor: 'pointer', textAlign: 'left', alignItems: 'center', font: 'inherit' }}>
                      <span style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13, color: C.navy }}>{dr.id}</span>
                      <span style={{ fontSize: 13, color: C.text }}>{dr.route}</span>
                      <Pill tone={{ bg: dr.bg, fg: dr.fg }} style={{ justifySelf: 'start' }}>{dr.statusLabel}</Pill>
                      <span style={{ fontSize: 13, color: C.text }}>{dr.eta}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ ...card, padding: 20 }}>
              <div style={{ ...sectionTitle, marginBottom: 14 }}>{d.quickT}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {(d.quick || []).map((l, i) => (
                  <button key={i} type="button" onClick={() => go(quickTargets[i])}
                    style={{ padding: '14px 12px', border: `1px solid ${C.border}`, borderRadius: 12, background: C.bg, fontSize: 12, fontWeight: 600, color: C.navy, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>{l}</button>
                ))}
              </div>
            </div>
            <div style={{ ...card, padding: 20 }}>
              <div style={{ ...sectionTitle, marginBottom: 14 }}>{d.alertsT}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(d.alerts || []).map((a, i) => (
                  <div key={i} style={{ border: '1px solid rgba(217,154,0,.4)', background: 'rgba(217,154,0,.07)', borderRadius: 12, padding: 14 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.goldText }}>{a.t}</div>
                    <div style={{ fontSize: 12, color: '#6C5220', marginTop: 4, lineHeight: 1.6 }}>{a.d}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ ...card, padding: 20 }}>
              <div style={{ ...sectionTitle, marginBottom: 14 }}>{d.activityT}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {(d.activity || []).map((a, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: C.blue, marginTop: 6, flex: '0 0 auto' }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{a.t}</div>
                      <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>{a.m}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const filteredRows = useMemo(() => rows.filter(r => {
    const q = query.trim().toLowerCase();
    const matchQ = !q || `${r.id} ${r.route} ${r.client}`.toLowerCase().indexOf(q) >= 0;
    const matchF = filter === 0 || (filter === 1 && r.status === 6) || (filter === 2 && r.status === 7) || (filter === 3 && r.status === 8) || (filter === 4 && r.status < 4);
    return matchQ && matchF;
  }), [rows, query, filter]);

  const shipmentsScreen = () => {
    const sh = app.ship || {};
    const cols = '1.2fr 1.3fr 1fr 1fr .7fr .5fr';
    return (
      <div>
        <Motif />
        <H1 style={{ marginBottom: 20 }}>{sh.title}</H1>
        <div style={card}>
          <div style={{ padding: '18px 22px', borderBottom: `1px solid ${C.border}`, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <label style={{ flex: '1 1 260px', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', border: `1.5px solid ${C.border}`, borderRadius: 11, background: C.bg, cursor: 'text' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth={1.8}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4.5-4.5" /></svg>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder={sh.searchPh} style={{ flex: 1, border: 'none', background: 'none', outline: 'none', fontSize: 14, color: C.navy, font: 'inherit' }} />
            </label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(sh.filters || []).map((l, i) => {
                const on = filter === i;
                return (
                  <button key={i} type="button" onClick={() => setFilter(i)}
                    style={{ padding: '10px 14px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 100, background: on ? 'rgba(8,124,240,.08)' : C.white, color: on ? C.blueDark : C.text, fontSize: 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>{l}</button>
                );
              })}
            </div>
          </div>

          {filteredRows.length === 0 ? (
            <div style={{ padding: '56px 24px', textAlign: 'center' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth={1.6} style={{ marginBottom: 12 }}><path d="M3 7l9-4 9 4v10l-9 4-9-4V7z" /><path d="M3 7l9 4 9-4" /></svg>
              <p style={{ margin: '0 auto', maxWidth: 420, fontSize: 14, color: C.text, lineHeight: 1.7 }}>{sh.empty}</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <div style={{ minWidth: 760 }}>
                <div style={{ ...colHead, gridTemplateColumns: cols }}>{(sh.cols || []).map((c, i) => <span key={i}>{c}</span>)}</div>
                {filteredRows.map(r => {
                  const dr = decorate(r, rows.indexOf(r));
                  return (
                    <div key={dr.id} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '16px 22px', ...rowDivider, alignItems: 'center' }}>
                      <span style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13 }}>{dr.id}</span>
                      <span style={{ fontSize: 13, color: C.text }}>{dr.route}</span>
                      <span style={{ fontSize: 13, color: C.text }}>{dr.svc}</span>
                      <Pill tone={{ bg: dr.bg, fg: dr.fg }} style={{ justifySelf: 'start' }}>{dr.statusLabel}</Pill>
                      <span style={{ fontSize: 13, color: C.text }}>{dr.eta}</span>
                      <button type="button" onClick={dr.open} style={{ ...linkBtn, justifySelf: 'end' }}>{sh.view}</button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const detailScreen = () => {
    const det = app.detail || {};
    const dr = decorate(rows[detailIndex] || rows[0] || {}, detailIndex);
    const timeline = (t.trk || {}).timeline || [];
    return (
      <div>
        <button type="button" onClick={() => go('shipments')} style={{ ...linkBtn, marginBottom: 14 }}>← {det.back}</button>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', marginBottom: 22 }}>
          <H1>{dr.id}</H1>
          <Pill tone={{ bg: dr.bg, fg: dr.fg }} style={{ padding: '8px 15px', fontSize: 12 }}>{dr.statusLabel}</Pill>
          <span style={{ fontSize: 14, color: C.text }}>{dr.route} · {dr.svc}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr .65fr', gap: 16, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ ...card, padding: 24 }}>
              <div style={{ ...sectionTitle, marginBottom: 20 }}>{det.timelineT}</div>
              {timeline.map((x, i) => {
                const done = i < TIMELINE_CURRENT, current = i === TIMELINE_CURRENT;
                return (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '24px 1fr', gap: 16 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span style={{ width: 14, height: 14, borderRadius: '50%', background: done ? C.blue : current ? C.gold : C.white, border: `3px solid ${i <= TIMELINE_CURRENT ? 'rgba(8,124,240,.18)' : C.border}`, flex: '0 0 auto' }} />
                      <span style={{ flex: 1, width: 2, background: done ? C.blue : C.border, minHeight: 30 }} />
                    </div>
                    <div style={{ paddingBottom: 16 }}>
                      <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 14, color: i <= TIMELINE_CURRENT ? C.navy : C.textMuted }}>{x.label}</div>
                      <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 3 }}>{x.time} · {x.place}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[{ l: det.from, v: det.fromVal }, { l: det.to, v: det.toVal }].map((x, i) => (
                <div key={i} style={{ ...card, padding: 22 }}>
                  <div style={eyebrow}>{x.l}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{x.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ ...card, padding: 22 }}>
              <div style={{ ...sectionTitle, marginBottom: 14 }}>{det.chargesT}</div>
              {(det.charges || []).map((c, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '8px 0', color: C.text }}>
                  <span>{c.l}</span><span style={{ fontWeight: 600, color: C.navy }}>{c.v}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
                <span style={{ fontWeight: 600 }}>{det.total}</span>
                <span style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 18 }}>{det.totalVal}</span>
              </div>
            </div>
            <div style={{ ...card, padding: 22 }}>
              <div style={{ ...sectionTitle, marginBottom: 14 }}>{det.docsT}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(det.docs || []).map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', border: `1px solid ${C.border}`, borderRadius: 11 }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth={1.7}><path d="M6 3h8l4 4v14H6zM14 3v4h4" /></svg>
                    <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{d}</span>
                    <span style={{ fontSize: 12, color: C.blue, fontWeight: 600 }}>{det.download}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ ...card, padding: 22 }}>
              <div style={{ ...sectionTitle, marginBottom: 14 }}>{det.evidenceT}</div>
              <PhotoSlot placeholder={(t.trk || {}).proofPhoto} />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const createScreen = () => {
    const cr = app.create || {};
    const fields = createFieldsFor(createStep);
    return (
      <div style={{ maxWidth: 900 }}>
        <Motif />
        <H1 style={{ marginBottom: 20 }}>{cr.title}</H1>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {(cr.steps || []).map((l, i) => {
            const on = createStep === i, done = i < createStep;
            return (
              <button key={i} type="button" onClick={() => { setCreateStep(i); setCreateDone(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 100, background: on ? 'rgba(8,124,240,.08)' : C.white, color: on ? C.blueDark : done ? C.navy : C.textSecondary, fontSize: 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
                <span style={{ width: 20, height: 20, borderRadius: '50%', background: on || done ? C.blue : C.bg, color: on || done ? C.white : C.textSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{i + 1}</span>{l}
              </button>
            );
          })}
        </div>
        <div style={{ ...card, padding: 26 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {fields.map((f, i) => (
              <label key={i} style={{ gridColumn: `span ${f.span}` }}>
                <span style={labelStyle}>{f.label}</span>
                <input placeholder={f.ph} style={field(false)} />
              </label>
            ))}
          </div>
          {createDone && <div style={{ marginTop: 20 }}><SuccessNote text={cr.success} /></div>}
          <div style={{ display: 'flex', gap: 10, marginTop: 24, paddingTop: 20, borderTop: `1px solid ${C.border}` }}>
            <button type="button" onClick={() => { setCreateStep(s => Math.max(0, s - 1)); setCreateDone(false); }} style={{ ...outlineBtn, padding: '14px 20px' }}>{cr.back}</button>
            <button type="button" style={{ ...primaryBtn, marginLeft: 'auto', padding: '14px 24px' }}
              onClick={() => {
                if (createStep < 4) return setCreateStep(createStep + 1);
                setCreateDone(true);
                showToast(cr.success);
              }}>
              {createStep === 4 ? cr.submit : cr.next}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const paymentsScreen = () => {
    const pay = app.pay || {};
    const cols = '.8fr 1.2fr 1fr .8fr .8fr .7fr';
    const pendingTotal = (app.invoices || []).filter(i => !i.paid)
      .reduce((sum, i) => sum + parseFloat(String(i.amount).replace(/[$,]/g, '')), 0);
    return (
      <div>
        <H1 style={{ marginBottom: 20 }}>{pay.title}</H1>
        <div style={{ ...card, padding: 22, marginBottom: 16, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
          <div>
            <div style={{ ...eyebrow, marginBottom: 0 }}>{pay.totalDue}</div>
            <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 30, letterSpacing: '-.02em' }}>
              ${pendingTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <button type="button" onClick={() => showToast(`${pay.payNow} · ${(app.disp || {}).saved}`)} style={{ ...primaryBtn, marginLeft: 'auto' }}>{pay.payNow}</button>
        </div>
        {[false, true].map(paid => (
          <div key={String(paid)} style={{ ...card, marginBottom: 16 }}>
            <div style={panelHead}>{paid ? pay.paidT : pay.pendingT}</div>
            <div style={{ overflowX: 'auto' }}>
              <div style={{ minWidth: 700 }}>
                <div style={{ ...colHead, gridTemplateColumns: cols }}>{(pay.cols || []).map((c, i) => <span key={i}>{c}</span>)}</div>
                {(app.invoices || []).filter(i => i.paid === paid).map((r, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '16px 22px', ...rowDivider, alignItems: 'center' }}>
                    <span style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13 }}>{r.id}</span>
                    <span style={{ fontSize: 13, color: C.text }}>{r.ship}</span>
                    <span style={{ fontSize: 13, color: C.text }}>{r.date}</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{r.amount}</span>
                    <Pill tone={paid ? { bg: 'rgba(19,122,69,.12)', fg: C.greenText } : { bg: 'rgba(217,154,0,.16)', fg: C.goldText }} style={{ justifySelf: 'start' }}>
                      {paid ? pay.paidLabel : pay.pendingLabel}
                    </Pill>
                    <button type="button" onClick={() => showToast(paid ? pay.receipt : pay.payNow)} style={{ ...linkBtn, justifySelf: 'end' }}>{paid ? pay.receipt : pay.payNow}</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const addressesScreen = () => {
    const ad = app.addr || {};
    const cols = '1.1fr 1.5fr .6fr 1.1fr 1.2fr';
    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', marginBottom: 20 }}>
          <H1>{ad.title}</H1>
          <button type="button" onClick={() => showToast(ad.add)} style={{ ...outlineBtn, marginLeft: 'auto', padding: '13px 20px', fontSize: 13 }}>{ad.add}</button>
        </div>
        <div style={card}>
          <div style={{ overflowX: 'auto' }}>
            <div style={{ minWidth: 760 }}>
              <div style={{ ...colHead, gridTemplateColumns: cols, padding: '14px 22px' }}>{(ad.cols || []).map((c, i) => <span key={i}>{c}</span>)}</div>
              {(ad.rows || []).map((a, i) => {
                const isPrimary = primaryAddress === i || (primaryAddress == null && a.primary);
                return (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '16px 22px', ...rowDivider, alignItems: 'center' }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13 }}>{a.n}</div>
                      {isPrimary && <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: C.blueDark, marginTop: 3 }}>{ad.primary}</div>}
                    </div>
                    <span style={{ fontSize: 13, color: C.text }}>{a.a}</span>
                    <Pill tone={{ bg: C.bg, fg: C.text }} style={{ justifySelf: 'start' }}>{(ad.types || {})[a.type]}</Pill>
                    <span style={{ fontSize: 13, color: C.text }}>{a.c}</span>
                    <div style={{ display: 'flex', gap: 14, justifySelf: 'end', whiteSpace: 'nowrap' }}>
                      <button type="button" style={linkBtn} onClick={() => { setPrimaryAddress(i); showToast(ad.saved); }}>{isPrimary ? ad.primary : ad.setPrimary}</button>
                      <button type="button" style={{ ...linkBtn, color: C.textSecondary }} onClick={() => showToast(`${ad.edit} · ${a.n}`)}>{ad.edit}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const supportScreen = () => {
    const sup = app.support || { f: {} };
    return (
      <div>
        <H1 style={{ marginBottom: 8 }}>{sup.title}</H1>
        <p style={{ margin: '0 0 22px', fontSize: 15, color: C.text }}>{sup.sub}</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 16, alignItems: 'start' }}>
          <div style={{ ...card, padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={sectionTitle}>{sup.formT}</div>
            <label>
              <span style={labelStyle}>{sup.f.subject}</span>
              <input value={supSubject} onChange={e => setSupSubject(e.target.value)} placeholder={sup.f.subjectPh} style={field(supError && !supSubject.trim())} />
            </label>
            <label>
              <span style={labelStyle}>{sup.f.ship}</span>
              <input placeholder={sup.f.shipPh} style={field(false)} />
            </label>
            <label>
              <span style={labelStyle}>{sup.f.msg}</span>
              <textarea value={supMsg} onChange={e => setSupMsg(e.target.value)} rows={5} placeholder={sup.f.msgPh} style={{ ...field(supError && !supMsg.trim()), resize: 'vertical' }} />
            </label>
            {supError && <InlineError text={(t.common || {}).required} />}
            <button type="button" style={{ ...primaryBtn, padding: 16 }}
              onClick={() => {
                if (!supSubject.trim() || !supMsg.trim()) return setSupError(true);
                setSupError(false);
                setSupSubject('');
                setSupMsg('');
                showToast(sup.sent);
              }}>{sup.submit}</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={card}>
              <div style={panelHead}>{sup.channelsT}</div>
              {(sup.channels || []).map((c, i) => (
                <div key={i} style={{ ...rowDivider, padding: '15px 22px', display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: C.textSecondary, flex: 1 }}>{c.l}</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{c.v}</span>
                </div>
              ))}
            </div>
            <div style={{ ...card, padding: 22 }}>
              <div style={{ ...eyebrow, marginBottom: 8 }}>{sup.hoursT}</div>
              <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.6 }}>{sup.hours}</div>
            </div>
            <div style={card}>
              <div style={panelHead}>{sup.openT}</div>
              {(sup.open || []).map((o, i) => (
                <div key={i} style={{ ...rowDivider, padding: '16px 22px', display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13 }}>{o.id} · {o.t}</div>
                    <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>{o.when}</div>
                  </div>
                  <Pill tone={{ bg: 'rgba(217,154,0,.14)', fg: C.goldText }} style={{ marginLeft: 'auto' }}>{o.st}</Pill>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const opsScreen = () => {
    const ops = app.ops || {};
    const accents = [C.blue, '#C0392B', C.gold, C.navy];
    const driverCols = '1.1fr .9fr .6fr .8fr .9fr';
    const lastDriverSt = ((app.drivers || [])[3] || {}).st;
    const unassigned = rows.filter(r => !r.driver);
    return (
      <div>
        <Motif />
        <H1 style={{ marginBottom: 8 }}>{ops.title}</H1>
        <p style={{ margin: '0 0 22px', fontSize: 15, color: C.text }}>{ops.subtitle}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 16, marginBottom: 22 }}>
          {(ops.kpis || []).map((k, i) => (
            <div key={i} style={{ ...card, padding: 22 }}>
              <div aria-hidden="true" style={{ width: 26, height: 5, background: accents[i], transform: 'skewX(-24deg)', marginBottom: 14 }} />
              <div style={eyebrow}>{k.l}</div>
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 34, letterSpacing: '-.03em', color: C.navy }}>{k.v}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 6 }}>{k.n}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignItems: 'start' }}>
          <div style={card}>
            <div style={panelHead}>{ops.driversT}</div>
            <div style={{ overflowX: 'auto' }}>
              <div style={{ minWidth: 520 }}>
                <div style={{ ...colHead, gridTemplateColumns: driverCols, gap: 10 }}>{(ops.driverCols || []).map((c, i) => <span key={i}>{c}</span>)}</div>
                {(app.drivers || []).map((d, i) => {
                  const off = d.st === lastDriverSt;
                  return (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: driverCols, gap: 10, padding: '15px 22px', ...rowDivider, alignItems: 'center', fontSize: 13 }}>
                      <span style={{ fontWeight: 600 }}>{d.n}</span>
                      <span style={{ color: C.text }}>{d.v}</span>
                      <span style={{ color: C.text }}>{d.s}</span>
                      <span style={{ color: C.text }}>{d.p}</span>
                      <Pill tone={off ? { bg: C.bg, fg: C.text } : { bg: 'rgba(8,124,240,.1)', fg: C.blueDark }} style={{ justifySelf: 'start' }}>{d.st}</Pill>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={card}>
              <div style={panelHead}>{ops.unassignedT}</div>
              {unassigned.map(r => {
                const dr = decorate(r, rows.indexOf(r));
                return (
                  <div key={dr.id} style={{ ...rowDivider, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', padding: '15px 22px' }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13 }}>{dr.id}</div>
                      <div style={{ fontSize: 12, color: C.textSecondary }}>{dr.client} · {dr.route}</div>
                    </div>
                    <button type="button" onClick={dr.openAssign} style={{ ...primaryBtn, marginLeft: 'auto', padding: '10px 16px', fontSize: 12, borderRadius: 9 }}>{ops.assign}</button>
                  </div>
                );
              })}
            </div>
            <div style={card}>
              <div style={panelHead}>{ops.incidentsT}</div>
              {(app.incidents || []).map((x, i) => (
                <div key={i} style={{ ...rowDivider, padding: '15px 22px', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13 }}>{x.id} · {x.type}</div>
                    <div style={{ fontSize: 12, color: C.textSecondary }}>{x.ship} · {x.when}</div>
                  </div>
                  <Pill tone={{ bg: 'rgba(217,154,0,.14)', fg: C.goldText }} style={{ marginLeft: 'auto' }}>{x.st}</Pill>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const dispatchScreen = () => {
    const disp = app.disp || {};
    const cols = '1.1fr 1.2fr 1.2fr .9fr 1fr 1.5fr';
    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-end', marginBottom: 20 }}>
          <div>
            <H1 style={{ marginBottom: 8 }}>{disp.title}</H1>
            <p style={{ margin: 0, fontSize: 15, color: C.text }}>{disp.subtitle}</p>
          </div>
          <button type="button" onClick={() => go('create')} style={{ ...primaryBtn, marginLeft: 'auto', padding: '14px 20px' }}>{disp.create}</button>
        </div>
        <div style={card}>
          <div style={{ overflowX: 'auto' }}>
            <div style={{ minWidth: 960 }}>
              <div style={{ ...colHead, gridTemplateColumns: cols, padding: '14px 22px' }}>{(disp.cols || []).map((c, i) => <span key={i}>{c}</span>)}</div>
              {rows.map((r, i) => {
                const dr = decorate(r, i);
                return (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '16px 22px', ...rowDivider, alignItems: 'center' }}>
                    <span style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13 }}>{dr.id}</span>
                    <span style={{ fontSize: 13, color: C.text }}>{dr.client}</span>
                    <span style={{ fontSize: 13, color: C.text }}>{dr.route}</span>
                    <span style={{ fontSize: 13, color: dr.driverFg }}>{dr.driverLabel}</span>
                    <Pill tone={{ bg: dr.bg, fg: dr.fg }} style={{ justifySelf: 'start' }}>{dr.statusLabel}</Pill>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button type="button" onClick={dr.openAssign} style={{ padding: '8px 12px', border: `1px solid ${C.border}`, borderRadius: 8, background: C.white, fontSize: 12, fontWeight: 600, color: C.navy, cursor: 'pointer', font: 'inherit' }}>{disp.assignDriver}</button>
                      <button type="button" onClick={dr.openStatus} style={{ padding: '8px 12px', border: `1px solid ${C.border}`, borderRadius: 8, background: C.white, fontSize: 12, fontWeight: 600, color: C.navy, cursor: 'pointer', font: 'inherit' }}>{disp.changeStatus}</button>
                      <button type="button" onClick={dr.openIncident} style={{ padding: '8px 12px', border: `1px solid ${C.border}`, borderRadius: 8, background: C.white, fontSize: 12, fontWeight: 600, color: C.goldText, cursor: 'pointer', font: 'inherit' }}>{disp.reportIncident}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const screens = {
    dash: dashScreen, shipments: shipmentsScreen, detail: detailScreen, create: createScreen,
    payments: paymentsScreen, addresses: addressesScreen, support: supportScreen,
    ops: opsScreen, dispatch: dispatchScreen
  };

  const navKeys = admin ? NAV_KEYS_ADMIN : NAV_KEYS_CUSTOMER;
  const navLabel = k => ((admin ? app.navA : app.navC) || {})[k];

  const sideNav = big => (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {navKeys.map(k => {
        const on = activeKey === k;
        return (
          <button key={k} type="button" onClick={() => { setActiveKey(k); go(NAV_SCREEN[k]); }}
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: big ? 14 : '12px 14px', border: 'none', borderRadius: 10, background: on ? C.navy : 'transparent', color: on ? C.white : C.text, fontSize: big ? 15 : 14, fontWeight: on ? 600 : 500, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>
            <NavIcon spec={NAV_ICONS[k]} color={on ? C.white : C.textSecondary} />
            <span>{navLabel(k)}</span>
          </button>
        );
      })}
    </nav>
  );

  const accountBadge = (
    <div style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, display: 'flex', gap: 12, alignItems: 'center', background: C.bg }}>
      <span style={{ width: 36, height: 36, borderRadius: 9, background: C.navy, color: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 13, flex: '0 0 auto' }}>{admin ? 'OP' : 'CB'}</span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{admin ? 'TR3SLOG' : shell.client}</div>
        <div style={{ fontSize: 11, color: C.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{admin ? shell.operator : shell.role}</div>
      </div>
    </div>
  );

  const switchRole = () => {
    setRole(admin ? 'customer' : 'admin');
    setActiveKey(admin ? 'dashboard' : 'ops');
    setScreen(admin ? 'dash' : 'ops');
    setAppMenuOpen(false);
  };

  const modalOptions = (() => {
    if (modal === 'driver') return (app.drivers || []).map((d, i) => ({ label: `${d.n} · ${d.v}`, i }));
    if (modal === 'status') return ((app.disp || {}).statuses || []).map((l, i) => ({ label: l, i }));
    if (modal === 'incident') return ((app.disp || {}).incidentTypes || []).map((l, i) => ({ label: l, i }));
    return [];
  })();

  if (isAuth) return <div style={{ minHeight: '100vh', background: C.bg, color: C.navy, fontFamily: FONT_BODY }}>{authScreen()}</div>;

  const disp = app.disp || {};

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.navy, fontFamily: FONT_BODY }}>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <aside style={{ width: 264, flex: '0 0 264px', background: C.white, borderRight: `1px solid ${C.border}`, padding: '22px 18px', display: 'flex', flexDirection: 'column', gap: 22, position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' }}>
          <span style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 18, margin: '6px 6px 0' }}>TR3SLOG</span>
          {accountBadge}
          {sideNav(false)}
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16, borderTop: `1px solid ${C.border}` }}>
            <div style={{ display: 'flex', gap: 4 }}>{langChips('block')}</div>
            <button type="button" onClick={switchRole} style={{ ...outlineBtn, padding: 11, fontSize: 13 }}>{admin ? shell.portal : shell.admin}</button>
            <button type="button" onClick={() => { setScreen('signin'); setAuthError(''); setAuthSuccess(''); setPass(''); setAppMenuOpen(false); }}
              style={{ padding: 11, border: 'none', borderRadius: 10, background: 'none', color: C.textSecondary, fontSize: 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>{shell.signout}</button>
          </div>
        </aside>

        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <header style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: '14px 28px', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 20 }}>
            <label style={{ flex: '1 1 320px', maxWidth: 460, display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', border: `1.5px solid ${C.border}`, borderRadius: 11, background: C.bg, cursor: 'text' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth={1.8}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4.5-4.5" /></svg>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder={shell.searchPh} style={{ flex: 1, border: 'none', background: 'none', outline: 'none', fontSize: 14, color: C.navy, font: 'inherit' }} />
            </label>
            <button type="button" onClick={() => { setActiveKey(admin ? 'dispatch' : 'create'); go('create'); }}
              style={{ ...primaryBtn, marginLeft: 'auto', padding: '12px 18px', fontSize: 13, whiteSpace: 'nowrap' }}>
              {admin ? disp.create : (app.dash || {}).newShipment}
            </button>
            <button type="button" onClick={() => setAppMenuOpen(v => !v)} aria-label="Menu"
              style={{ display: 'none', alignItems: 'center', justifyContent: 'center', width: 46, height: 46, border: `1.5px solid ${C.border}`, borderRadius: 11, background: C.white, cursor: 'pointer', color: C.navy, flex: '0 0 auto' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </header>

          {appMenuOpen && (
            <div style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'rgba(0,27,69,.5)', backdropFilter: 'blur(3px)', display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{ width: 'min(320px,88vw)', height: '100%', background: C.white, padding: '22px 18px', display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto', boxShadow: '-20px 0 60px rgba(0,10,30,.3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 15 }}>TR3SLOG</span>
                  <button type="button" onClick={() => setAppMenuOpen(false)} aria-label={(t.common || {}).close}
                    style={{ marginLeft: 'auto', width: 40, height: 40, border: `1.5px solid ${C.border}`, borderRadius: 10, background: C.white, cursor: 'pointer', color: C.navy, fontSize: 18, lineHeight: 1 }}>✕</button>
                </div>
                {accountBadge}
                {sideNav(true)}
                <div style={{ display: 'flex', gap: 6 }}>{langChips('block')}</div>
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16, borderTop: `1px solid ${C.border}` }}>
                  <button type="button" onClick={switchRole} style={{ ...outlineBtn, padding: 14 }}>{admin ? shell.portal : shell.admin}</button>
                  <button type="button" onClick={() => { setScreen('signin'); setPass(''); setAppMenuOpen(false); }}
                    style={{ padding: 14, border: 'none', borderRadius: 11, background: C.bg, color: C.navy, fontSize: 14, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>{shell.signout}</button>
                </div>
              </div>
            </div>
          )}

          <main style={{ flex: 1, padding: 28 }}>{(screens[screen] || dashScreen)()}</main>
        </div>
      </div>

      {modal && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(0,27,69,.55)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ background: C.white, borderRadius: 18, maxWidth: 520, width: '100%', padding: 30, boxShadow: '0 40px 90px rgba(0,10,30,.4)' }}>
            <h3 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 22, margin: '0 0 6px' }}>
              {modal === 'driver' ? disp.selectDriver : modal === 'status' ? disp.selectStatus : disp.incidentType}
            </h3>
            <p style={{ margin: '0 0 20px', fontSize: 14, color: C.textSecondary }}>{(rows[modalRow] || {}).id}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 320, overflowY: 'auto' }}>
              {modalOptions.map(o => {
                const on = modalChoice === o.i;
                return (
                  <button key={o.i} type="button" onClick={() => setModalChoice(o.i)}
                    style={{ textAlign: 'left', padding: '14px 16px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 11, background: on ? 'rgba(8,124,240,.07)' : C.white, color: on ? C.blueDark : C.navy, fontSize: 14, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
                    {o.label}
                  </button>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
              <button type="button" onClick={() => setModal(null)} style={{ ...outlineBtn, padding: '14px 20px' }}>{disp.cancel}</button>
              <button type="button" onClick={applyModal} style={{ ...primaryBtn, marginLeft: 'auto' }}>{disp.apply}</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div role="status" style={{ position: 'fixed', right: 24, bottom: 24, zIndex: 95, maxWidth: 380, display: 'flex', gap: 12, alignItems: 'flex-start', background: C.white, border: `1px solid ${C.border}`, borderLeft: `4px solid ${C.green}`, borderRadius: 14, padding: '18px 20px', boxShadow: '0 24px 60px rgba(0,27,69,.22)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth={1.9} style={{ flex: '0 0 auto' }}>
            <circle cx="12" cy="12" r="9" /><path d="M8.5 12.5l2.5 2.5 4.5-5" />
          </svg>
          <span style={{ fontSize: 14, lineHeight: 1.6 }}>{toast}</span>
        </div>
      )}
    </div>
  );
}
