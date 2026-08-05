/**
 * Website.jsx — public marketing site + tracking, quote, pickup and contact.
 * React export of "TR3SLOG Website.dc.html" (base i18n packs only).
 *
 * Pages: home · services · track · quote · pickup · coverage · how · about ·
 * contact · faq. Sticky header with per-page nav, language selector in header,
 * mobile menu and footer; legal modal; global CTA band and footer on every page.
 *
 * Product rules kept: public tracking accepts only a TR3S-####-#### guide and
 * never shows fleet positions, Venezuela appears as future expansion, proof of
 * delivery is marked pending, and trust figures are identified placeholders.
 *
 * The image slots are file inputs here (the HTML module used a drop-in
 * placeholder component); replace them with your CMS images.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { C, FONT_HEAD, FONT_BODY, LANGS, LANG_STORE, primaryBtn, outlineBtn } from './tokens.js';

const TECH_ICONS = [
  'M3 12h4l2-5 3 10 2-5h7',
  'M4 20V9l8-5 8 5v11|M9 20v-6h6v6',
  'M4 12.5l4 4L20 6',
  'M4 6h16v12H4z|circle:12,12,3',
  'M12 4v3M6 10a6 6 0 0112 0v5l2 3H4l2-3z',
  'M3 5h18v12H3zM8 21h8M12 17v4'
];

const NAV_KEYS = ['home', 'services', 'track', 'coverage', 'about', 'contact'];
const ALL_KEYS = ['home', 'services', 'track', 'quote', 'pickup', 'coverage', 'how', 'about', 'contact', 'faq', 'login'];
const TIMELINE_CURRENT = 3;
const ERR_BORDER = '#E0A0A0';
const INITIALS = ['US', 'PR', 'RD', 'VE'];

const wrap = { maxWidth: 1240, margin: '0 auto' };
const eyebrow = { fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 12 };
const labelStyle = { display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 8 };
const field = invalid => ({ width: '100%', padding: '14px 15px', border: `1.5px solid ${invalid ? ERR_BORDER : C.border}`, borderRadius: 11, background: C.bg, fontSize: 15, color: C.navy, outline: 'none', fontFamily: 'inherit' });
const h2Style = { fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 38, lineHeight: 1.16, letterSpacing: '-.02em', margin: 0 };
const cardBox = { background: C.white, border: `1px solid ${C.border}`, borderRadius: 18 };
const linkBtn = { background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, color: C.blue, textDecoration: 'none' };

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

function InlineError({ text, light }) {
  return (
    <div role="alert" style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, fontWeight: light ? 600 : 500, color: light ? '#FFB4A6' : '#C0392B' }}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.2v.1" /></svg>{text}
    </div>
  );
}

/** Editorial image slot. Local preview only — swap for your CMS image. */
function ImageSlot({ placeholder, height }) {
  const [url, setUrl] = useState(null);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  return (
    <label style={{ display: 'block', width: '100%', height: height || '100%', background: C.bg, cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
      <input type="file" accept="image/*" onChange={e => {
        const f = e.target.files && e.target.files[0];
        if (f) setUrl(URL.createObjectURL(f));
      }} style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }} />
      {url
        ? <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        : <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: C.textSecondary, textAlign: 'center', padding: 16 }}>{placeholder}</span>}
    </label>
  );
}

function DarkHeader({ title, sub, children }) {
  return (
    <section style={{ background: C.navy, padding: '66px 32px', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 110, background: 'repeating-linear-gradient(102deg,rgba(217,154,0,.12) 0 3px,transparent 3px 48px)', pointerEvents: 'none' }} />
      <div style={{ ...wrap, position: 'relative' }}>
        <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 46, letterSpacing: '-.025em', margin: '0 0 14px', color: C.white }}>{title}</h1>
        {sub && <p style={{ margin: 0, fontSize: 18, color: '#C6D6EF', maxWidth: 640 }}>{sub}</p>}
        {children}
      </div>
    </section>
  );
}

