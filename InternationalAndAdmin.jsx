/**
 * InternationalAndAdmin.jsx — international shipping + platform admin module.
 * React export of "TR3SLOG International and Admin.dc.html" (i18n pack `intl`).
 *
 * Screens: req · customs · cons · track · rates · integ · api · hooks ·
 * pricing · analytics. Identifiers, navigation and translation keys unchanged.
 *
 * Product rules kept: Venezuela stays in preparation (its country chips are
 * disabled), marketplace/carrier integrations that are not connected offer no
 * action, API secrets are shown once, and rate cards are reference values.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { C, FONT_HEAD, FONT_BODY, TONE, LANGS, LANG_STORE, card, sectionTitle, primaryBtn, outlineBtn } from './tokens.js';
import { NavIcon, Motif } from './blocks.jsx';

const OK = TONE.ok, WARN = TONE.warn, BAD = TONE.bad, NEUTRAL = TONE.neutral, INFO = TONE.info;
const ERR_BORDER = '#E0A0A0';
const CONS_CURRENT = 7;

export const NAV_ICONS = {
  req: 'M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18|circle:12,12,9',
  customs: 'M6 3h8l4 4v14H6zM14 3v4h4|M9 13h6M9 17h4',
  cons: 'M3 4h8v7H3zM13 4h8v7h-8zM8 13h8v7H8z',
  track: 'M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z|circle:12,10,2.6',
  rates: 'M4 19V5M4 19h16M8 15l3-4 3 3 4-6',
  integ: 'M9 3v6M15 3v6M4 9h16v6a4 4 0 01-4 4H8a4 4 0 01-4-4z',
  api: 'M8 4l-4 8 4 8M16 4l4 8-4 8M13 6l-2 12',
  hooks: 'M6 4v7a4 4 0 008 0V7|circle:18,18,3|M14 18H9a3 3 0 01-3-3',
  pricing: 'M3 7h18v10H3zM3 11h18|M8 15h3',
  analytics: 'M4 19V5M4 19h16M9 16V9M13 16v-4M17 16v-7'
};

export const NAV_GROUPS = [
  { key: 'intl', keys: ['req', 'customs', 'cons', 'track', 'rates'] },
  { key: 'integ', keys: ['integ', 'api', 'hooks'] },
  { key: 'admin', keys: ['pricing', 'analytics'] }
];

const SCREENS = ['req', 'customs', 'cons', 'track', 'rates', 'integ', 'api', 'hooks', 'pricing', 'analytics'];

const label = { display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 8 };
const eyebrow = { fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: C.textSecondary, marginBottom: 10 };
const field = invalid => ({ width: '100%', padding: '14px 15px', border: `1.5px solid ${invalid ? ERR_BORDER : C.border}`, borderRadius: 11, background: C.bg, fontSize: 15, color: C.navy, outline: 'none', font: 'inherit' });
const panelHead = { ...sectionTitle, padding: '18px 22px', borderBottom: `1px solid ${C.border}` };
const rowDivider = { borderTop: `1px solid ${C.divider}` };
const codeBox = { display: 'block', padding: '13px 15px', border: `1px solid ${C.border}`, borderRadius: 10, background: C.bg, fontSize: 13 };
const linkBtn = { background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: C.blue, font: 'inherit' };

function Pill({ tone, children }) {
  return <span style={{ display: 'inline-flex', padding: '5px 11px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: tone.bg, color: tone.fg, whiteSpace: 'nowrap' }}>{children}</span>;
}

function PickRow({ items, selected, onPick, small }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {(items || []).map((l, i) => {
        const on = selected === i;
        return (
          <button key={i} type="button" onClick={() => onPick(i)}
            style={{ padding: small ? '10px 13px' : '11px 14px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 100, background: on ? 'rgba(8,124,240,.08)' : C.white, color: on ? C.blueDark : C.text, fontSize: small ? 12 : 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
            {l}
          </button>
        );
      })}
    </div>
  );
}

function CheckRow({ items, map, onToggle }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {(items || []).map((l, i) => {
        const on = !!map[i];
        return (
          <button key={i} type="button" onClick={() => onToggle(i, !on)}
            style={{ display: 'flex', gap: 9, alignItems: 'center', padding: '11px 14px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 100, background: on ? 'rgba(8,124,240,.06)' : C.white, color: on ? C.blueDark : C.text, fontSize: 12, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
            <span style={{ width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${on ? C.blue : C.border}`, background: on ? C.blue : C.white, color: C.white, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{on ? '✓' : ''}</span>
            {l}
          </button>
        );
      })}
    </div>
  );
}

function InlineError({ text }) {
  return (
    <div role="alert" style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, fontWeight: 500, color: '#C0392B' }}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.2v.1" /></svg>{text}
    </div>
  );
}

function PageHead({ title, sub, motif }) {
  return (
    <>
      {motif && <Motif />}
      <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 30, letterSpacing: '-.02em', margin: '0 0 8px' }}>{title}</h1>
      {sub && <p style={{ margin: '0 0 22px', fontSize: 15, color: C.text }}>{sub}</p>}
    </>
  );
}

function Grid({ cols, gap = 16, children, style }) {
  return <div style={{ display: 'grid', gridTemplateColumns: cols, gap, alignItems: 'start', ...style }}>{children}</div>;
}

export default function InternationalAndAdmin({ startScreen = 'req', dict = null, lang: langProp = null }) {
  const [lang, setLang] = useState(langProp || 'es');
  const [screen, setScreen] = useState(SCREENS.indexOf(startScreen) >= 0 ? startScreen : 'req');
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  const [origin, setOrigin] = useState(0);
  const [dest, setDest] = useState(1);
  const [purpose, setPurpose] = useState(0);
  const [service, setService] = useState(0);
  const [mode, setMode] = useState(0);
  const [reqSender, setReqSender] = useState('');
  const [reqRecipient, setReqRecipient] = useState('');
  const [reqValue, setReqValue] = useState('');
  const [reqError, setReqError] = useState(false);

  const [consSelected, setConsSelected] = useState({ 'PKG-88412': true, 'PKG-88407': true });
  const [consPref, setConsPref] = useState(0);
  const [consRepack, setConsRepack] = useState(0);
  const [consApproved, setConsApproved] = useState(false);

  const [apiScopes, setApiScopes] = useState({ 0: true, 3: true });
  const [apiEnv, setApiEnv] = useState(1);
  const [secretShown, setSecretShown] = useState(false);

  const [hookUrl, setHookUrl] = useState('https://api.suempresa.com/tr3slog');
  const [hookEvents, setHookEvents] = useState({ 0: true, 3: true, 4: true });
  const [hookActive, setHookActive] = useState(true);
  const [hookError, setHookError] = useState(false);

  const [approvalStage, setApprovalStage] = useState(1);
  const [toast, setToast] = useState('');
  const toastRef = useRef(null);

  useEffect(() => {
    if (langProp) return;
    let saved = null;
    try { saved = window.localStorage.getItem(LANG_STORE); } catch (e) { /* storage unavailable */ }
    const nl = (navigator.language || '').toLowerCase();
    setLang(LANGS.indexOf(saved) >= 0 ? saved : nl.indexOf('zh') === 0 ? 'zh-CN' : nl.indexOf('en') === 0 ? 'en' : 'es');
  }, [langProp]);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => () => clearTimeout(toastRef.current), []);

  const showToast = useCallback(text => {
    setToast(text);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(''), 5000);
  }, []);

  const pickLang = useCallback(code => {
    try { window.localStorage.setItem(LANG_STORE, code); } catch (e) { /* storage unavailable */ }
    setLang(code);
    setMenuOpen(false);
  }, []);

  const go = useCallback(next => {
    setScreen(next);
    setMenuOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const all = dict || (typeof window !== 'undefined' ? window.TR3S_I18N : null) || {};
  const t = all[lang] || all.es || all.en || {};
  const i = t.intl || {};
  const shell = i.shell || { section: {} };
  const common = i.common || {};
  const docTone = useMemo(() => ({ approved: OK, review: INFO, pending: WARN }), []);

  const countryChips = (sel, set) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {((i.req && i.req.countries) || []).map((c, idx) => {
        const on = sel === idx;
        return (
          <button key={idx} type="button" disabled={!!c.future} onClick={() => { if (!c.future) set(idx); }}
            style={{
              padding: '11px 14px', borderRadius: 100, fontSize: 13, fontWeight: 600, font: 'inherit',
              cursor: c.future ? 'not-allowed' : 'pointer',
              border: `1.5px solid ${c.future ? 'rgba(217,154,0,.5)' : on ? C.blue : C.border}`,
              background: c.future ? 'rgba(217,154,0,.07)' : on ? 'rgba(8,124,240,.08)' : C.white,
              color: c.future ? C.goldText : on ? C.blueDark : C.text
            }}>
            {c.future ? `${c.n} · ${common.future}` : c.n}
          </button>
        );
      })}
    </div>
  );

  /* ---------- screens ---------- */

  const reqScreen = () => {
    const r = i.req || { f: {} };
    const fields = [
      { l: r.f.sender, ph: r.f.senderPh, span: 2, value: reqSender, set: setReqSender, invalid: reqError && !reqSender.trim() },
      { l: r.f.recipient, ph: r.f.recipientPh, span: 2, value: reqRecipient, set: setReqRecipient, invalid: reqError && !reqRecipient.trim() },
      { l: r.f.cargo, ph: r.f.cargoPh, span: 1, value: '', set: null, invalid: false },
      { l: r.f.value, ph: r.f.valuePh, span: 1, value: reqValue, set: setReqValue, invalid: reqError && !reqValue.trim() }
    ];
    return (
      <div style={{ maxWidth: 1060 }}>
        <PageHead motif title={r.title} sub={r.sub} />
        <Grid cols="1.3fr .7fr">
          <div style={{ ...card, padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Grid cols="1fr 1fr" gap={18}>
              <div><div style={eyebrow}>{r.originT}</div>{countryChips(origin, setOrigin)}</div>
              <div><div style={eyebrow}>{r.destT}</div>{countryChips(dest, setDest)}</div>
            </Grid>
            <div style={{ border: '1px dashed rgba(217,154,0,.5)', background: 'rgba(217,154,0,.07)', borderRadius: 12, padding: 14, fontSize: 13, color: C.goldText, lineHeight: 1.6 }}>{r.futureNote}</div>
            <Grid cols="1fr 1fr">
              {fields.map((f, idx) => (
                <label key={idx} style={{ gridColumn: `span ${f.span}` }}>
                  <span style={label}>{f.l}</span>
                  <input value={f.value} placeholder={f.ph} onChange={e => f.set && f.set(e.target.value)} style={field(f.invalid)} />
                </label>
              ))}
            </Grid>
            <Grid cols="repeat(3,1fr)">
              <div><div style={eyebrow}>{r.f.purpose}</div><PickRow small items={r.purposes} selected={purpose} onPick={setPurpose} /></div>
              <div><div style={eyebrow}>{r.f.service}</div><PickRow small items={r.services} selected={service} onPick={setService} /></div>
              <div><div style={eyebrow}>{r.f.mode}</div><PickRow small items={r.modes} selected={mode} onPick={setMode} /></div>
            </Grid>
            {reqError && <InlineError text={common.required} />}
            <button type="button" style={{ ...primaryBtn, alignSelf: 'flex-start', padding: '15px 24px' }}
              onClick={() => {
                if (!reqSender.trim() || !reqRecipient.trim() || !reqValue.trim()) return setReqError(true);
                setReqError(false);
                showToast(r.quoted);
              }}>
              {r.quote}
            </button>
          </div>
          <div style={card}>
            <div style={panelHead}>{r.docsT}</div>
            {(r.docs || []).map((doc, idx) => (
              <div key={idx} style={{ ...rowDivider, padding: '15px 22px', display: 'flex', gap: 12, alignItems: 'center' }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth={1.7} style={{ flex: '0 0 auto' }}><path d="M6 3h8l4 4v14H6zM14 3v4h4" /></svg>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{doc}</span>
              </div>
            ))}
          </div>
        </Grid>
      </div>
    );
  };

  const customsScreen = () => {
    const c = i.customs || { f: {} };
    const fields = ['desc', 'qty', 'value', 'origin', 'hs'];
    return (
      <div style={{ maxWidth: 1060 }}>
        <PageHead title={c.title} sub={c.sub} />
        <Grid cols="1.3fr .7fr">
          <div style={{ ...card, padding: 24 }}>
            <div style={{ ...sectionTitle, marginBottom: 18 }}>{c.lineT}</div>
            <Grid cols="1fr 1fr">
              {fields.map(k => (
                <label key={k} style={{ gridColumn: `span ${k === 'desc' ? 2 : 1}` }}>
                  <span style={label}>{c.f[k]}</span>
                  <input placeholder={c.f[`${k}Ph`]} style={field(false)} />
                </label>
              ))}
            </Grid>
            <div style={{ marginTop: 18, paddingTop: 18, borderTop: `1px solid ${C.divider}` }}>
              <div style={eyebrow}>{c.attachT}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(c.attach || []).map((a, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '13px 15px', border: `1px solid ${C.border}`, borderRadius: 11 }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth={1.7} style={{ flex: '0 0 auto' }}><path d="M21 12l-8.5 8.5a4 4 0 01-6-6L14 6.5a3 3 0 014 4l-7.5 7.5" /></svg>
                    <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{a}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: C.blue }}>{common.view}</span>
                  </div>
                ))}
              </div>
            </div>
            <button type="button" onClick={() => showToast(c.submitted)} style={{ ...primaryBtn, marginTop: 20, padding: '15px 24px' }}>{c.submit}</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={card}>
              <div style={panelHead}>{c.docsT}</div>
              {(c.docs || []).map((d, idx) => {
                const tone = docTone[d.st] || NEUTRAL;
                return (
                  <div key={idx} style={{ ...rowDivider, padding: '15px 22px', display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{d.n}</span>
                    <Pill tone={tone}>{common[d.st] || d.st}</Pill>
                  </div>
                );
              })}
            </div>
            <div style={{ ...card, padding: 20 }}>
              <div style={eyebrow}>{c.reviewT}</div>
              <div style={{ fontSize: 13, lineHeight: 1.7, color: C.text }}>{c.reviewNote}</div>
            </div>
          </div>
        </Grid>
      </div>
    );
  };

  const consScreen = () => {
    const c = i.cons || {};
    const firstSt = ((c.incoming || [])[0] || {}).st;
    const count = Object.keys(consSelected).filter(k => consSelected[k]).length;
    return (
      <div style={{ maxWidth: 1060 }}>
        <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 30, letterSpacing: '-.02em', margin: '0 0 20px' }}>{c.title}</h1>
        <Grid cols="1.25fr .75fr">
          <div style={card}>
            <div style={{ padding: '18px 22px', borderBottom: `1px solid ${C.border}` }}>
              <div style={sectionTitle}>{c.incomingT}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 6 }}>{c.selectNote}</div>
            </div>
            {(c.incoming || []).map((p, idx) => {
              const on = !!consSelected[p.id];
              const verifying = p.st !== firstSt;
              return (
                <div key={idx} style={{ ...rowDivider, padding: '15px 22px', display: 'flex', gap: 14, alignItems: 'center' }}>
                  <button type="button" role="checkbox" aria-checked={on} aria-label={p.id}
                    onClick={() => setConsSelected(prev => ({ ...prev, [p.id]: !on }))}
                    style={{ width: 20, height: 20, border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 5, background: on ? C.blue : C.white, color: C.white, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>
                    {on ? '✓' : ''}
                  </button>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 13 }}>{p.id}</div>
                    <div style={{ fontSize: 12, color: C.textSecondary }}>{p.desc} · {p.w}</div>
                  </div>
                  <Pill tone={verifying ? WARN : OK}>{p.st}</Pill>
                </div>
              );
            })}
            <div style={{ padding: '18px 22px', borderTop: `1px solid ${C.border}`, background: C.bg, display: 'flex', flexWrap: 'wrap', gap: 18 }}>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>{c.weight}</div>
                <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 16, marginTop: 4 }}>{c.weightVal}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>{c.dims}</div>
                <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 16, marginTop: 4 }}>{c.dimsVal}</div>
              </div>
              <div style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 600, color: C.blueDark, alignSelf: 'center' }}>{count} {c.selected}</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ ...card, padding: 22 }}>
              <div style={eyebrow}>{c.prefsT}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
                {(c.prefs || []).map((l, idx) => {
                  const on = consPref === idx;
                  return (
                    <button key={idx} type="button" onClick={() => setConsPref(idx)}
                      style={{ textAlign: 'left', padding: '13px 15px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 11, background: on ? 'rgba(8,124,240,.08)' : C.white, color: on ? C.blueDark : C.text, fontSize: 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>{l}</button>
                  );
                })}
              </div>
              <div style={eyebrow}>{c.repackT}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {(c.repack || []).map((l, idx) => {
                  const on = consRepack === idx;
                  return (
                    <button key={idx} type="button" onClick={() => setConsRepack(idx)}
                      style={{ textAlign: 'left', padding: '13px 15px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 11, background: on ? 'rgba(8,124,240,.08)' : C.white, color: on ? C.blueDark : C.text, fontSize: 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>{l}</button>
                  );
                })}
              </div>
            </div>
            <div style={{ ...card, padding: 22 }}>
              <div style={eyebrow}>{c.chargesT}</div>
              {(c.charges || []).map((ch, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '7px 0', color: C.text }}>
                  <span>{ch.l}</span><span style={{ fontWeight: 600, color: C.navy }}>{ch.v}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
                <span style={{ fontWeight: 600 }}>{c.total}</span>
                <span style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 18 }}>{c.totalVal}</span>
              </div>
              <button type="button" onClick={() => { setConsApproved(true); showToast(c.approved); }} style={{ ...primaryBtn, marginTop: 18, width: '100%', padding: 15 }}>{c.approve}</button>
              {consApproved && (
                <button type="button" onClick={() => showToast(`${c.createShipment} · CN-0421`)} style={{ ...outlineBtn, marginTop: 10, width: '100%', padding: 15 }}>{c.createShipment}</button>
              )}
            </div>
          </div>
        </Grid>
      </div>
    );
  };

  const trackScreen = () => {
    const tr = i.track || {};
    return (
      <div style={{ maxWidth: 1060 }}>
        <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 30, letterSpacing: '-.02em', margin: '0 0 6px' }}>{tr.title}</h1>
        <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 15, color: C.text, marginBottom: 22 }}>{tr.guide}</div>
        <Grid cols="1.25fr .75fr">
          <div style={{ ...card, padding: 24 }}>
            <div style={{ ...sectionTitle, marginBottom: 20 }}>{tr.stagesT}</div>
            {(tr.stages || []).map((l, idx) => {
              const done = idx < CONS_CURRENT, current = idx === CONS_CURRENT;
              return (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '24px 1fr', gap: 16 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ width: 13, height: 13, borderRadius: '50%', background: done ? C.blue : current ? C.gold : C.white, border: `3px solid ${idx <= CONS_CURRENT ? 'rgba(8,124,240,.18)' : C.border}`, flex: '0 0 auto' }} />
                    <span style={{ flex: 1, width: 2, background: done ? C.blue : C.border, minHeight: 22 }} />
                  </div>
                  <div style={{ paddingBottom: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 14, color: idx <= CONS_CURRENT ? C.navy : C.textMuted }}>{l}</span>
                    {current && <Pill tone={WARN}>{tr.currentT}</Pill>}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ ...card, padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>{tr.locationT}</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{tr.location}</div>
              </div>
              <div style={{ borderTop: `1px solid ${C.divider}`, paddingTop: 14 }}>
                <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>{tr.etaT}</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{tr.eta}</div>
              </div>
            </div>
            <div style={card}>
              <div style={panelHead}>{tr.docsT}</div>
              {(tr.docs || []).map((doc, idx) => (
                <div key={idx} style={{ ...rowDivider, padding: '14px 22px', display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{doc}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: C.blue }}>{common.download}</span>
                </div>
              ))}
            </div>
            <div style={{ ...card, padding: 22 }}>
              <div style={eyebrow}>{tr.chargesT}</div>
              {(tr.charges || []).map((ch, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '7px 0', color: C.text }}>
                  <span>{ch.l}</span><span style={{ fontWeight: 600, color: C.navy }}>{ch.v}</span>
                </div>
              ))}
            </div>
            <div style={{ ...card, border: '1px solid rgba(217,154,0,.45)', padding: 22 }}>
              <div style={{ ...eyebrow, color: C.goldText, marginBottom: 12 }}>{tr.excT}</div>
              {(tr.exc || []).map((e, idx) => (
                <div key={idx}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{e.t}</div>
                  <div style={{ fontSize: 12, color: '#6C5220', marginTop: 4, lineHeight: 1.6 }}>{e.d}</div>
                </div>
              ))}
            </div>
          </div>
        </Grid>
      </div>
    );
  };

  const ratesScreen = () => {
    const r = i.rates || {};
    const cols = '1.1fr 1.6fr 1fr .9fr';
    return (
      <div>
        <PageHead title={r.title} sub={r.sub} />
        <div style={{ ...card, marginBottom: 16 }}>
          <div style={{ overflowX: 'auto' }}>
            <div style={{ minWidth: 760 }}>
              <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '14px 22px', fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>
                {(r.cols || []).map((c, idx) => <span key={idx}>{c}</span>)}
              </div>
              {(r.rows || []).map((row, idx) => {
                const future = row.av === 'future';
                return (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '15px 22px', ...rowDivider, alignItems: 'center', fontSize: 13 }}>
                    <span style={{ fontFamily: FONT_HEAD, fontWeight: 600 }}>{row.n}</span>
                    <span style={{ color: C.text }}>{row.svc}</span>
                    <span style={{ color: C.text }}>{row.transit}</span>
                    <span style={{ justifySelf: 'start' }}><Pill tone={future ? WARN : OK}>{future ? common.future : common.active}</Pill></span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <Grid cols="repeat(3,1fr)" style={{ marginBottom: 16 }}>
          <div style={{ ...card, padding: 22 }}>
            <div style={{ ...eyebrow, marginBottom: 14 }}>{r.limitsT}</div>
            {(r.limits || []).map((l, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 13, padding: '7px 0', color: C.text }}>
                <span>{l.l}</span><span style={{ fontWeight: 600, color: C.navy, whiteSpace: 'nowrap' }}>{l.v}</span>
              </div>
            ))}
          </div>
          {[{ title: r.restrictedT, list: r.restricted, color: C.goldText, dot: C.gold }, { title: r.prohibitedT, list: r.prohibited, color: C.red, dot: '#C0392B' }].map((g, gi) => (
            <div key={gi} style={{ ...card, padding: 22 }}>
              <div style={{ ...eyebrow, color: g.color, marginBottom: 14 }}>{g.title}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {(g.list || []).map((x, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 13, color: C.text }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: g.dot, flex: '0 0 auto' }} />{x}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Grid>
        <div style={{ ...card, padding: 22, display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
          <div style={{ flex: '1 1 300px' }}>
            <div style={eyebrow}>{r.docsT}</div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 13, color: C.text }}>
              {(r.docsList || []).map((x, idx) => <span key={idx}>{x}</span>)}
            </div>
          </div>
          <div style={{ flex: '1 1 320px', fontSize: 12, lineHeight: 1.7, color: C.textSecondary }}>{r.disclaimer}</div>
        </div>
      </div>
    );
  };

  const integScreen = () => {
    const g = i.integ || {};
    const cols = '1.5fr 1fr 1fr 1.1fr 1fr';
    return (
      <div>
        <PageHead title={g.title} />
        <p style={{ margin: '0 0 22px', fontSize: 15, color: C.text, maxWidth: 720 }}>{g.note}</p>
        <div style={card}>
          <div style={{ overflowX: 'auto' }}>
            <div style={{ minWidth: 820 }}>
              <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '14px 22px', fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>
                {(g.cols || []).map((c, idx) => <span key={idx}>{c}</span>)}
              </div>
              {(g.items || []).map((r, idx) => {
                const connected = r.st === 'connected';
                return (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '15px 22px', ...rowDivider, alignItems: 'center', fontSize: 13 }}>
                    <span style={{ fontFamily: FONT_HEAD, fontWeight: 600 }}>{r.n}</span>
                    <span style={{ color: C.text }}>{r.cat}</span>
                    <span style={{ justifySelf: 'start' }}>
                      <Pill tone={connected ? OK : { bg: NEUTRAL.bg, fg: C.textMuted }}>{(g.statuses || {})[r.st]}</Pill>
                    </span>
                    <span style={{ color: C.text }}>{r.sync}</span>
                    <div style={{ display: 'flex', gap: 12, justifySelf: 'end', whiteSpace: 'nowrap' }}>
                      {connected
                        ? <button type="button" style={linkBtn} onClick={() => showToast(`${common.disconnect} · ${r.n}`)}>{common.disconnect}</button>
                        : <span style={{ fontSize: 12, color: C.textMuted }}>—</span>}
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

  const apiScreen = () => {
    const a = i.api || {};
    const cols = '1.4fr .9fr .9fr 1fr 1fr .7fr';
    return (
      <div style={{ maxWidth: 1060 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-end', marginBottom: 20 }}>
          <div>
            <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 30, letterSpacing: '-.02em', margin: '0 0 8px' }}>{a.title}</h1>
            <p style={{ margin: 0, fontSize: 15, color: C.text }}>{a.note}</p>
          </div>
          <button type="button" onClick={() => { setSecretShown(true); showToast(a.created); }} style={{ ...primaryBtn, marginLeft: 'auto', padding: '14px 20px' }}>{a.create}</button>
        </div>

        {secretShown && (
          <div style={{ background: C.white, border: '1px solid #C6E6D4', borderLeft: `4px solid ${C.green}`, borderRadius: 14, padding: 20, marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.greenText, marginBottom: 10 }}>{a.created}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <code style={{ ...codeBox, flex: '1 1 260px' }}>tr3s_live_sk_9f2b71c48ad35e60</code>
              <button type="button" onClick={() => showToast(common.copy)} style={{ ...outlineBtn, padding: '13px 18px', fontSize: 13 }}>{common.copy}</button>
            </div>
          </div>
        )}

        <Grid cols="1.35fr .65fr">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={card}>
              <div style={{ overflowX: 'auto' }}>
                <div style={{ minWidth: 720 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '14px 22px', fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>
                    {(a.cols || []).map((c, idx) => <span key={idx}>{c}</span>)}
                  </div>
                  {(a.keys || []).map((k, idx) => (
                    <div key={idx} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '15px 22px', ...rowDivider, alignItems: 'center', fontSize: 13 }}>
                      <code style={{ fontSize: 12 }}>{k.id}</code>
                      <span style={{ color: C.text }}>{k.env}</span>
                      <span style={{ color: C.text }}>{k.scopes}</span>
                      <span style={{ color: C.text }}>{k.created}</span>
                      <span style={{ color: C.text }}>{k.used}</span>
                      <button type="button" onClick={() => showToast(`${a.revoked} ${k.id}`)} style={{ ...linkBtn, justifySelf: 'end', color: C.red, whiteSpace: 'nowrap' }}>{common.revoke}</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ ...card, padding: 22 }}>
              <div style={{ ...eyebrow, marginBottom: 12 }}>{a.scopesT}</div>
              <CheckRow items={a.scopes} map={apiScopes} onToggle={(idx, v) => setApiScopes(p => ({ ...p, [idx]: v }))} />
              <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
                {(a.envs || []).map((l, idx) => {
                  const on = apiEnv === idx;
                  return (
                    <button key={idx} type="button" onClick={() => setApiEnv(idx)}
                      style={{ padding: '11px 16px', border: `1.5px solid ${on ? C.blue : C.border}`, borderRadius: 100, background: on ? 'rgba(8,124,240,.08)' : C.white, color: on ? C.blueDark : C.text, fontSize: 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>{l}</button>
                  );
                })}
              </div>
            </div>
            <div style={card}>
              <div style={panelHead}>{a.auditT}</div>
              {(a.audit || []).map((x, idx) => (
                <div key={idx} style={{ ...rowDivider, padding: '15px 22px' }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{x.t}</div>
                  <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 3 }}>{x.m}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ ...card, border: '1px solid rgba(217,154,0,.45)', padding: 20 }}>
            <div style={{ ...eyebrow, color: C.goldText, marginBottom: 10 }}>{a.secretOnce}</div>
            <div style={{ fontSize: 13, lineHeight: 1.7, color: '#6C5220' }}>{a.warning}</div>
          </div>
        </Grid>
      </div>
    );
  };

  const hooksScreen = () => {
    const h = i.hooks || {};
    const invalidUrl = () => hookUrl.indexOf('https://') !== 0;
    return (
      <div style={{ maxWidth: 1060 }}>
        <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 30, letterSpacing: '-.02em', margin: '0 0 20px' }}>{h.title}</h1>
        <Grid cols="1.25fr .75fr">
          <div style={{ ...card, padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={label} htmlFor="hook-url">{h.urlT}</label>
              <input id="hook-url" value={hookUrl} placeholder={h.urlPh} onChange={e => { setHookUrl(e.target.value); setHookError(false); }} style={field(hookError)} />
              {hookError && <div style={{ marginTop: 10 }}><InlineError text={h.urlErr} /></div>}
            </div>
            <div>
              <div style={eyebrow}>{h.eventsT}</div>
              <CheckRow items={h.events} map={hookEvents} onToggle={(idx, v) => setHookEvents(p => ({ ...p, [idx]: v }))} />
            </div>
            <Grid cols="1fr 1fr">
              <div>
                <div style={eyebrow}>{h.secretT}</div>
                <code style={codeBox}>{h.secret}</code>
              </div>
              <div>
                <div style={eyebrow}>{h.activeT}</div>
                <button type="button" role="switch" aria-checked={hookActive} onClick={() => setHookActive(v => !v)}
                  style={{ display: 'flex', gap: 12, alignItems: 'center', background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit' }}>
                  <span style={{ width: 44, height: 26, borderRadius: 100, background: hookActive ? C.blue : C.border, position: 'relative', flex: '0 0 auto' }}>
                    <span style={{ position: 'absolute', top: 3, left: hookActive ? 21 : 3, width: 20, height: 20, borderRadius: '50%', background: C.white }} />
                  </span>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{hookActive ? common.active : common.inactive}</span>
                </button>
              </div>
            </Grid>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" onClick={() => (invalidUrl() ? setHookError(true) : showToast(h.tested))} style={{ ...outlineBtn, padding: '14px 20px' }}>{h.test}</button>
              <button type="button" onClick={() => (invalidUrl() ? setHookError(true) : showToast(h.saved))} style={{ ...primaryBtn, marginLeft: 'auto' }}>{common.save}</button>
            </div>
          </div>
          <div style={card}>
            <div style={panelHead}>{h.attemptsT}</div>
            {(h.attempts || []).map((x, idx) => (
              <div key={idx} style={{ ...rowDivider, padding: '15px 22px', display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{x.e}</div>
                  <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>{x.d} · HTTP {x.code}</div>
                </div>
                <Pill tone={x.st === 'ok' ? OK : BAD}>{(h.states || {})[x.st]}</Pill>
              </div>
            ))}
            <div style={{ ...rowDivider, padding: '16px 22px', fontSize: 12, color: C.textSecondary, lineHeight: 1.7 }}>{h.retryNote}</div>
          </div>
        </Grid>
      </div>
    );
  };

  const pricingScreen = () => {
    const p = i.pricing || {};
    const cols = '1.3fr .8fr .8fr .8fr 1fr 1.1fr 1fr .9fr';
    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-end', marginBottom: 20 }}>
          <div>
            <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 30, letterSpacing: '-.02em', margin: '0 0 8px' }}>{p.title}</h1>
            <p style={{ margin: 0, fontSize: 15, color: C.text }}>{p.sub}</p>
          </div>
          <button type="button" onClick={() => { setApprovalStage(s => Math.min(2, s + 1)); showToast(p.submitted); }} style={{ ...primaryBtn, marginLeft: 'auto', padding: '14px 20px' }}>{p.submitApproval}</button>
        </div>
        <div style={{ ...card, marginBottom: 16 }}>
          <div style={{ overflowX: 'auto' }}>
            <div style={{ minWidth: 1000 }}>
              <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '14px 22px', fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: C.textSecondary }}>
                {(p.cols || []).map((c, idx) => <span key={idx}>{c}</span>)}
              </div>
              {(p.rows || []).map((r, idx) => {
                const approved = r.st === 'approved';
                return (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '15px 22px', ...rowDivider, alignItems: 'center', fontSize: 13 }}>
                    <span style={{ fontFamily: FONT_HEAD, fontWeight: 600 }}>{r.svc}</span>
                    <span>{r.base}</span>
                    <span style={{ color: C.text }}>{r.dist}</span>
                    <span style={{ color: C.text }}>{r.weight}</span>
                    <span style={{ color: C.text }}>{r.zone}</span>
                    <span style={{ color: C.text }}>{r.sur}</span>
                    <span style={{ color: C.text }}>{r.eff}</span>
                    <span style={{ justifySelf: 'start' }}><Pill tone={approved ? OK : WARN}>{approved ? common.approved : common.pending}</Pill></span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <Grid cols="1.2fr .9fr .9fr">
          <div style={{ ...card, padding: 22 }}>
            <div style={{ ...eyebrow, marginBottom: 14 }}>{p.contractT}</div>
            {(p.contracts || []).map((c, idx) => (
              <div key={idx}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{c.n}</div>
                <div style={{ fontSize: 13, color: C.text, marginTop: 4 }}>{c.d}</div>
                <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4 }}>{c.eff}</div>
              </div>
            ))}
          </div>
          <div style={{ ...card, padding: 22 }}>
            <div style={{ ...eyebrow, marginBottom: 14 }}>{p.approvalT}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {(p.approvalSteps || []).map((l, idx) => {
                const done = idx < approvalStage, current = idx === approvalStage;
                return (
                  <div key={idx} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ width: 22, height: 22, borderRadius: '50%', background: done ? C.green : current ? C.gold : C.bg, color: done || current ? C.white : C.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flex: '0 0 auto' }}>{done ? '✓' : idx + 1}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: done || current ? C.navy : C.textMuted }}>{l}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ ...card, padding: 22 }}>
            <div style={{ ...eyebrow, marginBottom: 14 }}>{p.versionsT}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {(p.versions || []).map((v, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 13 }}>
                  <span style={{ fontFamily: FONT_HEAD, fontWeight: 700 }}>{v.v}</span>
                  <span style={{ color: C.textSecondary }}>{v.d}</span>
                  <span style={{ marginLeft: 'auto', color: C.text, whiteSpace: 'nowrap' }}>{v.who}</span>
                </div>
              ))}
            </div>
          </div>
        </Grid>
      </div>
    );
  };

  const analyticsScreen = () => {
    const a = i.analytics || {};
    return (
      <div>
        <PageHead title={a.title} sub={a.sub} />
        <Grid cols="1fr 1fr" style={{ marginBottom: 16 }}>
          {(a.groups || []).map((g, gi) => (
            <div key={gi} style={card}>
              <div style={panelHead}>{g.t}</div>
              {(g.items || []).map((l, idx) => (
                <div key={idx} style={{ ...rowDivider, padding: '15px 22px', display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{l}</span>
                  <button type="button" style={{ ...linkBtn, fontSize: 12 }} onClick={() => showToast(`${l} · PDF · ${a.exported}`)}>PDF</button>
                  <button type="button" style={{ ...linkBtn, fontSize: 12 }} onClick={() => showToast(`${l} · Excel · ${a.exported}`)}>Excel</button>
                </div>
              ))}
            </div>
          ))}
        </Grid>
        <Grid cols="1.2fr .8fr">
          <div style={card}>
            <div style={panelHead}>{a.scheduledT}</div>
            {(a.scheduled || []).map((s, idx) => (
              <div key={idx} style={{ ...rowDivider, padding: '15px 22px', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{s.n}</span>
                <span style={{ fontSize: 12, color: C.textSecondary }}>{s.f}</span>
                <span style={{ marginLeft: 'auto', fontSize: 12, color: C.text }}>{s.who}</span>
              </div>
            ))}
          </div>
          <div style={card}>
            <div style={panelHead}>{a.permsT}</div>
            {(a.perms || []).map((p, idx) => (
              <div key={idx} style={{ ...rowDivider, padding: '15px 22px', display: 'flex', gap: 12, alignItems: 'center' }}>
                <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{p.r}</span>
                <span style={{ fontSize: 12, color: C.text }}>{p.v}</span>
              </div>
            ))}
          </div>
        </Grid>
      </div>
    );
  };

  const screens = {
    req: reqScreen, customs: customsScreen, cons: consScreen, track: trackScreen, rates: ratesScreen,
    integ: integScreen, api: apiScreen, hooks: hooksScreen, pricing: pricingScreen, analytics: analyticsScreen
  };

  const navButton = (k, big) => {
    const on = screen === k;
    return (
      <button key={k} type="button" onClick={() => go(k)}
        style={{ display: 'flex', alignItems: 'center', gap: 11, padding: big ? 13 : '11px 13px', border: 'none', borderRadius: 10, background: on ? C.navy : 'transparent', color: on ? C.white : C.text, fontSize: big ? 15 : 14, fontWeight: on ? 600 : 500, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>
        <NavIcon spec={NAV_ICONS[k]} color={on ? C.white : C.textSecondary} />
        <span>{(i.nav || {})[k]}</span>
      </button>
    );
  };

  const langButtons = big => LANGS.map(code => {
    const on = code === lang;
    return (
      <button key={code} type="button" onClick={() => pickLang(code)}
        style={{ flex: 1, padding: big ? '12px 0' : '9px 0', border: `1px solid ${on ? C.navy : C.border}`, borderRadius: big ? 10 : 9, background: on ? C.navy : C.white, color: on ? C.white : C.text, fontSize: big ? 13 : 12, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>
        {(all[code] || {}).label || code}
      </button>
    );
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.bg, color: C.navy, fontFamily: FONT_BODY }}>
      <aside style={{ width: 272, flex: '0 0 272px', background: C.white, borderRight: `1px solid ${C.border}`, padding: '22px 18px', display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' }}>
        <div style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, display: 'flex', gap: 12, alignItems: 'center', background: C.bg }}>
          <span style={{ width: 36, height: 36, borderRadius: 9, background: C.navy, color: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 13, flex: '0 0 auto' }}>AD</span>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 13 }}>{shell.portal}</div>
            <div style={{ fontSize: 11, color: C.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{shell.account}</div>
          </div>
        </div>
        {NAV_GROUPS.map(g => (
          <div key={g.key}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: C.textMuted, margin: '0 6px 8px' }}>{(shell.section || {})[g.key]}</div>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>{g.keys.map(k => navButton(k, false))}</nav>
          </div>
        ))}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16, borderTop: `1px solid ${C.border}` }}>
          <div style={{ display: 'flex', gap: 4 }}>{langButtons(false)}</div>
          <button type="button" style={{ padding: 11, border: 'none', borderRadius: 10, background: 'none', color: C.textSecondary, fontSize: 13, fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>{shell.signout}</button>
        </div>
      </aside>

      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <header style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: '14px 28px', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 20 }}>
          <label style={{ flex: '1 1 300px', maxWidth: 460, display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', border: `1.5px solid ${C.border}`, borderRadius: 11, background: C.bg, cursor: 'text' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth={1.8}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4.5-4.5" /></svg>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder={shell.searchPh} aria-label={common.search}
              style={{ flex: 1, border: 'none', background: 'none', outline: 'none', fontSize: 14, color: C.navy, font: 'inherit' }} />
          </label>
          {(screen === 'api' || screen === 'pricing') && (
            <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 15px', border: '1px solid rgba(217,154,0,.45)', borderRadius: 100, background: 'rgba(217,154,0,.08)', fontSize: 12, fontWeight: 600, color: C.goldText, whiteSpace: 'nowrap' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.gold} strokeWidth={1.8} style={{ flex: '0 0 auto' }}><path d="M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7z" /></svg>
              {common.restricted}
            </span>
          )}
          <button type="button" onClick={() => setMenuOpen(v => !v)} aria-label="Menu"
            style={{ display: 'none', alignItems: 'center', justifyContent: 'center', width: 46, height: 46, border: `1.5px solid ${C.border}`, borderRadius: 11, background: C.white, cursor: 'pointer', color: C.navy, flex: '0 0 auto' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </header>

        {menuOpen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'rgba(0,27,69,.5)', backdropFilter: 'blur(3px)', display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ width: 'min(320px,88vw)', height: '100%', background: C.white, padding: '22px 18px', display: 'flex', flexDirection: 'column', gap: 18, overflowY: 'auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 15 }}>TR3SLOG</span>
                <button type="button" onClick={() => setMenuOpen(false)} aria-label={common.close}
                  style={{ marginLeft: 'auto', width: 40, height: 40, border: `1.5px solid ${C.border}`, borderRadius: 10, background: C.white, cursor: 'pointer', color: C.navy, fontSize: 18, lineHeight: 1 }}>✕</button>
              </div>
              {NAV_GROUPS.map(g => (
                <div key={g.key}>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: C.textMuted, margin: '0 0 8px' }}>{(shell.section || {})[g.key]}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>{g.keys.map(k => navButton(k, true))}</div>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>{langButtons(true)}</div>
            </div>
          </div>
        )}

        <main style={{ flex: 1, padding: 28 }}>{(screens[screen] || reqScreen)()}</main>
      </div>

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
