import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0a0a0f",
  surface: "#12121a",
  card: "#1a1a26",
  border: "#2a2a3a",
  accent: "#00f5c4",
  accentDim: "#00f5c420",
  accentGlow: "#00f5c440",
  purple: "#7c3aed",
  purpleDim: "#7c3aed20",
  text: "#f0f0ff",
  textMuted: "#7070a0",
  red: "#ff4d6d",
  gold: "#ffd700",
  white: "#ffffff",
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
`;

// ── Mock Data ──────────────────────────────────────────────────────────────
const MOCK_USER = {
  name: "Alex Rivera",
  handle: "@alexrivera",
  title: "Product Designer & Creative Director",
  avatar: "AR",
  plan: "Pro",
  totalScans: 3847,
  cards: [
    {
      id: "card-1",
      name: "Professional Card",
      url: "https://utap.io/alexrivera",
      nfcId: "NFC-A1B2C3",
      theme: "dark",
      scans: 2341,
      active: true,
      links: [
        { id: "l1", label: "Portfolio", url: "https://alex.design", icon: "🎨" },
        { id: "l2", label: "LinkedIn", url: "https://linkedin.com/in/alexrivera", icon: "💼" },
        { id: "l3", label: "Email", url: "mailto:alex@design.co", icon: "✉️" },
      ],
    },
    {
      id: "card-2",
      name: "Creative Studio",
      url: "https://utap.io/alexrivera-studio",
      nfcId: "NFC-D4E5F6",
      theme: "gradient",
      scans: 891,
      active: true,
      links: [
        { id: "l4", label: "Dribbble", url: "https://dribbble.com/alex", icon: "🏀" },
        { id: "l5", label: "Instagram", url: "https://instagram.com/alex.design", icon: "📸" },
      ],
    },
    {
      id: "card-3",
      name: "Event Card – Design Week",
      url: "https://utap.io/dw2024",
      nfcId: "NFC-G7H8I9",
      theme: "minimal",
      scans: 615,
      active: false,
      links: [],
    },
  ],
  stickers: [
    { id: "s1", name: "Café Table Sticker", location: "Blue Bottle Coffee", cardId: "card-1", scans: 234, active: true },
    { id: "s2", name: "Laptop Sticker", location: "Personal Laptop", cardId: "card-2", scans: 567, active: true },
    { id: "s3", name: "Conference Badge", location: "Design Week 2024", cardId: "card-3", scans: 89, active: false },
  ],
};

const SCAN_DATA = [12,18,24,31,28,45,52,48,60,72,65,80,91,85,78,95,102,88,76,94,110,98,87,104,120,115,108,132,125,118];

// ── CSS ────────────────────────────────────────────────────────────────────
const styles = `
  ${FONTS}
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: ${COLORS.bg};
    --surface: ${COLORS.surface};
    --card: ${COLORS.card};
    --border: ${COLORS.border};
    --accent: ${COLORS.accent};
    --accent-dim: ${COLORS.accentDim};
    --accent-glow: ${COLORS.accentGlow};
    --purple: ${COLORS.purple};
    --text: ${COLORS.text};
    --muted: ${COLORS.textMuted};
    --red: ${COLORS.red};
    --gold: ${COLORS.gold};
  }

  body { background: var(--bg); color: var(--text); font-family: 'Space Grotesk', sans-serif; min-height: 100vh; }

  .app { display: flex; min-height: 100vh; }

  /* SIDEBAR */
  .sidebar {
    width: 260px; min-height: 100vh; background: var(--surface);
    border-right: 1px solid var(--border); display: flex; flex-direction: column;
    position: fixed; top: 0; left: 0; bottom: 0; z-index: 100;
    transition: transform 0.3s ease;
  }
  .sidebar-logo {
    padding: 28px 24px 20px; display: flex; align-items: center; gap: 12px;
    border-bottom: 1px solid var(--border);
  }
  .logo-icon {
    width: 36px; height: 36px; background: var(--accent); border-radius: 10px;
    display: flex; align-items: center; justify-content: center; font-size: 18px;
    box-shadow: 0 0 20px var(--accent-glow); flex-shrink: 0;
  }
  .logo-text { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; color: var(--text); }
  .logo-tag { font-size: 10px; color: var(--accent); font-family: 'JetBrains Mono', monospace; letter-spacing: 2px; text-transform: uppercase; }

  .sidebar-user { padding: 20px 24px; border-bottom: 1px solid var(--border); }
  .user-avatar {
    width: 44px; height: 44px; background: linear-gradient(135deg, var(--accent), var(--purple));
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 15px; color: #000; flex-shrink: 0;
  }
  .user-info { display: flex; align-items: center; gap: 12px; }
  .user-name { font-weight: 600; font-size: 14px; }
  .user-handle { font-size: 12px; color: var(--muted); font-family: 'JetBrains Mono', monospace; }
  .plan-badge {
    display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px;
    background: linear-gradient(135deg, #ffd700, #ff8c00); border-radius: 20px;
    font-size: 10px; font-weight: 700; color: #000; margin-top: 4px;
  }

  .sidebar-nav { flex: 1; padding: 16px 12px; display: flex; flex-direction: column; gap: 2px; }
  .nav-section-label { font-size: 10px; color: var(--muted); letter-spacing: 2px; text-transform: uppercase; padding: 12px 12px 6px; font-family: 'JetBrains Mono', monospace; }
  .nav-item {
    display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 10px;
    cursor: pointer; transition: all 0.2s; font-size: 14px; color: var(--muted);
    border: 1px solid transparent; position: relative;
  }
  .nav-item:hover { background: var(--accent-dim); color: var(--text); }
  .nav-item.active { background: var(--accent-dim); color: var(--accent); border-color: var(--accent-glow); }
  .nav-item .nav-icon { font-size: 16px; width: 20px; text-align: center; }
  .nav-badge { margin-left: auto; background: var(--accent); color: #000; font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 20px; }

  .sidebar-footer { padding: 16px 24px; border-top: 1px solid var(--border); }
  .upgrade-btn {
    width: 100%; padding: 10px; background: linear-gradient(135deg, var(--purple), #a855f7);
    border: none; border-radius: 10px; color: white; font-size: 13px; font-weight: 600;
    cursor: pointer; transition: opacity 0.2s; font-family: 'Space Grotesk', sans-serif;
  }
  .upgrade-btn:hover { opacity: 0.85; }

  /* MAIN */
  .main { margin-left: 260px; flex: 1; min-height: 100vh; }
  .topbar {
    padding: 20px 32px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    background: var(--surface); position: sticky; top: 0; z-index: 50; backdrop-filter: blur(10px);
  }
  .topbar-title { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; }
  .topbar-sub { font-size: 13px; color: var(--muted); margin-top: 2px; }
  .topbar-actions { display: flex; align-items: center; gap: 12px; }

  .btn {
    display: inline-flex; align-items: center; gap: 8px; padding: 9px 18px;
    border-radius: 10px; font-size: 13px; font-weight: 600; cursor: pointer;
    transition: all 0.2s; border: none; font-family: 'Space Grotesk', sans-serif;
  }
  .btn-primary { background: var(--accent); color: #000; }
  .btn-primary:hover { box-shadow: 0 0 20px var(--accent-glow); transform: translateY(-1px); }
  .btn-ghost { background: transparent; color: var(--text); border: 1px solid var(--border); }
  .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
  .btn-danger { background: transparent; color: var(--red); border: 1px solid var(--red)30; }
  .btn-danger:hover { background: var(--red)15; }
  .btn-sm { padding: 6px 12px; font-size: 12px; }

  /* CONTENT */
  .content { padding: 32px; }

  /* STATS ROW */
  .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 32px; }
  .stat-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 20px;
    position: relative; overflow: hidden; transition: border-color 0.2s;
  }
  .stat-card:hover { border-color: var(--accent)50; }
  .stat-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, var(--accent), var(--purple));
  }
  .stat-label { font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; font-family: 'JetBrains Mono', monospace; }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800; }
  .stat-value.accent { color: var(--accent); }
  .stat-delta { font-size: 12px; color: var(--accent); margin-top: 4px; }
  .stat-icon { position: absolute; top: 16px; right: 16px; font-size: 24px; opacity: 0.3; }

  /* CARDS GRID */
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .section-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; }
  .section-sub { font-size: 13px; color: var(--muted); margin-top: 2px; }

  .cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; margin-bottom: 40px; }

  .nfc-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 20px;
    overflow: hidden; cursor: pointer; transition: all 0.25s; position: relative;
  }
  .nfc-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); border-color: var(--accent)40; }

  .nfc-card-preview {
    height: 160px; display: flex; align-items: center; justify-content: center;
    position: relative; overflow: hidden;
  }
  .preview-dark { background: linear-gradient(135deg, #0d0d1a 0%, #1a1a2e 100%); }
  .preview-gradient { background: linear-gradient(135deg, #7c3aed 0%, #00f5c4 100%); }
  .preview-minimal { background: linear-gradient(135deg, #1a1a26 0%, #2a2a3a 100%); }

  .preview-nfc-ring {
    width: 80px; height: 80px; border-radius: 50%; border: 2px solid;
    display: flex; align-items: center; justify-content: center; font-size: 30px;
    position: relative;
    animation: pulse-ring 2s ease-in-out infinite;
  }
  .preview-dark .preview-nfc-ring { border-color: var(--accent); color: var(--accent); box-shadow: 0 0 30px var(--accent-glow); }
  .preview-gradient .preview-nfc-ring { border-color: rgba(255,255,255,0.6); color: white; }
  .preview-minimal .preview-nfc-ring { border-color: var(--muted); color: var(--muted); }

  @keyframes pulse-ring {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.8; }
  }

  .preview-rings {
    position: absolute; border-radius: 50%; border: 1px solid;
    animation: expand-ring 2s ease-out infinite;
  }
  .ring-1 { width: 100px; height: 100px; animation-delay: 0s; }
  .ring-2 { width: 120px; height: 120px; animation-delay: 0.5s; }
  .ring-3 { width: 140px; height: 140px; animation-delay: 1s; }
  .preview-dark .preview-rings { border-color: var(--accent)30; }
  .preview-gradient .preview-rings { border-color: rgba(255,255,255,0.2); }
  .preview-minimal .preview-rings { border-color: var(--border); }

  @keyframes expand-ring {
    0% { transform: scale(0.8); opacity: 0.6; }
    100% { transform: scale(1.2); opacity: 0; }
  }

  .card-inactive-overlay {
    position: absolute; inset: 0; background: rgba(0,0,0,0.5); display: flex;
    align-items: center; justify-content: center; font-size: 12px; color: var(--muted);
    letter-spacing: 2px; text-transform: uppercase; backdrop-filter: blur(2px);
  }

  .nfc-card-body { padding: 16px 20px 20px; }
  .card-name-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
  .card-name { font-weight: 700; font-size: 15px; }
  .card-status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .dot-active { background: var(--accent); box-shadow: 0 0 6px var(--accent); }
  .dot-inactive { background: var(--muted); }

  .card-nfc-id { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--muted); margin-bottom: 12px; }
  .card-url { font-size: 12px; color: var(--accent); margin-bottom: 12px; font-family: 'JetBrains Mono', monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .card-stats-row { display: flex; gap: 16px; padding-top: 12px; border-top: 1px solid var(--border); }
  .card-stat { font-size: 12px; color: var(--muted); }
  .card-stat strong { color: var(--text); font-weight: 600; }

  .card-actions { display: flex; gap: 8px; padding-top: 12px; }

  /* ADD CARD */
  .add-card {
    border: 2px dashed var(--border); border-radius: 20px; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 12px; min-height: 300px;
    cursor: pointer; transition: all 0.2s; color: var(--muted);
  }
  .add-card:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-dim); }
  .add-card-icon { font-size: 36px; }
  .add-card-text { font-size: 14px; font-weight: 600; }

  /* STICKERS TABLE */
  .table-container { background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; margin-bottom: 40px; }
  .table-header { padding: 20px 24px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  table { width: 100%; border-collapse: collapse; }
  thead th { padding: 12px 24px; text-align: left; font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; font-family: 'JetBrains Mono', monospace; border-bottom: 1px solid var(--border); }
  tbody tr { border-bottom: 1px solid var(--border); transition: background 0.15s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: var(--border)40; }
  td { padding: 14px 24px; font-size: 13px; }

  .sticker-name { font-weight: 600; color: var(--text); }
  .sticker-location { font-size: 12px; color: var(--muted); margin-top: 2px; }
  .chip {
    display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px;
    border-radius: 20px; font-size: 11px; font-weight: 600;
  }
  .chip-active { background: var(--accent)15; color: var(--accent); border: 1px solid var(--accent)30; }
  .chip-inactive { background: var(--muted)15; color: var(--muted); border: 1px solid var(--border); }

  /* CHART */
  .chart-container { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 24px; margin-bottom: 32px; }
  .chart-bars { display: flex; align-items: flex-end; gap: 4px; height: 100px; margin-top: 20px; }
  .chart-bar { flex: 1; border-radius: 4px 4px 0 0; transition: opacity 0.2s; cursor: pointer; position: relative; }
  .chart-bar:hover { opacity: 0.8; }
  .chart-bar:hover::after {
    content: attr(data-val);
    position: absolute; top: -24px; left: 50%; transform: translateX(-50%);
    background: var(--surface); color: var(--accent); font-size: 11px; padding: 2px 6px;
    border-radius: 4px; border: 1px solid var(--border); white-space: nowrap; font-family: 'JetBrains Mono', monospace;
  }

  /* MODAL */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
    z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px;
    animation: fadeIn 0.2s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    background: var(--card); border: 1px solid var(--border); border-radius: 24px;
    width: 100%; max-width: 520px; max-height: 90vh; overflow-y: auto;
    animation: slideUp 0.3s ease;
  }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .modal-header { padding: 28px 28px 0; display: flex; align-items: center; justify-content: space-between; }
  .modal-title { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; }
  .modal-close { width: 32px; height: 32px; border-radius: 50%; background: var(--border); border: none; color: var(--text); cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: background 0.2s; }
  .modal-close:hover { background: var(--red)30; color: var(--red); }
  .modal-body { padding: 24px 28px 28px; }

  .field { margin-bottom: 18px; }
  .field-label { font-size: 12px; color: var(--muted); font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; font-family: 'JetBrains Mono', monospace; }
  .field-input {
    width: 100%; background: var(--surface); border: 1px solid var(--border); border-radius: 10px;
    padding: 11px 14px; color: var(--text); font-size: 14px; outline: none; transition: border-color 0.2s;
    font-family: 'Space Grotesk', sans-serif;
  }
  .field-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-dim); }
  .field-select { appearance: none; cursor: pointer; }

  .theme-picker { display: flex; gap: 10px; }
  .theme-option {
    flex: 1; height: 60px; border-radius: 10px; cursor: pointer;
    border: 2px solid transparent; transition: all 0.2s; position: relative;
    display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.8);
  }
  .theme-option.selected { border-color: var(--accent); box-shadow: 0 0 12px var(--accent-glow); }
  .theme-dark { background: linear-gradient(135deg, #0d0d1a, #1a1a2e); }
  .theme-gradient { background: linear-gradient(135deg, #7c3aed, #00f5c4); }
  .theme-minimal { background: linear-gradient(135deg, #1a1a26, #2a2a3a); }

  .links-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 12px; }
  .link-item { display: flex; align-items: center; gap: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; }
  .link-emoji { font-size: 18px; flex-shrink: 0; }
  .link-info { flex: 1; min-width: 0; }
  .link-label { font-size: 13px; font-weight: 600; }
  .link-url { font-size: 11px; color: var(--muted); font-family: 'JetBrains Mono', monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .link-delete { background: transparent; border: none; color: var(--muted); cursor: pointer; font-size: 16px; padding: 4px; border-radius: 6px; transition: all 0.2s; }
  .link-delete:hover { color: var(--red); background: var(--red)15; }

  /* NFC SETUP SCREEN */
  .nfc-setup {
    background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 40px;
    text-align: center; max-width: 480px; margin: 0 auto;
  }
  .nfc-animation {
    width: 120px; height: 120px; border-radius: 50%; border: 2px solid var(--accent);
    display: flex; align-items: center; justify-content: center; font-size: 48px;
    margin: 0 auto 24px; position: relative;
    box-shadow: 0 0 40px var(--accent-glow); animation: pulse-ring 2s ease-in-out infinite;
  }
  .nfc-animation::before, .nfc-animation::after {
    content: ''; position: absolute; border-radius: 50%; border: 1px solid var(--accent)30;
    animation: expand-ring 2s ease-out infinite;
  }
  .nfc-animation::before { width: 150px; height: 150px; }
  .nfc-animation::after { width: 180px; height: 180px; animation-delay: 0.5s; }

  /* TOAST */
  .toast {
    position: fixed; bottom: 24px; right: 24px; background: var(--card); border: 1px solid var(--accent)40;
    border-radius: 12px; padding: 14px 20px; display: flex; align-items: center; gap: 12px;
    z-index: 9999; box-shadow: 0 20px 40px rgba(0,0,0,0.5); animation: slideInToast 0.3s ease;
  }
  @keyframes slideInToast { from { transform: translateX(100px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  .toast-icon { font-size: 20px; }
  .toast-text { font-size: 13px; font-weight: 600; }

  /* PROFILE PAGE */
  .profile-preview-wrap {
    max-width: 360px; margin: 0 auto;
    background: var(--card); border: 1px solid var(--border); border-radius: 24px; overflow: hidden;
  }
  .profile-preview-header {
    padding: 40px 24px 24px; text-align: center;
    background: linear-gradient(180deg, var(--accent-dim) 0%, transparent 100%);
  }
  .profile-avatar-lg {
    width: 80px; height: 80px; background: linear-gradient(135deg, var(--accent), var(--purple));
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 28px; color: #000; margin: 0 auto 16px;
    box-shadow: 0 0 30px var(--accent-glow);
  }
  .profile-preview-name { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; }
  .profile-preview-title { font-size: 14px; color: var(--muted); margin-top: 4px; }
  .profile-links { padding: 16px; display: flex; flex-direction: column; gap: 10px; }
  .profile-link-btn {
    display: flex; align-items: center; gap: 12px; padding: 14px 18px;
    background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
    cursor: pointer; transition: all 0.2s; text-decoration: none; color: var(--text);
  }
  .profile-link-btn:hover { border-color: var(--accent); background: var(--accent-dim); color: var(--accent); transform: translateX(4px); }
  .profile-link-icon { font-size: 20px; }
  .profile-link-label { font-size: 14px; font-weight: 600; flex: 1; }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .sidebar { transform: translateX(-100%); }
    .sidebar.open { transform: translateX(0); }
    .main { margin-left: 0; }
    .stats-row { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 600px) {
    .content { padding: 20px; }
    .stats-row { grid-template-columns: 1fr 1fr; }
    .topbar { padding: 16px 20px; }
  }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--muted); }

  /* TOGGLE */
  .toggle { position: relative; width: 40px; height: 22px; }
  .toggle input { opacity: 0; width: 0; height: 0; }
  .toggle-slider {
    position: absolute; inset: 0; background: var(--border); border-radius: 22px;
    cursor: pointer; transition: 0.2s;
  }
  .toggle-slider::before {
    content: ''; position: absolute; width: 16px; height: 16px; background: white;
    border-radius: 50%; left: 3px; top: 3px; transition: 0.2s;
  }
  input:checked + .toggle-slider { background: var(--accent); }
  input:checked + .toggle-slider::before { transform: translateX(18px); }
`;

// ── Sub-components ──────────────────────────────────────────────────────────

function Toast({ msg, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="toast">
      <span className="toast-icon">✓</span>
      <span className="toast-text">{msg}</span>
    </div>
  );
}

function MiniChart({ data }) {
  const max = Math.max(...data);
  return (
    <div className="chart-bars">
      {data.map((v, i) => (
        <div
          key={i}
          className="chart-bar"
          data-val={v}
          style={{
            height: `${(v / max) * 100}%`,
            background: i === data.length - 1
              ? COLORS.accent
              : `linear-gradient(180deg, ${COLORS.accent}90, ${COLORS.purple}60)`,
          }}
        />
      ))}
    </div>
  );
}

function NFCRingPreview({ theme }) {
  return (
    <div className={`nfc-card-preview preview-${theme}`}>
      <div className="preview-rings ring-1" />
      <div className="preview-rings ring-2" />
      <div className="preview-rings ring-3" />
      <div className="preview-nfc-ring">📲</div>
    </div>
  );
}

// ── Dashboard ──────────────────────────────────────────────────────────────
function Dashboard({ user, onToast }) {
  return (
    <>
      <div className="stats-row">
        {[
          { label: "Total Scans", value: user.totalScans.toLocaleString(), delta: "+18% this month", icon: "📡", accent: true },
          { label: "Active Cards", value: user.cards.filter(c => c.active).length, delta: `of ${user.cards.length} total`, icon: "💳" },
          { label: "NFC Stickers", value: user.stickers.length, delta: `${user.stickers.filter(s => s.active).length} active`, icon: "📌" },
          { label: "Avg Daily Scans", value: "128", delta: "Last 30 days", icon: "📊" },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-value ${s.accent ? "accent" : ""}`}>{s.value}</div>
            <div className="stat-delta">{s.delta}</div>
          </div>
        ))}
      </div>

      <div className="chart-container">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="section-title">Scan Activity</div>
            <div className="section-sub">Last 30 days across all cards & stickers</div>
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: COLORS.accent }}>3,847 total</span>
        </div>
        <MiniChart data={SCAN_DATA} />
      </div>

      <div className="section-header">
        <div>
          <div className="section-title">Quick Overview</div>
          <div className="section-sub">Your top performing assets</div>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Card / Sticker</th>
              <th>Type</th>
              <th>Scans</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {user.cards.map(c => (
              <tr key={c.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "'JetBrains Mono', monospace" }}>{c.nfcId}</div>
                </td>
                <td><span className="chip chip-active" style={{ background: `${COLORS.purple}20`, color: COLORS.purple, borderColor: `${COLORS.purple}40` }}>Card</span></td>
                <td style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{c.scans.toLocaleString()}</td>
                <td><span className={`chip ${c.active ? "chip-active" : "chip-inactive"}`}>{c.active ? "● Active" : "○ Paused"}</span></td>
              </tr>
            ))}
            {user.stickers.map(s => (
              <tr key={s.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted }}>{s.location}</div>
                </td>
                <td><span className="chip chip-active" style={{ background: `${COLORS.gold}20`, color: COLORS.gold, borderColor: `${COLORS.gold}40` }}>Sticker</span></td>
                <td style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{s.scans.toLocaleString()}</td>
                <td><span className={`chip ${s.active ? "chip-active" : "chip-inactive"}`}>{s.active ? "● Active" : "○ Paused"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ── Cards Page ──────────────────────────────────────────────────────────────
function CardsPage({ cards, setCards, onToast }) {
  const [showCreate, setShowCreate] = useState(false);
  const [editCard, setEditCard] = useState(null);
  const [newCard, setNewCard] = useState({ name: "", theme: "dark", links: [] });
  const [newLink, setNewLink] = useState({ label: "", url: "", icon: "🔗" });

  const openCreate = () => { setNewCard({ name: "", theme: "dark", links: [] }); setShowCreate(true); };

  const saveCard = () => {
    if (!newCard.name.trim()) return;
    const id = "card-" + Date.now();
    setCards(prev => [...prev, {
      id, name: newCard.name, theme: newCard.theme,
      url: `https://utap.io/${newCard.name.toLowerCase().replace(/\s+/g, "-")}`,
      nfcId: "NFC-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
      scans: 0, active: true, links: newCard.links
    }]);
    setShowCreate(false);
    onToast("Card created successfully!");
  };

  const toggleCard = (id) => {
    setCards(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c));
    onToast("Card status updated");
  };

  const deleteCard = (id) => {
    setCards(prev => prev.filter(c => c.id !== id));
    onToast("Card deleted");
  };

  const addLink = () => {
    if (!newLink.label || !newLink.url) return;
    setNewCard(prev => ({ ...prev, links: [...prev.links, { ...newLink, id: "l" + Date.now() }] }));
    setNewLink({ label: "", url: "", icon: "🔗" });
  };

  return (
    <>
      <div className="section-header">
        <div>
          <div className="section-title">NFC Cards</div>
          <div className="section-sub">{cards.length} cards · {cards.filter(c => c.active).length} active</div>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>＋ New Card</button>
      </div>

      <div className="cards-grid">
        {cards.map(card => (
          <div className="nfc-card" key={card.id}>
            <div style={{ position: "relative" }}>
              <NFCRingPreview theme={card.theme} />
              {!card.active && <div className="card-inactive-overlay">Paused</div>}
            </div>
            <div className="nfc-card-body">
              <div className="card-name-row">
                <span className="card-name">{card.name}</span>
                <span className={`card-status-dot ${card.active ? "dot-active" : "dot-inactive"}`} />
              </div>
              <div className="card-nfc-id">{card.nfcId}</div>
              <div className="card-url">{card.url}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8 }}>
                {card.links.length} links
              </div>
              <div className="card-stats-row">
                <div className="card-stat">Scans <strong>{card.scans.toLocaleString()}</strong></div>
                <div className="card-stat">Status <strong style={{ color: card.active ? COLORS.accent : COLORS.textMuted }}>{card.active ? "Active" : "Paused"}</strong></div>
              </div>
              <div className="card-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => toggleCard(card.id)}>
                  {card.active ? "Pause" : "Activate"}
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => onToast("Link copied!")}>Copy URL</button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteCard(card.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
        <div className="add-card" onClick={openCreate}>
          <div className="add-card-icon">＋</div>
          <div className="add-card-text">Create New Card</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted }}>Link an NFC chip or sticker</div>
        </div>
      </div>

      {showCreate && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowCreate(false)}>
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">Create NFC Card</div>
              <button className="modal-close" onClick={() => setShowCreate(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="field">
                <div className="field-label">Card Name</div>
                <input className="field-input" placeholder="e.g. Professional Card" value={newCard.name}
                  onChange={e => setNewCard(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="field">
                <div className="field-label">Theme</div>
                <div className="theme-picker">
                  {["dark", "gradient", "minimal"].map(t => (
                    <div key={t} className={`theme-option theme-${t} ${newCard.theme === t ? "selected" : ""}`}
                      onClick={() => setNewCard(p => ({ ...p, theme: t }))}>
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </div>
                  ))}
                </div>
              </div>
              <div className="field">
                <div className="field-label">Links</div>
                <div className="links-list">
                  {newCard.links.map(link => (
                    <div className="link-item" key={link.id}>
                      <span className="link-emoji">{link.icon}</span>
                      <div className="link-info">
                        <div className="link-label">{link.label}</div>
                        <div className="link-url">{link.url}</div>
                      </div>
                      <button className="link-delete" onClick={() => setNewCard(p => ({ ...p, links: p.links.filter(l => l.id !== link.id) }))}>✕</button>
                    </div>
                  ))}
                </div>
                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input className="field-input" placeholder="Emoji icon" value={newLink.icon}
                      style={{ width: 70 }} onChange={e => setNewLink(p => ({ ...p, icon: e.target.value }))} />
                    <input className="field-input" placeholder="Label" value={newLink.label}
                      onChange={e => setNewLink(p => ({ ...p, label: e.target.value }))} />
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input className="field-input" placeholder="https://..." value={newLink.url}
                      onChange={e => setNewLink(p => ({ ...p, url: e.target.value }))} />
                    <button className="btn btn-primary btn-sm" onClick={addLink}>Add</button>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setShowCreate(false)}>Cancel</button>
                <button className="btn btn-primary" style={{ flex: 2 }} onClick={saveCard}>Create Card</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ── Stickers Page ────────────────────────────────────────────────────────────
function StickersPage({ stickers, setStickers, cards, onToast }) {
  const [showCreate, setShowCreate] = useState(false);
  const [newSticker, setNewSticker] = useState({ name: "", location: "", cardId: "" });

  const saveSticker = () => {
    if (!newSticker.name || !newSticker.cardId) return;
    setStickers(prev => [...prev, { ...newSticker, id: "s" + Date.now(), scans: 0, active: true }]);
    setShowCreate(false);
    onToast("Sticker registered!");
  };

  const toggleSticker = id => {
    setStickers(prev => prev.map(s => s.id === id ? { ...s, active: !s.active } : s));
    onToast("Sticker updated");
  };

  const deleteSticker = id => {
    setStickers(prev => prev.filter(s => s.id !== id));
    onToast("Sticker removed");
  };

  return (
    <>
      <div className="section-header">
        <div>
          <div className="section-title">NFC Stickers</div>
          <div className="section-sub">Physical sticker placements linked to your cards</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>＋ Register Sticker</button>
      </div>

      <div className="table-container" style={{ marginBottom: 32 }}>
        <table>
          <thead>
            <tr>
              <th>Sticker</th>
              <th>Linked Card</th>
              <th>Scans</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stickers.length === 0 && (
              <tr><td colSpan={5} style={{ textAlign: "center", color: COLORS.textMuted, padding: "40px" }}>No stickers yet. Register your first NFC sticker!</td></tr>
            )}
            {stickers.map(s => {
              const card = cards.find(c => c.id === s.cardId);
              return (
                <tr key={s.id}>
                  <td>
                    <div className="sticker-name">{s.name}</div>
                    <div className="sticker-location">📍 {s.location}</div>
                  </td>
                  <td style={{ fontSize: 13 }}>{card?.name || "—"}</td>
                  <td style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{s.scans}</td>
                  <td><span className={`chip ${s.active ? "chip-active" : "chip-inactive"}`}>{s.active ? "● Active" : "○ Paused"}</span></td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => toggleSticker(s.id)}>{s.active ? "Pause" : "Resume"}</button>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteSticker(s.id)}>Remove</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: 32, textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>📦</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Order NFC Stickers</div>
        <div style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 20, maxWidth: 400, margin: "0 auto 20px" }}>
          Get custom-printed NFC stickers pre-programmed and ready to place anywhere. Each sticker is linked to your chosen card profile.
        </div>
        <button className="btn btn-primary" onClick={() => onToast("Redirecting to sticker shop...")}>Shop NFC Stickers →</button>
      </div>

      {showCreate && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowCreate(false)}>
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">Register NFC Sticker</div>
              <button className="modal-close" onClick={() => setShowCreate(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="field">
                <div className="field-label">Sticker Name</div>
                <input className="field-input" placeholder="e.g. Café Table Sticker" value={newSticker.name}
                  onChange={e => setNewSticker(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="field">
                <div className="field-label">Placement Location</div>
                <input className="field-input" placeholder="e.g. Blue Bottle Coffee, SF" value={newSticker.location}
                  onChange={e => setNewSticker(p => ({ ...p, location: e.target.value }))} />
              </div>
              <div className="field">
                <div className="field-label">Link to Card</div>
                <select className="field-input field-select" value={newSticker.cardId}
                  onChange={e => setNewSticker(p => ({ ...p, cardId: e.target.value }))}>
                  <option value="">Select a card...</option>
                  {cards.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div style={{ background: COLORS.accentDim, border: `1px solid ${COLORS.accent}30`, borderRadius: 12, padding: 16, marginBottom: 20, fontSize: 13, color: COLORS.accent }}>
                📡 After registering, tap your NFC sticker with your phone to complete programming.
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setShowCreate(false)}>Cancel</button>
                <button className="btn btn-primary" style={{ flex: 2 }} onClick={saveSticker}>Register Sticker</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ── Profile Page ─────────────────────────────────────────────────────────────
function ProfilePage({ user, setUser, onToast }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ name: user.name, title: user.title });

  const save = () => {
    setUser(p => ({ ...p, ...draft }));
    setEditing(false);
    onToast("Profile updated!");
  };

  const card = user.cards[0];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 32 }}>
      <div>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: 28, marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700 }}>Profile Info</div>
            {!editing
              ? <button className="btn btn-ghost btn-sm" onClick={() => setEditing(true)}>Edit</button>
              : <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}>Cancel</button>
                  <button className="btn btn-primary btn-sm" onClick={save}>Save</button>
                </div>
            }
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24 }}>
            <div className="user-avatar" style={{ width: 64, height: 64, fontSize: 22 }}>{user.avatar}</div>
            <div>
              {editing
                ? <input className="field-input" value={draft.name} onChange={e => setDraft(p => ({ ...p, name: e.target.value }))} style={{ marginBottom: 8 }} />
                : <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 700 }}>{user.name}</div>
              }
              <div style={{ color: COLORS.textMuted, fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>{user.handle}</div>
            </div>
          </div>
          <div className="field">
            <div className="field-label">Title / Bio</div>
            {editing
              ? <input className="field-input" value={draft.title} onChange={e => setDraft(p => ({ ...p, title: e.target.value }))} />
              : <div style={{ fontSize: 14, color: COLORS.textMuted }}>{user.title}</div>
            }
          </div>
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: 28 }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Plan & Usage</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { label: "Current Plan", value: "Pro ⭐" },
              { label: "Cards", value: `${user.cards.length} / 10` },
              { label: "Stickers", value: `${user.stickers.length} / 50` },
              { label: "Monthly Scans", value: "Unlimited" },
            ].map(item => (
              <div key={item.label} style={{ background: COLORS.surface, borderRadius: 12, padding: 16, border: `1px solid ${COLORS.border}` }}>
                <div style={{ fontSize: 11, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, fontFamily: "'JetBrains Mono', monospace" }}>{item.label}</div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 16, color: COLORS.textMuted }}>LIVE PREVIEW</div>
        <div className="profile-preview-wrap">
          <div className="profile-preview-header">
            <div className="profile-avatar-lg">{user.avatar}</div>
            <div className="profile-preview-name">{user.name}</div>
            <div className="profile-preview-title">{user.title}</div>
          </div>
          <div className="profile-links">
            {card?.links.map(link => (
              <div className="profile-link-btn" key={link.id}>
                <span className="profile-link-icon">{link.icon}</span>
                <span className="profile-link-label">{link.label}</span>
                <span style={{ color: COLORS.textMuted, fontSize: 12 }}>→</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [user, setUser] = useState(MOCK_USER);
  const [cards, setCards] = useState(MOCK_USER.cards);
  const [stickers, setStickers] = useState(MOCK_USER.stickers);
  const [toast, setToast] = useState(null);

  const onToast = msg => setToast(msg);

  const navItems = [
    { id: "dashboard", icon: "◈", label: "Dashboard" },
    { id: "cards", icon: "💳", label: "My Cards", badge: cards.length },
    { id: "stickers", icon: "📌", label: "Stickers", badge: stickers.length },
    { id: "profile", icon: "👤", label: "Profile" },
    { id: "analytics", icon: "📊", label: "Analytics" },
    { id: "settings", icon: "⚙", label: "Settings" },
  ];

  const pageTitle = {
    dashboard: { title: "Dashboard", sub: "Welcome back, " + user.name.split(" ")[0] },
    cards: { title: "NFC Cards", sub: "Manage your digital cards" },
    stickers: { title: "NFC Stickers", sub: "Physical NFC sticker placements" },
    profile: { title: "Profile", sub: "Customize your public page" },
    analytics: { title: "Analytics", sub: "Scan insights & trends" },
    settings: { title: "Settings", sub: "Account & preferences" },
  }[page];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-icon">⬡</div>
            <div>
              <div className="logo-text">Utap</div>
              <div className="logo-tag">NFC Platform</div>
            </div>
          </div>

          <div className="sidebar-user">
            <div className="user-info">
              <div className="user-avatar">{user.avatar}</div>
              <div>
                <div className="user-name">{user.name}</div>
                <div className="user-handle">{user.handle}</div>
                <div className="plan-badge">⭐ PRO</div>
              </div>
            </div>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section-label">Overview</div>
            {navItems.slice(0, 1).map(item => (
              <div key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge !== undefined && <span className="nav-badge">{item.badge}</span>}
              </div>
            ))}
            <div className="nav-section-label" style={{ marginTop: 8 }}>Manage</div>
            {navItems.slice(1, 4).map(item => (
              <div key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge !== undefined && <span className="nav-badge">{item.badge}</span>}
              </div>
            ))}
            <div className="nav-section-label" style={{ marginTop: 8 }}>Insights</div>
            {navItems.slice(4).map(item => (
              <div key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button className="upgrade-btn" onClick={() => onToast("Opening upgrade options...")}>✦ Upgrade to Business</button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main">
          <div className="topbar">
            <div>
              <div className="topbar-title">{pageTitle.title}</div>
              <div className="topbar-sub">{pageTitle.sub}</div>
            </div>
            <div className="topbar-actions">
              <button className="btn btn-ghost" onClick={() => onToast("Tap any NFC tag to program it!")}>
                📡 Tap to Program
              </button>
              {page === "dashboard" && (
                <button className="btn btn-primary" onClick={() => setPage("cards")}>＋ New Card</button>
              )}
            </div>
          </div>

          <div className="content">
            {page === "dashboard" && <Dashboard user={{ ...user, cards, stickers }} onToast={onToast} />}
            {page === "cards" && <CardsPage cards={cards} setCards={setCards} onToast={onToast} />}
            {page === "stickers" && <StickersPage stickers={stickers} setStickers={setStickers} cards={cards} onToast={onToast} />}
            {page === "profile" && <ProfilePage user={{ ...user, cards, stickers }} setUser={setUser} onToast={onToast} />}
            {(page === "analytics" || page === "settings") && (
              <div style={{ textAlign: "center", padding: "80px 0", color: COLORS.textMuted }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{page === "analytics" ? "📊" : "⚙️"}</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>
                  {page === "analytics" ? "Advanced Analytics" : "Settings"}
                </div>
                <div style={{ fontSize: 14, marginBottom: 24 }}>This section is available on the Pro plan.</div>
                <button className="btn btn-primary" onClick={() => onToast("Feature coming soon!")}>Explore Features</button>
              </div>
            )}
          </div>
        </main>
      </div>

      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </>
  );
}