function Chips({ items, selected, onPick }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {(items || []).map((l, i) => {
        const on = selected === i;
        return (
          <button key={i} type="button" onClick={() => onPick(i)}
            style={{ padding: '11px 15px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 100, background: on ? 'rgba(8,124,240,.08)' : C.white, color: on ? C.blueDark : C.text, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>{l}</button>
        );
      })}
    </div>
  );
}

export default function Website({ startPage = 'home', dict = null, lang: langProp = null }) {
  const [lang, setLang] = useState(langProp || 'es');
  const [page, setPage] = useState(ALL_KEYS.indexOf(startPage) >= 0 ? startPage : 'home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [code, setCode] = useState('');
  const [shownCode, setShownCode] = useState('TR3S-4587-8821');
  const [trackState, setTrackState] = useState('ok');
  const [trackError, setTrackError] = useState('');

  const [quoteType, setQuoteType] = useState(0);
  const [qName, setQName] = useState('');
  const [qEmail, setQEmail] = useState('');
  const [quoteError, setQuoteError] = useState('');
  const [quoteSent, setQuoteSent] = useState(false);

  const [pickWindow, setPickWindow] = useState(0);
  const [pFrom, setPFrom] = useState('');
  const [pTo, setPTo] = useState('');
  const [pickError, setPickError] = useState(false);
  const [pickSent, setPickSent] = useState(false);

  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [contError, setContError] = useState('');
  const [contSent, setContSent] = useState(false);

  const [lEmail, setLEmail] = useState('');
  const [lPass, setLPass] = useState('');
  const [lRemember, setLRemember] = useState(true);
  const [lError, setLError] = useState('');

  const [faqOpen, setFaqOpen] = useState('0-0');
  const [legal, setLegal] = useState(null);
  const [toast, setToast] = useState('');
  const toastRef = useRef(null);
  const loadRef = useRef(null);

  const all = dict || (typeof window !== 'undefined' ? window.TR3S_I18N : null) || {};
  const t = all[lang] || all.es || all.en || {};
  const common = t.common || {};
  const nav = t.nav || {};
  const home = t.home || {};
  const trk = t.trk || {};
  const cov = t.cov || {};
  const foot = t.foot || {};
  const log = t.log || {};

  useEffect(() => {
    if (langProp) return;
    let saved = null;
    try { saved = window.localStorage.getItem(LANG_STORE); } catch (e) { /* storage unavailable */ }
    const nl = (navigator.language || '').toLowerCase();
    setLang(LANGS.indexOf(saved) >= 0 ? saved : nl.indexOf('zh') === 0 ? 'zh-CN' : nl.indexOf('en') === 0 ? 'en' : 'es');
  }, [langProp]);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => () => { clearTimeout(toastRef.current); clearTimeout(loadRef.current); }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsMobile(window.innerWidth < 900);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const showToast = useCallback(text => {
    setToast(text);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(''), 6000);
  }, []);

  const go = useCallback(next => {
    setPage(next);
    setMenuOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const pickLang = useCallback(codeStr => {
    try { window.localStorage.setItem(LANG_STORE, codeStr); } catch (e) { /* storage unavailable */ }
    setLang(codeStr);
    setMenuOpen(false);
    setTrackError('');
    setQuoteError('');
    setContError('');
    setPickError(false);
  }, []);

  const runTrack = () => {
    const raw = (code || '').trim().toUpperCase();
    if (!raw) { setTrackState('empty'); return setTrackError(trk.errEmpty); }
    if (!/^TR3S-\d{4}-\d{4}$/.test(raw)) { setTrackState('empty'); return setTrackError(trk.errFormat); }
    setTrackError('');
    setTrackState('loading');
    setPage('track');
    clearTimeout(loadRef.current);
    loadRef.current = setTimeout(() => { setTrackState('ok'); setShownCode(raw); }, 700);
  };

  const markets = useMemo(() => (cov.rows || []).map((m, i) => {
    const future = i === 3;
    return {
      n: m.n, d: m.d, c: m.c,
      tag: future ? cov.future : cov.active,
      accent: future ? C.gold : C.blue,
      border: future ? 'rgba(217,154,0,.45)' : C.border,
      borderStyle: future ? 'dashed' : 'solid',
      bg: future ? 'rgba(217,154,0,.06)' : C.white,
      ini: INITIALS[i] || '',
      iniBg: future ? 'rgba(217,154,0,.14)' : C.bg,
      iniFg: future ? C.goldText : C.navy,
      pillBg: future ? 'rgba(217,154,0,.14)' : 'rgba(19,122,69,.12)',
      pillFg: future ? C.goldText : C.green,
      cities: (m.c || '').split(' · ')
    };
  }), [cov]);

  const howSteps = ((t.how || {}).steps || []).map((s, i) => ({ ...s, n: `0${i + 1}`, ring: i === 3 ? C.gold : C.blue }));
  const timeline = (trk.timeline || []).map((s, i) => ({
    ...s,
    dot: i < TIMELINE_CURRENT ? C.blue : i === TIMELINE_CURRENT ? C.gold : C.white,
    ring: i <= TIMELINE_CURRENT ? 'rgba(8,124,240,.18)' : C.border,
    line: i < TIMELINE_CURRENT ? C.blue : C.border,
    fg: i <= TIMELINE_CURRENT ? C.navy : C.textMuted
  }));
  const services = ((t.svc || {}).items) || [];
  const mapLabels = (cov.rows || []).map(r => r.n);

  const navButton = (k, mobile) => {
    const on = page === k;
    if (mobile) {
      return (
        <button key={k} type="button" onClick={() => go(k)}
          style={{ background: 'none', border: 'none', textAlign: 'left', padding: '13px 0', borderBottom: `1px solid ${C.divider}`, cursor: 'pointer', fontSize: 16, fontWeight: 600, color: on ? C.navy : C.text, fontFamily: 'inherit' }}>{nav[k]}</button>
      );
    }
    return (
      <button key={k} type="button" onClick={() => go(k)}
        style={{ background: 'none', border: 'none', padding: '6px 0', cursor: 'pointer', fontSize: 14, fontWeight: on ? 600 : 500, color: on ? C.navy : C.text, borderBottom: `2px solid ${on ? C.blue : 'transparent'}`, fontFamily: 'inherit' }}>{nav[k]}</button>
    );
  };

  /* ---------- pages ---------- */

  const homePage = () => (
    <div>
      <section style={{ padding: '76px 32px 92px', background: C.navy, position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 180, background: 'repeating-linear-gradient(102deg,rgba(217,154,0,.13) 0 3px,transparent 3px 48px)', pointerEvents: 'none' }} />
        <div aria-hidden="true" style={{ position: 'absolute', right: -140, top: -140, width: 560, height: 560, borderRadius: '50%', border: '1px solid rgba(255,255,255,.09)', pointerEvents: 'none' }} />
        <div style={{ ...wrap, position: 'relative', display: 'grid', gridTemplateColumns: '1.02fr .98fr', gap: 56, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '8px 15px', border: '1px solid rgba(255,255,255,.24)', borderRadius: 100, fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: C.gold, marginBottom: 26, background: 'rgba(255,255,255,.05)' }}>
              <span aria-hidden="true" style={{ width: 14, height: 3, background: C.gold, transform: 'skewX(-24deg)' }} />{home.eyebrow}
            </div>
            <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 60, lineHeight: 1.04, letterSpacing: '-.025em', margin: '0 0 20px', color: C.white, textWrap: 'balance' }}>{home.title}</h1>
            <p style={{ fontSize: 19, lineHeight: 1.6, color: '#C6D6EF', maxWidth: 520, margin: '0 0 32px', textWrap: 'pretty' }}>{home.sub}</p>
            <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, boxShadow: '0 18px 44px rgba(0,27,69,.09)', maxWidth: 560 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 12 }}>{home.trackTitle}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <input value={code} onChange={e => setCode(e.target.value)} placeholder={home.trackPh} aria-label={trk.guide}
                  style={{ ...field(false), flex: '1 1 220px', padding: '15px 16px', fontWeight: 600, letterSpacing: '.05em' }} />
                <button type="button" onClick={runTrack} style={{ ...primaryBtn, padding: '15px 22px', flex: '0 0 auto' }}>{home.trackBtn}</button>
                <button type="button" onClick={() => go('quote')} style={{ ...outlineBtn, padding: '15px 22px', flex: '0 0 auto' }}>{home.quoteBtn}</button>
              </div>
              {trackError && <div style={{ marginTop: 12 }}><InlineError text={trackError} /></div>}
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ height: 470, borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(255,255,255,.16)', boxShadow: '0 30px 70px rgba(0,0,0,.45)', background: C.bg }}>
              <ImageSlot placeholder="Logistics operation / Operación logística / 物流作业" />
            </div>
            <div style={{ position: 'absolute', left: -18, bottom: 28, background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: '16px 18px', boxShadow: '0 16px 36px rgba(0,27,69,.14)', display: 'flex', gap: 14, alignItems: 'center' }}>
              <span style={{ width: 36, height: 36, borderRadius: 10, background: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon spec="M3 12h4l2-5 3 10 2-5h7" color={C.blue} size={18} />
              </span>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary }}>{trk.status}</div>
                <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 15 }}>{trk.statusVal}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: C.white, borderBottom: `1px solid ${C.divider}`, padding: '38px 32px' }}>
        <div style={wrap}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 28 }}>
            {(home.trust || []).map((l, i) => (
              <div key={i} style={{ padding: '6px 0' }}>
                <div aria-hidden="true" style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
                  <span style={{ width: 20, height: 4, background: C.gold, transform: 'skewX(-24deg)' }} />
                  <span style={{ width: 8, height: 4, background: C.blue, transform: 'skewX(-24deg)' }} />
                </div>
                <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 36, color: C.navy, letterSpacing: '-.03em' }}>——</div>
                <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary, marginTop: 6 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: C.textMuted, marginTop: 16 }}>{common.placeholderNote}</div>
        </div>
      </section>

      <section style={{ background: C.white, padding: '88px 32px' }}>
        <div style={wrap}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 24, marginBottom: 40 }}>
            <div style={{ maxWidth: 620 }}>
              <div style={{ ...eyebrow, color: C.blue }}>{home.svcEyebrow}</div>
              <h2 style={{ ...h2Style, marginBottom: 12 }}>{home.svcTitle}</h2>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: C.text }}>{home.svcSub}</p>
            </div>
            <button type="button" onClick={() => go('services')} style={{ ...outlineBtn, marginLeft: 'auto', padding: '13px 20px', fontSize: 13 }}>{common.viewAll}</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 22 }}>
            {services.map((s, i) => (
              <div key={i} style={{ ...cardBox, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 180, background: C.bg }}><ImageSlot placeholder={s.t} /></div>
                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  <h3 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 19, margin: 0 }}>{s.t}</h3>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: C.text }}>{s.d}</p>
                  <button type="button" onClick={() => go('services')} style={{ marginTop: 'auto', alignSelf: 'flex-start', background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: C.blue, fontFamily: 'inherit' }}>{common.explore} →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: C.bg, padding: '88px 32px' }}>
        <div style={wrap}>
          <div style={{ ...eyebrow, color: C.gold }}>{home.howEyebrow}</div>
          <h2 style={{ ...h2Style, margin: '0 0 44px', maxWidth: 620 }}>{home.howTitle}</h2>
          <div style={{ position: 'relative' }}>
            <div aria-hidden="true" style={{ position: 'absolute', left: '6%', right: '6%', top: 26, height: 2, background: `repeating-linear-gradient(90deg,${C.border} 0 10px,transparent 10px 20px)` }} />
            <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 24 }}>
              {howSteps.map((s, i) => (
                <div key={i}>
                  <div style={{ width: 54, height: 54, borderRadius: '50%', background: C.white, border: `2px solid ${s.ring}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 16, color: s.ring, marginBottom: 20 }}>{s.n}</div>
                  <h3 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 19, margin: '0 0 8px' }}>{s.t}</h3>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: C.text }}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: C.white, padding: '88px 32px' }}>
        <div style={{ ...wrap, display: 'grid', gridTemplateColumns: '.85fr 1.15fr', gap: 52, alignItems: 'center' }}>
          <div>
            <div style={{ ...eyebrow, color: C.blue }}>{home.covEyebrow}</div>
            <h2 style={{ ...h2Style, marginBottom: 16 }}>{home.covTitle}</h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: C.text, margin: '0 0 26px' }}>{cov.sub}</p>
            <button type="button" onClick={() => go('coverage')} style={{ ...outlineBtn, padding: '14px 22px' }}>{nav.coverage} →</button>
          </div>
          <div style={{ border: `1px solid ${C.border}`, borderRadius: 20, background: C.bg, padding: 26 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 14, flexWrap: 'wrap' }}>
              {[{ l: cov.active, c: C.blue }, { l: cov.future, c: C.gold }].map((x, i) => (
                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600, color: C.text }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: x.c }} />{x.l}
                </span>
              ))}
            </div>
            <svg viewBox="0 0 560 340" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <g stroke={C.border} strokeWidth="1">
                <path d="M0 60H560M0 130H560M0 200H560M0 270H560" />
                <path d="M100 0V340M220 0V340M340 0V340M460 0V340" />
              </g>
              <path d="M96 92C176 112 208 158 258 188" stroke={C.blue} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M258 188C310 202 348 210 424 198" stroke={C.blue} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M258 188C290 236 306 274 334 300" stroke={C.gold} strokeWidth="2" fill="none" strokeDasharray="6 8" strokeLinecap="round" />
              <g fill={C.blue}><circle cx="96" cy="92" r="7" /><circle cx="258" cy="188" r="7" /><circle cx="424" cy="198" r="7" /></g>
              <circle cx="334" cy="300" r="7" fill={C.gold} />
              <g fontFamily="Montserrat,sans-serif" fontSize="13" fontWeight="600" fill={C.navy}>
                <text x="92" y="74">{mapLabels[0]}</text>
                <text x="244" y="170">{mapLabels[1]}</text>
                <text x="380" y="180">{mapLabels[2]}</text>
                <text x="292" y="326" fill="#B07C00">{mapLabels[3]}</text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      <section style={{ background: C.bg, padding: '88px 32px' }}>
        <div style={wrap}>
          <div style={{ ...eyebrow, color: C.blue }}>{home.segEyebrow}</div>
          <h2 style={{ ...h2Style, margin: '0 0 40px' }}>{home.segTitle}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 20 }}>
            {(home.seg || []).map((s, i) => (
              <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 16, padding: 26 }}>
                <h3 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 18, margin: '0 0 10px' }}>{s.t}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: C.text }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: C.white, padding: '88px 32px' }}>
        <div style={{ ...wrap, display: 'grid', gridTemplateColumns: '.85fr 1.15fr', gap: 52, alignItems: 'start' }}>
          <div>
            <div style={{ ...eyebrow, color: C.gold }}>{home.techEyebrow}</div>
            <h2 style={h2Style}>{home.techTitle}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {(home.tech || []).map((l, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'center', background: C.bg, border: `1px solid ${C.border}`, borderRadius: 14, padding: '18px 20px' }}>
                <Icon spec={TECH_ICONS[i]} color={C.blue} size={20} />
                <span style={{ fontSize: 14, fontWeight: 600 }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const servicesPage = () => {
    const svc = t.svc || {};
    return (
      <div>
        <DarkHeader title={svc.title} sub={svc.sub} />
        <section style={{ background: C.white, padding: '72px 32px' }}>
          <div style={wrap}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
              {(svc.items || []).map((s, i) => (
                <div key={i} style={{ ...cardBox, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ height: 200, background: C.bg }}><ImageSlot placeholder={s.t} /></div>
                  <div style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <h2 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 22, margin: 0 }}>{s.t}</h2>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: C.text }}>{s.d}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {(s.b || []).map((b, bi) => (
                        <div key={bi} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: C.navy }}>
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.gold, flex: '0 0 auto' }} />{b}
                        </div>
                      ))}
                    </div>
                    <button type="button" onClick={() => go('quote')} style={{ ...primaryBtn, alignSelf: 'flex-start', marginTop: 4, padding: '12px 18px', fontSize: 13 }}>{common.quote}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  };

  const trackPage = () => (
    <div>
      <DarkHeader title={trk.title} sub={trk.sub}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, maxWidth: 620, marginTop: 26 }}>
          <input value={code} onChange={e => setCode(e.target.value)} placeholder={trk.ph} aria-label={trk.guide}
            style={{ ...field(false), flex: '1 1 240px', padding: 16, background: C.white, fontWeight: 600, letterSpacing: '.05em' }} />
          <button type="button" onClick={runTrack} style={{ ...primaryBtn, padding: '16px 26px' }}>{trackState === 'loading' ? common.loading : trk.btn}</button>
        </div>
        {trackError && <div style={{ marginTop: 12 }}><InlineError light text={trackError} /></div>}
      </DarkHeader>
      <section style={{ background: C.white, padding: '64px 32px 88px' }}>
        <div style={wrap}>
          {(trackState === 'empty' || trackState === 'loading') && (
            <div style={{ border: `1px dashed ${C.border}`, borderRadius: 18, padding: '60px 32px', textAlign: 'center', background: C.bg }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth={1.6} style={{ marginBottom: 14 }}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4.5-4.5" /></svg>
              <p style={{ margin: '0 auto', fontSize: 15, color: C.text, maxWidth: 420 }}>{trk.empty}</p>
            </div>
          )}
          {trackState === 'ok' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.15fr .85fr', gap: 24, alignItems: 'start' }}>
              <div style={{ border: `1px solid ${C.border}`, borderRadius: 18, overflow: 'hidden' }}>
                <div style={{ padding: '24px 26px', borderBottom: `1px solid ${C.border}`, background: C.bg, display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary }}>{trk.guide}</div>
                    <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 20, letterSpacing: '.02em' }}>{shownCode}</div>
                  </div>
                  <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 16px', borderRadius: 100, background: 'rgba(8,124,240,.1)', color: C.blueDark, fontSize: 12, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase' }}>{trk.statusVal}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: C.border }}>
                  {[{ l: trk.location, v: trk.locationVal }, { l: trk.eta, v: trk.etaVal }, { l: trk.service, v: trk.serviceVal }, { l: trk.status, v: trk.statusVal }].map((f, i) => (
                    <div key={i} style={{ background: C.white, padding: '20px 26px' }}>
                      <div style={{ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 6 }}>{f.l}</div>
                      <div style={{ fontSize: 15, fontWeight: 600 }}>{f.v}</div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: 26 }}>
                  <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 16, marginBottom: 20 }}>{trk.timelineTitle}</div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {timeline.map((s, i) => (
                      <div key={i} style={{ display: 'grid', gridTemplateColumns: '24px 1fr', gap: 16 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <span style={{ width: 14, height: 14, borderRadius: '50%', background: s.dot, border: `3px solid ${s.ring}`, flex: '0 0 auto' }} />
                          <span style={{ flex: 1, width: 2, background: s.line, minHeight: 34 }} />
                        </div>
                        <div style={{ paddingBottom: 18 }}>
                          <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 15, color: s.fg }}>{s.label}</div>
                          <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 3 }}>{s.time} · {s.place}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ border: `1px solid ${C.border}`, borderRadius: 18, padding: 26, background: C.white }}>
                <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 16, marginBottom: 16 }}>{trk.proofTitle}</div>
                <div style={{ height: 200, borderRadius: 14, overflow: 'hidden', background: C.bg, marginBottom: 12 }}><ImageSlot placeholder={trk.proofPhoto} /></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[{ spec: 'M3 18c3 0 4-9 7-9s3 7 5.5 7S19 12 21 12', l: trk.proofSign }, { spec: 'M6 3h8l4 4v14H6zM14 3v4h4', l: trk.proofDoc }].map((x, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', border: `1px solid ${C.border}`, borderRadius: 12 }}>
                      <Icon spec={x.spec} color={C.blue} size={18} />
                      <span style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>{x.l}</span>
                      <span style={{ fontSize: 12, color: C.textSecondary }}>{trk.proofPending}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );

  const quotePage = () => {
    const quo = t.quo || { f: {} };
    const emailBad = !/\S+@\S+\.\S+/.test(qEmail);
    return (
      <div>
        <DarkHeader title={quo.title} sub={quo.sub} />
        <section style={{ background: C.white, padding: '64px 32px 88px' }}>
          <div style={{ ...wrap, display: 'grid', gridTemplateColumns: '1.2fr .8fr', gap: 32, alignItems: 'start' }}>
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 18, padding: 30, background: C.white }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[{ l: quo.f.origin, ph: quo.f.originPh }, { l: quo.f.dest, ph: quo.f.destPh }].map((f, i) => (
                  <label key={i}><span style={labelStyle}>{f.l}</span><input placeholder={f.ph} style={field(false)} /></label>
                ))}
                <div>
                  <div style={labelStyle}>{quo.f.type}</div>
                  <Chips items={quo.types} selected={quoteType} onPick={setQuoteType} />
                </div>
                {[{ l: quo.f.weight, ph: quo.f.weightPh }, { l: quo.f.dims, ph: quo.f.dimsPh }, { l: quo.f.pieces, ph: quo.f.piecesPh }].map((f, i) => (
                  <label key={i}><span style={labelStyle}>{f.l}</span><input placeholder={f.ph} style={field(false)} /></label>
                ))}
                <label>
                  <span style={labelStyle}>{quo.f.name}</span>
                  <input value={qName} onChange={e => setQName(e.target.value)} placeholder={quo.f.namePh} style={field(!!quoteError && !qName.trim())} />
                </label>
                <label>
                  <span style={labelStyle}>{quo.f.email}</span>
                  <input value={qEmail} onChange={e => setQEmail(e.target.value)} placeholder={quo.f.emailPh} style={field(!!quoteError && emailBad)} />
                </label>
                <label style={{ gridColumn: 'span 2' }}>
                  <span style={labelStyle}>{quo.f.details}</span>
                  <textarea rows={4} placeholder={quo.f.detailsPh} style={{ ...field(false), resize: 'vertical' }} />
                </label>
                {quoteError && <div style={{ gridColumn: 'span 2' }}><InlineError text={quoteError} /></div>}
                <button type="button" style={{ ...primaryBtn, gridColumn: 'span 2', padding: 16, background: quoteSent ? C.green : C.blue }}
                  onClick={() => {
                    if (!qName.trim()) return setQuoteError(common.required);
                    if (emailBad) return setQuoteError(common.invalidEmail);
                    setQuoteError('');
                    setQuoteSent(true);
                    showToast(quo.toast);
                  }}>
                  {quoteSent ? quo.sent : quo.btn}
                </button>
              </div>
            </div>
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 18, padding: 26, background: C.bg }}>
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 17, marginBottom: 16 }}>{(t.how || {}).title}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {howSteps.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <span style={{ width: 28, height: 28, borderRadius: '50%', background: C.white, border: `1.5px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 12, color: C.navy, flex: '0 0 auto' }}>{s.n}</span>
                    <div>
                      <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 15 }}>{s.t}</div>
                      <div style={{ fontSize: 13, lineHeight: 1.6, color: C.text, marginTop: 2 }}>{s.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  const pickupPage = () => {
    const pick = t.pick || { f: {} };
    return (
      <div>
        <DarkHeader title={pick.title} sub={pick.sub} />
        <section style={{ background: C.white, padding: '64px 32px 88px' }}>
          <div style={{ maxWidth: 820, margin: '0 auto', border: `1px solid ${C.border}`, borderRadius: 18, padding: 30 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <label style={{ gridColumn: 'span 2' }}>
                <span style={labelStyle}>{pick.f.from}</span>
                <input value={pFrom} onChange={e => setPFrom(e.target.value)} placeholder={pick.f.fromPh} style={field(pickError && !pFrom.trim())} />
              </label>
              <label style={{ gridColumn: 'span 2' }}>
                <span style={labelStyle}>{pick.f.to}</span>
                <input value={pTo} onChange={e => setPTo(e.target.value)} placeholder={pick.f.toPh} style={field(pickError && !pTo.trim())} />
              </label>
              <label>
                <span style={labelStyle}>{pick.f.date}</span>
                <input type="date" style={field(false)} />
              </label>
              <div>
                <div style={labelStyle}>{pick.f.time}</div>
                <Chips items={pick.windows} selected={pickWindow} onPick={setPickWindow} />
              </div>
              <label><span style={labelStyle}>{pick.f.contact}</span><input placeholder={pick.f.contactPh} style={field(false)} /></label>
              <label><span style={labelStyle}>{pick.f.pkg}</span><input placeholder={pick.f.pkgPh} style={field(false)} /></label>
              {pickError && <div style={{ gridColumn: 'span 2' }}><InlineError text={common.required} /></div>}
              <button type="button" style={{ ...primaryBtn, gridColumn: 'span 2', padding: 16, background: pickSent ? C.green : C.blue }}
                onClick={() => {
                  if (!pFrom.trim() || !pTo.trim()) return setPickError(true);
                  setPickError(false);
                  setPickSent(true);
                  showToast(pick.toast);
                }}>
                {pickSent ? pick.sent : pick.btn}
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  };

  const coveragePage = () => (
    <div>
      <DarkHeader title={cov.title}>
        <div aria-hidden="true" style={{ width: 38, height: 5, background: C.gold, transform: 'skewX(-24deg)', margin: '0 0 18px' }} />
        <p style={{ margin: 0, fontSize: 18, color: '#C6D6EF', maxWidth: 640 }}>{cov.sub}</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26 }}>
          {(cov.stats || []).map((s, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '11px 18px', border: '1px solid rgba(255,255,255,.2)', borderRadius: 100, background: 'rgba(255,255,255,.06)' }}>
              <span style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 16, color: C.white }}>{s.v}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#C6D6EF' }}>{s.l}</span>
            </span>
          ))}
        </div>
      </DarkHeader>
      <section style={{ background: C.white, padding: '64px 32px 88px' }}>
        <div style={wrap}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {markets.map((m, i) => (
                <div key={i} style={{ border: `1px ${m.borderStyle} ${m.border}`, borderRadius: 16, padding: '20px 22px', background: m.bg, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <span style={{ width: 46, height: 46, borderRadius: '50%', background: m.iniBg, color: m.iniFg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 14, flex: '0 0 auto' }}>{m.ini}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6, flexWrap: 'wrap' }}>
                      <h2 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 19, margin: 0 }}>{m.n}</h2>
                      <span style={{ marginLeft: 'auto', display: 'inline-flex', padding: '6px 12px', borderRadius: 100, fontSize: 10, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', background: m.pillBg, color: m.pillFg }}>{m.tag}</span>
                    </div>
                    <p style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.7, color: C.text, textWrap: 'pretty' }}>{m.d}</p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {m.cities.map((c, ci) => (
                        <span key={ci} style={{ padding: '6px 12px', border: `1px solid ${C.border}`, borderRadius: 100, fontSize: 12, fontWeight: 600, color: C.textSecondary, background: C.white }}>{c}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 20, background: C.bg, padding: 26 }}>
              <div style={{ border: `1px solid ${C.border}`, borderRadius: 14, padding: 16, background: C.white }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 12px' }}>
                  {markets.map((m, i) => (
                    <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600, color: C.text }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: m.accent, flex: '0 0 auto' }} />{m.n}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginTop: 22, paddingTop: 20, borderTop: `1px solid ${C.border}` }}>
                {(cov.stats || []).map((s, i) => (
                  <div key={i}>
                    <div aria-hidden="true" style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
                      <span style={{ width: 18, height: 4, background: C.gold, transform: 'skewX(-24deg)' }} />
                      <span style={{ width: 7, height: 4, background: C.blue, transform: 'skewX(-24deg)' }} />
                    </div>
                    <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 26, letterSpacing: '-.02em', color: C.navy }}>{s.v}</div>
                    <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ marginTop: 32, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 18, padding: '24px 28px', display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ width: 46, height: 46, borderRadius: '50%', background: C.navy, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>
              <Icon spec="circle:12,12,9|M3 12h18M12 3c2.5 2.4 3.8 5.6 3.8 9s-1.3 6.6-3.8 9c-2.5-2.4-3.8-5.6-3.8-9s1.3-6.6 3.8-9z" color={C.white} size={20} />
            </span>
            <div style={{ flex: 1, minWidth: 240 }}>
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 16, color: C.navy }}>{cov.ctaT}</div>
              <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 3 }}>{cov.ctaSub}</div>
            </div>
            <button type="button" onClick={() => go('quote')} style={{ ...primaryBtn, padding: '14px 22px' }}>{common.quote} →</button>
          </div>
        </div>
      </section>
    </div>
  );

  const howPage = () => (
    <div>
      <DarkHeader title={(t.how || {}).title} sub={(t.how || {}).sub} />
      <section style={{ background: C.white, padding: '64px 32px 88px' }}>
        <div style={{ ...wrap, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {howSteps.map((s, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: 26, alignItems: 'center', border: `1px solid ${C.border}`, borderRadius: 18, padding: '28px 30px' }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: C.bg, border: `2px solid ${s.ring}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 22, color: s.ring }}>{s.n}</div>
              <div>
                <h2 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 22, margin: '0 0 8px' }}>{s.t}</h2>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: C.text, maxWidth: 720 }}>{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const aboutPage = () => {
    const ab = t.about || {};
    return (
      <div>
        <DarkHeader title={ab.title} sub={ab.sub} />
        <section style={{ background: C.white, padding: '64px 32px' }}>
          <div style={wrap}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, marginBottom: 44 }}>
              <div style={{ border: `1px solid ${C.border}`, borderRadius: 18, padding: 30 }}>
                <div style={{ ...eyebrow, color: C.blue }}>{ab.missionT}</div>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7, color: C.navy }}>{ab.missionB}</p>
              </div>
              <div style={{ border: `1px solid ${C.border}`, borderRadius: 18, padding: 30, background: C.bg }}>
                <div style={{ ...eyebrow, color: C.gold }}>{ab.promiseT}</div>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7, color: C.navy }}>{ab.promiseB}</p>
              </div>
            </div>
            <h2 style={{ ...h2Style, fontSize: 30, margin: '0 0 24px' }}>{ab.valuesT}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 20, marginBottom: 52 }}>
              {(ab.values || []).map((v, i) => (
                <div key={i} style={{ border: `1px solid ${C.border}`, borderRadius: 16, padding: 24 }}>
                  <h3 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 17, margin: '0 0 8px' }}>{v.t}</h3>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: C.text }}>{v.d}</p>
                </div>
              ))}
            </div>
            <h2 style={{ ...h2Style, fontSize: 30, margin: '0 0 24px' }}>{ab.teamT}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 20 }}>
              {(ab.team || []).map((p, i) => (
                <div key={i} style={{ border: `1px solid ${C.border}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ height: 220, background: C.bg }}><ImageSlot placeholder={p.n} /></div>
                  <div style={{ padding: 22 }}>
                    <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 17 }}>{p.n}</div>
                    <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 4 }}>{p.r}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  };

  const contactPage = () => {
    const cont = t.cont || { f: {} };
    const emailBad = !/\S+@\S+\.\S+/.test(cEmail);
    const cards = [
      { l: cont.phoneT, v: '+1 786 123 4567' },
      { l: cont.emailT, v: 'info@tr3slog.com' },
      { l: cont.waT, v: '+1 786 123 4567' },
      { l: 'Telegram', v: '@TR3SLOG' },
      { l: 'Discord', v: 'discord.gg/tr3slog' },
      { l: cont.hoursT, v: cont.hours },
      { l: cont.addressT, v: cont.address }
    ];
    return (
      <div>
        <DarkHeader title={cont.title} sub={cont.sub} />
        <section style={{ background: C.white, padding: '64px 32px 88px' }}>
          <div style={{ ...wrap, display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 32, alignItems: 'start' }}>
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 18, padding: 30 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <label>
                    <span style={labelStyle}>{cont.f.name}</span>
                    <input value={cName} onChange={e => setCName(e.target.value)} placeholder={cont.f.namePh} style={field(!!contError && !cName.trim())} />
                  </label>
                  <label>
                    <span style={labelStyle}>{cont.f.email}</span>
                    <input value={cEmail} onChange={e => setCEmail(e.target.value)} placeholder={cont.f.emailPh} style={field(!!contError && emailBad)} />
                  </label>
                </div>
                <label><span style={labelStyle}>{cont.f.subject}</span><input placeholder={cont.f.subjectPh} style={field(false)} /></label>
                <label><span style={labelStyle}>{cont.f.msg}</span><textarea rows={5} placeholder={cont.f.msgPh} style={{ ...field(false), resize: 'vertical' }} /></label>
                {contError && <InlineError text={contError} />}
                <button type="button" style={{ ...primaryBtn, padding: 16, background: contSent ? C.green : C.blue }}
                  onClick={() => {
                    if (!cName.trim()) return setContError(common.required);
                    if (emailBad) return setContError(common.invalidEmail);
                    setContError('');
                    setContSent(true);
                    showToast(cont.toast);
                  }}>
                  {contSent ? cont.sent : cont.btn}
                </button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {cards.map((c, i) => (
                <div key={i} style={{ border: `1px solid ${C.border}`, borderRadius: 16, padding: '22px 24px', background: C.bg }}>
                  <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 8 }}>{c.l}</div>
                  <div style={{ fontSize: 16, fontWeight: 600, whiteSpace: 'pre-line', lineHeight: 1.6 }}>{c.v}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  };

  const loginPage = () => {
    const lo = log;
    const emailBad = !/\S+@\S+\.\S+/.test(lEmail);
    const passBad = lPass.length < 8;
    const onSubmit = () => {
      if (emailBad) { setLError(lo.errEmail || common.invalidEmail); return; }
      if (passBad) { setLError(lo.errPass || 'La contraseña debe tener al menos 8 caracteres.'); return; }
      setLError('');
      showToast(lo.success || 'Sesión iniciada');
    };
    return (
      <div>
        <DarkHeader title={lo.title || common.signin} sub={lo.sub} />
        <section style={{ background: C.bg, padding: '56px 32px 96px' }}>
          <div style={{ ...wrap, maxWidth: 460 }}>
            <div style={{ ...cardBox, padding: 36 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <label>
                  <span style={labelStyle}>{lo.email || 'Correo electrónico'}</span>
                  <input type="email" value={lEmail} onChange={e => setLEmail(e.target.value)} placeholder={lo.emailPh || 'nombre@empresa.com'} style={field(lError && emailBad)} />
                </label>
                <label>
                  <span style={labelStyle}>{lo.password || 'Contraseña'}</span>
                  <input type="password" value={lPass} onChange={e => setLPass(e.target.value)} placeholder={lo.passwordPh || '••••••••'} style={field(lError && passBad)} />
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 14, color: C.text }}>
                    <input type="checkbox" checked={lRemember} onChange={e => setLRemember(e.target.checked)} style={{ width: 18, height: 18, accentColor: C.blue, cursor: 'pointer' }} />
                    {lo.remember || 'Recordarme'}
                  </label>
                  <button type="button" onClick={() => go('contact')} style={{ ...linkBtn, marginLeft: 'auto' }}>{lo.forgot || '¿Olvidó su contraseña?'}</button>
                </div>
                {lError && <InlineError text={lError} />}
                <button type="button" onClick={onSubmit} style={{ ...primaryBtn, padding: 16, marginTop: 4 }}>{lo.signinBtn || common.signin}</button>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', fontSize: 14, color: C.text }}>
                  <span>{lo.noAccount || '¿No tiene cuenta?'}</span>
                  <button type="button" onClick={() => go('contact')} style={linkBtn}>{lo.createLink || 'Crear cuenta'}</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  const faqPage = () => {
    const faq = t.faq || {};
    return (
      <div>
        <DarkHeader title={faq.title} sub={faq.sub} />
        <section style={{ background: C.white, padding: '64px 32px 88px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 38 }}>
            {(faq.groups || []).map((g, gi) => (
              <div key={gi}>
                <h2 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 22, margin: '0 0 16px' }}>{g.t}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {(g.items || []).map((q, qi) => {
                    const key = `${gi}-${qi}`;
                    const open = faqOpen === key;
                    return (
                      <div key={qi} style={{ border: `1px solid ${C.border}`, borderRadius: 14, overflow: 'hidden' }}>
                        <button type="button" aria-expanded={open} onClick={() => setFaqOpen(open ? null : key)}
                          style={{ width: '100%', textAlign: 'left', background: C.white, border: 'none', padding: '20px 22px', cursor: 'pointer', display: 'flex', gap: 16, alignItems: 'center', fontFamily: 'inherit' }}>
                          <span style={{ flex: 1, fontSize: 16, fontWeight: 600, color: C.navy }}>{q.q}</span>
                          <span style={{ fontSize: 20, color: C.blue, lineHeight: 1 }}>{open ? '−' : '+'}</span>
                        </button>
                        {open && <div style={{ padding: '0 22px 22px', fontSize: 15, lineHeight: 1.75, color: C.text }}>{q.a}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  };

  const pages = {
    home: homePage, services: servicesPage, track: trackPage, quote: quotePage, pickup: pickupPage,
    coverage: coveragePage, how: howPage, about: aboutPage, contact: contactPage, faq: faqPage, login: loginPage
  };

  return (
    <div style={{ width: '100%', overflowX: 'hidden', background: C.white, color: C.navy, fontFamily: FONT_BODY }}>
      <header style={{ position: 'sticky', top: 0, zIndex: 60, background: 'rgba(255,255,255,.96)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ ...wrap, padding: '14px 32px', display: 'flex', alignItems: 'center', gap: 22 }}>
          <button type="button" onClick={() => go('home')} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', flex: '0 0 auto', fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 20, color: C.navy, letterSpacing: '.02em' }}>TR3SLOG</button>
          <nav style={{ display: isMobile ? 'none' : 'flex', alignItems: 'center', gap: 22, marginLeft: 'auto' }}>{NAV_KEYS.map(k => navButton(k, false))}</nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 2, padding: 4, border: `1px solid ${C.border}`, borderRadius: 100, flex: '0 0 auto' }}>
            {LANGS.map(codeStr => {
              const on = codeStr === lang;
              const d = all[codeStr] || {};
              return (
                <button key={codeStr} type="button" onClick={() => pickLang(codeStr)} title={d.name}
                  style={{ padding: '7px 12px', border: 'none', borderRadius: 100, fontSize: 12, fontWeight: 600, cursor: 'pointer', background: on ? C.navy : 'transparent', color: on ? C.white : C.text, fontFamily: 'inherit' }}>{d.label || codeStr}</button>
              );
            })}
          </div>
          <div style={{ display: isMobile ? 'none' : 'flex', alignItems: 'center', gap: 10, flex: '0 0 auto' }}>
            <button type="button" onClick={() => go('login')} style={{ ...outlineBtn, padding: '12px 18px', fontSize: 13 }}>{common.signin}</button>
            <button type="button" onClick={() => go('quote')} style={{ ...primaryBtn, padding: '13px 20px', fontSize: 13 }}>{common.quote}</button>
          </div>
          <button type="button" onClick={() => setMenuOpen(v => !v)} aria-label="Menu"
            style={{ display: isMobile ? 'flex' : 'none', marginLeft: 'auto', alignItems: 'center', justifyContent: 'center', width: 46, height: 46, border: `1.5px solid ${C.border}`, borderRadius: 12, background: C.white, cursor: 'pointer', color: C.navy, flex: '0 0 auto' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
        {menuOpen && (
          <div style={{ borderTop: `1px solid ${C.border}`, background: C.white, padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>{ALL_KEYS.map(k => navButton(k, true))}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {LANGS.map(codeStr => {
                const on = codeStr === lang;
                const d = all[codeStr] || {};
                return (
                  <button key={codeStr} type="button" onClick={() => pickLang(codeStr)}
                    style={{ flex: 1, padding: 13, border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', background: on ? C.navy : C.white, color: on ? C.white : C.text, fontFamily: 'inherit' }}>{d.name || codeStr}</button>
                );
              })}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button type="button" onClick={() => go('login')} style={{ ...outlineBtn, padding: 15 }}>{common.signin}</button>
              <button type="button" onClick={() => go('quote')} style={{ ...primaryBtn, padding: 15 }}>{common.quote}</button>
            </div>
          </div>
        )}
      </header>

      {(pages[page] || homePage)()}

      <section style={{ background: C.navy, padding: '78px 32px', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, background: 'repeating-linear-gradient(102deg,rgba(217,154,0,.14) 0 2px,transparent 2px 44px)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ ...h2Style, lineHeight: 1.2, color: C.white, margin: '0 0 14px', textWrap: 'balance' }}>{home.ctaTitle}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: '#C8D6EC', margin: '0 0 30px' }}>{home.ctaSub}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <button type="button" onClick={() => go('quote')} style={{ ...primaryBtn, padding: '16px 26px' }}>{home.ctaBtn1}</button>
            <button type="button" onClick={() => go('contact')} style={{ padding: '16px 26px', background: 'transparent', border: '1.5px solid rgba(255,255,255,.4)', borderRadius: 11, color: C.white, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>{home.ctaBtn2}</button>
          </div>
        </div>
      </section>

      <footer style={{ background: C.navy, color: C.white, padding: '66px 32px 28px', borderTop: '1px solid rgba(255,255,255,.12)' }}>
        <div style={wrap}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.1fr', gap: 34, paddingBottom: 38, borderBottom: '1px solid rgba(255,255,255,.14)' }}>
            <div>
              <div style={{ display: 'inline-flex', background: C.white, borderRadius: 10, padding: '12px 16px', marginBottom: 18, fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 18, color: C.navy }}>TR3SLOG</div>
              <p style={{ margin: '0 0 18px', fontSize: 14, lineHeight: 1.7, color: '#8FA8CC', maxWidth: 320 }}>{foot.tagline}</p>
              <div style={{ display: 'flex', gap: 8 }}>
                {LANGS.map(codeStr => {
                  const on = codeStr === lang;
                  const d = all[codeStr] || {};
                  return (
                    <button key={codeStr} type="button" onClick={() => pickLang(codeStr)}
                      style={{ padding: '9px 14px', border: '1px solid rgba(255,255,255,.24)', borderRadius: 100, background: on ? C.blue : 'transparent', color: C.white, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>{d.label || codeStr}</button>
                  );
                })}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: C.gold, marginBottom: 16 }}>{foot.colNav}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, alignItems: 'flex-start' }}>
                {ALL_KEYS.slice(0, 6).map(k => (
                  <button key={k} type="button" onClick={() => go(k)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 14, color: '#C8D6EC', fontFamily: 'inherit' }}>{nav[k]}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: C.gold, marginBottom: 16 }}>{foot.colServices}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, alignItems: 'flex-start' }}>
                {services.map((s, i) => (
                  <button key={i} type="button" onClick={() => go('services')} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', fontSize: 14, color: '#C8D6EC', fontFamily: 'inherit' }}>{s.t}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: C.gold, marginBottom: 16 }}>{foot.colContact}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 14, color: '#C8D6EC' }}>
                <span>+1 786 123 4567</span>
                <a href="mailto:info@tr3slog.com" style={{ color: '#C8D6EC', textDecoration: 'none' }}>info@tr3slog.com</a>
                <span style={{ whiteSpace: 'pre-line' }}>{(t.cont || {}).address}</span>
                <a href="https://wa.me/17861234567" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: C.gold, fontWeight: 600, textDecoration: 'none' }}>
                  <Icon spec="M20.5 3.5A11 11 0 003 18l-1 4 4-1a11 11 0 0014.5-17.5z" color="currentColor" size={15} />{(t.cont || {}).waT}
                </a>
                <a href="https://t.me/TR3SLOG" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#C8D6EC', fontWeight: 600, textDecoration: 'none' }}>
                  <Icon spec="M21 4L2.6 11.2l5.1 1.6M21 4l-3 15-6.3-4.6-4 2.4-.1-4M21 4L7.7 12.8" color="currentColor" size={15} />Telegram
                </a>
                <a href="https://discord.gg/tr3slog" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#C8D6EC', fontWeight: 600, textDecoration: 'none' }}>
                  <Icon spec="M8.6 6.6A12.6 12.6 0 0112 6.1c1.2 0 2.3.2 3.4.5M8.6 6.6c-2.5.7-4.2 2.1-4.9 4.3-.8 2.4-.7 4.8.4 6.5 1.2.9 2.6 1.5 4 1.8l.8-1.6M15.4 6.6c2.5.7 4.2 2.1 4.9 4.3.8 2.4.7 4.8-.4 6.5-1.2.9-2.6 1.5-4 1.8l-.8-1.6|circle:9.5,13,1.1|circle:14.5,13,1.1" color="currentColor" size={15} />Discord
                </a>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', paddingTop: 22 }}>
            <span style={{ fontSize: 12, color: '#8FA8CC' }}>{foot.rights}</span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 18 }}>
              {['privacy', 'terms'].map(k => (
                <button key={k} type="button" onClick={() => setLegal(k)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 12, color: '#8FA8CC', fontFamily: 'inherit' }}>{foot[k]}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {legal && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(0,27,69,.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ background: C.white, borderRadius: 18, maxWidth: 600, width: '100%', padding: 34, boxShadow: '0 40px 90px rgba(0,10,30,.4)' }}>
            <h3 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 25, margin: '0 0 16px' }}>{((t.legal || {})[legal] || {}).t}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: C.text, margin: '0 0 26px' }}>{((t.legal || {})[legal] || {}).b}</p>
            <button type="button" onClick={() => setLegal(null)} style={{ padding: '14px 24px', background: C.navy, border: 'none', borderRadius: 11, color: C.white, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>{common.close}</button>
          </div>
        </div>
      )}

      {toast && (
        <div role="status" style={{ position: 'fixed', right: 24, bottom: 24, zIndex: 90, maxWidth: 380, display: 'flex', gap: 12, alignItems: 'flex-start', background: C.white, color: C.navy, border: `1px solid ${C.border}`, borderLeft: `4px solid ${C.green}`, borderRadius: 14, padding: '18px 20px', boxShadow: '0 24px 60px rgba(0,27,69,.22)' }}>
          <Icon spec="circle:12,12,9|M8.5 12.5l2.5 2.5 4.5-5" color={C.green} size={20} />
          <span style={{ fontSize: 14, lineHeight: 1.6 }}>{toast}</span>
        </div>
      )}
    </div>
  );
}
