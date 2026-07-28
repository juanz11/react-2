import React, { useState } from 'react';
import {
  ModuleConsole,
  Website,
  PlatformApp,
  DriverApp,
  BusinessPortal,
  InternationalAndAdmin,
  CONFIGS,
} from '../index.jsx';

const BESPOKE = {
  website: { label: 'Website (sitio público)', render: () => <Website /> },
  platform: { label: 'Platform App', render: () => <PlatformApp /> },
  driver: { label: 'Driver App', render: () => <DriverApp /> },
  business: { label: 'Business Portal', render: () => <BusinessPortal /> },
  intl: { label: 'International & Admin', render: () => <InternationalAndAdmin /> },
};

const MODULE_KEYS = Object.keys(CONFIGS).sort();

export default function App() {
  const [sel, setSel] = useState('website');

  let view = null;
  if (BESPOKE[sel]) view = BESPOKE[sel].render();
  else if (CONFIGS[sel]) view = <ModuleConsole key={sel} config={CONFIGS[sel]} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '8px 14px',
        background: '#0b1b34', color: '#fff', fontFamily: 'system-ui, sans-serif',
        fontSize: 13, borderBottom: '1px solid #1e3a5f'
      }}>
        <strong style={{ letterSpacing: 0.5 }}>TR3SLOG · React</strong>
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          Módulo:
          <select
            value={sel}
            onChange={e => setSel(e.target.value)}
            style={{ padding: '4px 8px', borderRadius: 6, border: 'none', fontSize: 13 }}
          >
            <optgroup label="Apps">
              {Object.entries(BESPOKE).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </optgroup>
            <optgroup label="Módulos de consola">
              {MODULE_KEYS.map(k => (
                <option key={k} value={k}>{k}</option>
              ))}
            </optgroup>
          </select>
        </label>
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>{view}</div>
    </div>
  );
}
