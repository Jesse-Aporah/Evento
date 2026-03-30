// src/utils/injectStyles.js
// Injects global CSS variables, resets, and utility classes into <head> once.

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #0f0f0e;
    --bg2:       #181815;
    --bg3:       #222220;
    --card:      #1c1c1a;
    --border:    #2e2e2b;
    --gold:      #d4a853;
    --gold2:     #e8c47a;
    --gold-dim:  rgba(212,168,83,0.12);
    --text:      #f0ede8;
    --text2:     #a09d96;
    --text3:     #6b6864;
    --green:     #27ae60;
    --red:       #e74c3c;
    --radius:    16px;
    --radius-sm: 10px;
    font-family: 'DM Sans', sans-serif;
  }

  body { background: var(--bg); color: var(--text); min-height: 100vh; }
  .serif { font-family: 'Playfair Display', serif; }
  ::selection { background: var(--gold); color: #000; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track  { background: var(--bg2); }
  ::-webkit-scrollbar-thumb  { background: var(--border); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--gold); }

  /* ── Animations ─────────────────────────────────────────── */
  @keyframes fadeUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes spin     { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }

  .fade-up   { animation: fadeUp 0.5s ease both; }
  .fade-up-1 { animation: fadeUp 0.5s .10s ease both; }
  .fade-up-2 { animation: fadeUp 0.5s .20s ease both; }
  .fade-up-3 { animation: fadeUp 0.5s .30s ease both; }
  .fade-up-4 { animation: fadeUp 0.5s .40s ease both; }

  /* ── Card hover ─────────────────────────────────────────── */
  .card-hover {
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  }
  .card-hover:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 60px rgba(0,0,0,.5), 0 0 0 1px var(--gold);
    border-color: var(--gold) !important;
  }

  /* ── Buttons ────────────────────────────────────────────── */
  .btn-primary {
    background: var(--gold); color: #000; border: none;
    padding: 12px 28px; border-radius: 8px;
    font-weight: 600; font-size: 14px; cursor: pointer;
    transition: all 0.2s ease; letter-spacing: 0.02em;
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 8px;
  }
  .btn-primary:hover   { background: var(--gold2); transform: translateY(-1px); box-shadow: 0 8px 25px rgba(212,168,83,.35); }
  .btn-primary:active  { transform: translateY(0); }
  .btn-primary:disabled { opacity:.5; cursor:not-allowed; transform:none; box-shadow:none; }

  .btn-outline {
    background: transparent; color: var(--gold); border: 1px solid var(--gold);
    padding: 11px 28px; border-radius: 8px;
    font-weight: 500; font-size: 14px; cursor: pointer;
    transition: all 0.2s ease; font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 8px;
  }
  .btn-outline:hover { background: var(--gold-dim); }

  .btn-ghost {
    background: transparent; color: var(--text2); border: 1px solid var(--border);
    padding: 10px 20px; border-radius: 8px;
    font-weight: 400; font-size: 14px; cursor: pointer;
    transition: all 0.2s ease; font-family: 'DM Sans', sans-serif;
  }
  .btn-ghost:hover { border-color: var(--text2); color: var(--text); }

  .btn-danger {
    background: transparent; color: var(--red); border: 1px solid rgba(231,76,60,.3);
    padding: 8px 16px; border-radius: 6px; font-size: 13px; cursor: pointer;
    transition: all 0.2s ease; font-family: 'DM Sans', sans-serif;
  }
  .btn-danger:hover { background: rgba(231,76,60,.1); border-color: var(--red); }

  .btn-sm { padding: 8px 16px !important; font-size: 13px !important; }

  /* ── Inputs ─────────────────────────────────────────────── */
  .input {
    width: 100%; background: var(--bg3); border: 1px solid var(--border);
    color: var(--text); padding: 12px 16px; border-radius: 8px;
    font-size: 14px; font-family: 'DM Sans', sans-serif;
    transition: border-color 0.2s, box-shadow 0.2s; outline: none;
  }
  .input:focus      { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(212,168,83,.15); }
  .input::placeholder { color: var(--text3); }
  .input.error      { border-color: var(--red); }
  select.input option { background: var(--bg2); }

  /* ── Tags / Badges ──────────────────────────────────────── */
  .tag {
    display: inline-flex; align-items: center;
    padding: 4px 10px; border-radius: 20px;
    font-size: 11px; font-weight: 600;
    letter-spacing: 0.04em; text-transform: uppercase;
  }
  .badge-music       { background: rgba(155,89,182,.2);  color: #c39bd3; border: 1px solid rgba(155,89,182,.3); }
  .badge-technology  { background: rgba(52,152,219,.2);  color: #7fb3d3; border: 1px solid rgba(52,152,219,.3); }
  .badge-food        { background: rgba(230,126,34,.2);  color: #f0a36e; border: 1px solid rgba(230,126,34,.3); }
  .badge-art         { background: rgba(231,76,60,.2);   color: #f1948a; border: 1px solid rgba(231,76,60,.3); }
  .badge-wellness    { background: rgba(39,174,96,.2);   color: #76c893; border: 1px solid rgba(39,174,96,.3); }
  .badge-business    { background: rgba(212,168,83,.2);  color: var(--gold); border: 1px solid rgba(212,168,83,.3); }
  .badge-default     { background: rgba(255,255,255,.07); color: var(--text2); border: 1px solid var(--border); }

  /* ── Misc ───────────────────────────────────────────────── */
  .divider { height: 1px; background: var(--border); margin: 24px 0; }

  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,.8); backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    z-index: 1000; padding: 20px;
    animation: fadeIn 0.2s ease;
  }
  .modal {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: var(--radius); width: 100%; max-width: 560px;
    max-height: 90vh; overflow-y: auto;
    animation: fadeUp 0.3s ease;
  }

  @media (max-width: 768px) {
    .hide-mobile  { display: none !important; }
    .mobile-full  { width: 100% !important; }
  }
  @media (min-width: 769px) {
    .hide-desktop { display: none !important; }
  }
`;

let injected = false;
export function injectGlobalStyles() {
  if (injected) return;
  injected = true;
  const el = document.createElement("style");
  el.textContent = CSS;
  document.head.appendChild(el);
}
