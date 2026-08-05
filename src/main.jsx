import React from 'react';
import { createRoot } from 'react-dom/client';

// Load every i18n pack (base + per-module) as side-effect scripts that
// populate window.TR3S_I18N before anything mounts.
const packs = import.meta.glob('../i18n/*.js', { eager: true });
void packs;

import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
