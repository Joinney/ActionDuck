// Crisp PUBG-style tactical SVG icons for inventory items, ammo, attachments & backpack

const CONSUMABLE_ICONS = {
  band: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="6" y="13" width="22" height="16" rx="7" fill="#e6e2d3" stroke="#9d9682" stroke-width="1.5"/>
    <ellipse cx="26" cy="21" rx="5.5" ry="8" fill="#cfc9b6" stroke="#8b8471" stroke-width="1.5"/>
    <ellipse cx="26" cy="21" rx="2.2" ry="3.5" fill="#7d7665"/>
    <path d="M12 13v16M18 13v16" stroke="#bfb8a4" stroke-width="1.2" stroke-dasharray="2 2"/>
    <rect x="13" y="18" width="6" height="6" rx="1" fill="#d9453a"/>
    <path d="M16 19.2v3.6M14.2 21h3.6" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,

  kit: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M15 11v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" stroke="#d9dce0" stroke-width="2" stroke-linecap="round"/>
    <rect x="5" y="11" width="30" height="22" rx="3.5" fill="#c9382e" stroke="#f07268" stroke-width="1.4"/>
    <rect x="7" y="13" width="26" height="18" rx="2" fill="#b32c23"/>
    <rect x="17.5" y="16" width="5" height="12" rx="1" fill="#ffffff"/>
    <rect x="14" y="19.5" width="12" height="5" rx="1" fill="#ffffff"/>
  </svg>`,

  drink: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="12" y="7" width="16" height="27" rx="3" fill="#1e88e5" stroke="#7cc4ff" stroke-width="1.4"/>
    <rect x="13" y="5" width="14" height="3.5" rx="1.2" fill="#cfd8dc"/>
    <rect x="12" y="14" width="16" height="12" fill="#0d47a1" opacity=".55"/>
    <path d="M21.5 11.5 15.5 21h4.5l-1.5 8 6.5-10h-4.5l1-7.5Z" fill="#ffd54f" stroke="#fff59d" stroke-width=".6"/>
  </svg>`,

  pain: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="13" y="6" width="14" height="5.5" rx="1.5" fill="#eceff1" stroke="#b0bec5" stroke-width="1.2"/>
    <rect x="11" y="11.5" width="18" height="22.5" rx="3" fill="#e67e22" stroke="#f5b041" stroke-width="1.4"/>
    <rect x="12.5" y="16" width="15" height="11" rx="1" fill="#fdf2e9"/>
    <rect x="15.5" y="19.5" width="9" height="4" rx="2" fill="#d35400"/>
    <rect x="15.5" y="19.5" width="4.5" height="4" rx="2" fill="#f5b041"/>
  </svg>`,

  adr: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M29 11 35 5" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <rect x="12" y="17" width="17" height="7" rx="1.5" transform="rotate(-45 12 17)" fill="#8bc34a" stroke="#dcedc8" stroke-width="1.3"/>
    <rect x="14" y="19" width="10" height="5" transform="rotate(-45 14 19)" fill="#558b2f" opacity=".7"/>
    <path d="M7 33l5-5M5 31l4 4" stroke="#e0e0e0" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M17 18l3 3M20 15l3 3" stroke="#f1f8e9" stroke-width="1.2"/>
  </svg>`,

  frag: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="16.5" y="7" width="7" height="5" rx="1" fill="#8d9982"/>
    <path d="M23.5 8.5h4.5c1.5 0 2.5 1 2.5 2.5v6" stroke="#b0b8a8" stroke-width="2" stroke-linecap="round"/>
    <circle cx="13" cy="9.5" r="2.8" stroke="#f2b441" stroke-width="1.6"/>
    <ellipse cx="20" cy="23.5" rx="10" ry="11.5" fill="#4f5d3e" stroke="#8fa177" stroke-width="1.5"/>
    <path d="M11 20h18M11 26h18M16 13v21M24 13v21" stroke="#354029" stroke-width="1.3"/>
  </svg>`,

  smoke: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="15" y="6" width="10" height="4.5" rx="1" fill="#90a4ae"/>
    <circle cx="12" cy="8.5" r="2.3" stroke="#f2b441" stroke-width="1.5"/>
    <rect x="12" y="10.5" width="16" height="24" rx="2.5" fill="#546e7a" stroke="#90a4ae" stroke-width="1.4"/>
    <rect x="12" y="16" width="16" height="5" fill="#cfd8dc"/>
    <circle cx="20" cy="27" r="3" fill="#b0bec5" opacity=".7"/>
  </svg>`,

  molo: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M21 5c2.5 2.5 3.5 5 1.5 7.5-1.5 1.8-4 1-4.5-1-.5 2-2.5 2-3 .5C14.5 9.5 17.5 7 21 5Z" fill="#ff9800"/>
    <path d="M20 7.5c1.2 1.4 1.6 2.8.6 4-.8.9-2 .4-2.2-.6 0-1.4.8-2.4 1.6-3.4Z" fill="#fff176"/>
    <rect x="17" y="12" width="6" height="7" rx="1" fill="#90a4ae" stroke="#cfd8dc" stroke-width="1.1"/>
    <path d="M14 19h12l2 4v10a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V23l2-4Z" fill="#8d4e1f" stroke="#d68945" stroke-width="1.4"/>
    <path d="M13 26h14v7a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2v-7Z" fill="#d35400" opacity=".75"/>
  </svg>`,

  flash: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="15" y="6" width="10" height="4.5" rx="1" fill="#b0bec5"/>
    <circle cx="12" cy="8.5" r="2.3" stroke="#f2b441" stroke-width="1.5"/>
    <rect x="13" y="10.5" width="14" height="24" rx="2.5" fill="#37474f" stroke="#90a4ae" stroke-width="1.4"/>
    <rect x="13" y="15" width="14" height="4" fill="#42a5f5"/>
    <rect x="13" y="25" width="14" height="3.5" fill="#ffd54f"/>
    <circle cx="20" cy="22" r="1.8" fill="#eceff1"/>
  </svg>`,
};

const AMMO_ICONS = {
  // 5.56mm (Green)
  ar: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="6" y="12" width="21" height="21" rx="2.5" fill="#2e6b3e" stroke="#66bb6a" stroke-width="1.4"/>
    <rect x="6" y="17" width="21" height="6" fill="#1b4726"/>
    <text x="16.5" y="22.2" text-anchor="middle" fill="#c8e6c9" font-size="6.8" font-weight="700" font-family="sans-serif">5.56</text>
    <path d="M31 15l2.5-7L36 15v17h-5V15Z" fill="#d4a24c" stroke="#f5d284" stroke-width="1"/>
    <path d="M31 15l2.5-7L36 15h-5Z" fill="#b86b35"/>
  </svg>`,

  // 7.62mm (Gold/Tan)
  sr: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="6" y="12" width="21" height="21" rx="2.5" fill="#7d5c28" stroke="#e0b254" stroke-width="1.4"/>
    <rect x="6" y="17" width="21" height="6" fill="#4f3915"/>
    <text x="16.5" y="22.2" text-anchor="middle" fill="#ffe082" font-size="6.8" font-weight="700" font-family="sans-serif">7.62</text>
    <path d="M30.5 14 33.5 6l3 8v18h-6V14Z" fill="#d9a84e" stroke="#ffe082" stroke-width="1"/>
    <path d="M30.5 14 33.5 6l3 8h-6Z" fill="#b5652c"/>
  </svg>`,

  // 9mm (Orange/Amber)
  smg: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="6" y="13" width="21" height="20" rx="2.5" fill="#9c4a1a" stroke="#f0944d" stroke-width="1.4"/>
    <rect x="6" y="18" width="21" height="6" fill="#632c0d"/>
    <text x="16.5" y="23.2" text-anchor="middle" fill="#ffd8b0" font-size="7.2" font-weight="700" font-family="sans-serif">9mm</text>
    <path d="M31 19a2.5 3.5 0 0 1 5 0v13h-5V19Z" fill="#d9a84e" stroke="#ffe082" stroke-width="1"/>
    <path d="M31 19a2.5 3.5 0 0 1 5 0h-5Z" fill="#b5652c"/>
  </svg>`,

  // 12 Gauge (Red shells)
  sg: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="9" y="10" width="9" height="17" rx="1.5" fill="#c62828" stroke="#ef5350" stroke-width="1.2"/>
    <rect x="9" y="26" width="9" height="6" rx="1" fill="#d4a24c" stroke="#ffe082" stroke-width="1"/>
    <rect x="22" y="10" width="9" height="17" rx="1.5" fill="#c62828" stroke="#ef5350" stroke-width="1.2"/>
    <rect x="22" y="26" width="9" height="6" rx="1" fill="#d4a24c" stroke="#ffe082" stroke-width="1"/>
  </svg>`,
};

const ATT_ICONS = {
  // Optics
  red: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="10" y="24" width="20" height="5" rx="1" fill="#455a64" stroke="#90a4ae" stroke-width="1.2"/>
    <path d="M12 24v-9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9" stroke="#cfd8dc" stroke-width="2.2" fill="#1b262c"/>
    <circle cx="20" cy="18" r="2.3" fill="#ff3b30"/>
    <circle cx="20" cy="18" r="4.5" stroke="#ff3b30" stroke-width=".9" opacity=".5"/>
  </svg>`,

  holo: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="8" y="25" width="24" height="5" rx="1" fill="#455a64" stroke="#90a4ae" stroke-width="1.2"/>
    <rect x="10" y="11" width="20" height="14" rx="2.5" fill="#263238" stroke="#b0bec5" stroke-width="1.6"/>
    <rect x="13" y="14" width="14" height="8" rx="1" fill="#10181c"/>
    <circle cx="20" cy="18" r="3" stroke="#ff5252" stroke-width="1.2"/>
    <circle cx="20" cy="18" r="1" fill="#ff5252"/>
  </svg>`,

  x2: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="7" y="14" width="26" height="11" rx="3" fill="#2d3740" stroke="#90a4ae" stroke-width="1.4"/>
    <rect x="14" y="25" width="12" height="4" rx="1" fill="#546e7a"/>
    <circle cx="11" cy="19.5" r="3.5" fill="#29b6f6" opacity=".65"/>
    <text x="24" y="22" text-anchor="middle" fill="#ffd54f" font-size="8" font-weight="700" font-family="sans-serif">2x</text>
  </svg>`,

  x4: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M6 15h12l4-2h12v13H22l-4-2H6v-9Z" fill="#2a343d" stroke="#b0bec5" stroke-width="1.4"/>
    <rect x="15" y="24" width="10" height="4.5" rx="1" fill="#546e7a"/>
    <rect x="18" y="10" width="4" height="3.5" rx=".8" fill="#90a4ae"/>
    <text x="27" y="22.5" text-anchor="middle" fill="#ffd54f" font-size="8.2" font-weight="700" font-family="sans-serif">4x</text>
  </svg>`,

  x8: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M4 16h10l3-2h11l4-1.5v14L28 25H17l-3-2H4v-7Z" fill="#232c33" stroke="#cfd8dc" stroke-width="1.4"/>
    <rect x="16" y="10" width="5" height="4" rx="1" fill="#f2b441"/>
    <rect x="14" y="24" width="12" height="4" rx="1" fill="#546e7a"/>
    <text x="24.5" y="22.2" text-anchor="middle" fill="#ff5252" font-size="8.2" font-weight="700" font-family="sans-serif">8x</text>
  </svg>`,

  // Muzzles
  comp: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="7" y="15" width="26" height="10" rx="2" fill="#37474f" stroke="#b0bec5" stroke-width="1.4"/>
    <rect x="15" y="17.5" width="4" height="5" rx=".8" fill="#10181c"/>
    <rect x="22" y="17.5" width="4" height="5" rx=".8" fill="#10181c"/>
    <rect x="29" y="17.5" width="3" height="5" rx=".8" fill="#10181c"/>
  </svg>`,

  flash: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="7" y="16" width="13" height="8" rx="1.5" fill="#455a64" stroke="#b0bec5" stroke-width="1.3"/>
    <path d="M20 16h13v2.2H20M20 21.8h13V24H20M20 19h11v2H20" fill="#90a4ae"/>
  </svg>`,

  supp: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="4" y="15" width="32" height="10" rx="4" fill="#263238" stroke="#b0bec5" stroke-width="1.5"/>
    <path d="M11 15v10M29 15v10" stroke="#78909c" stroke-width="1.3"/>
    <rect x="14" y="18.5" width="12" height="3" rx="1" fill="#455a64"/>
  </svg>`,

  // Grips
  vert: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="11" y="8" width="18" height="5" rx="1.2" fill="#546e7a" stroke="#b0bec5" stroke-width="1.2"/>
    <rect x="15.5" y="13" width="9" height="20" rx="2.5" fill="#37474f" stroke="#90a4ae" stroke-width="1.4"/>
    <path d="M16 18h8M16 22h8M16 26h8" stroke="#78909c" stroke-width="1.2"/>
  </svg>`,

  angle: `<svg viewBox="0 0 40 40" fill="none">
    <rect x="7" y="12" width="26" height="5" rx="1.2" fill="#546e7a" stroke="#b0bec5" stroke-width="1.2"/>
    <path d="M10 17h18l-4 11-11-3-3-8Z" fill="#37474f" stroke="#90a4ae" stroke-width="1.4"/>
  </svg>`,

  // Magazines
  ext: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M14 7h12l-1 14-3 12h-9l2-12-1-14Z" fill="#37474f" stroke="#b0bec5" stroke-width="1.5"/>
    <path d="M14 15h11M13 23h10" stroke="#78909c" stroke-width="1.2"/>
    <rect x="11.5" y="30" width="11" height="3.5" rx="1" fill="#f2b441"/>
  </svg>`,

  quick: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M14 7h12l-1 16h-11V7Z" fill="#37474f" stroke="#b0bec5" stroke-width="1.5"/>
    <path d="M15 23v6a5 5 0 0 0 10 0v-6" stroke="#f2b441" stroke-width="2.4" fill="none"/>
  </svg>`,

  extq: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M14 6h12l-1.2 14-2.2 8h-9.5l1.5-8L14 6Z" fill="#2e3b42" stroke="#f2b441" stroke-width="1.5"/>
    <path d="M14 28v4a4.5 4.5 0 0 0 9 0v-4" stroke="#f2b441" stroke-width="2.2" fill="none"/>
    <path d="M14 14h11" stroke="#90a4ae" stroke-width="1.2"/>
  </svg>`,

  // Stock
  stock: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M8 12h12l12 3v12l-12-2H8V12Z" fill="#37474f" stroke="#b0bec5" stroke-width="1.5"/>
    <rect x="28" y="14" width="4" height="14" rx="1" fill="#78909c"/>
    <rect x="13" y="16" width="10" height="5" rx="1" fill="#1c252b"/>
  </svg>`,
};

const EMPTY_SLOT_ICONS = {
  optic: `<svg viewBox="0 0 40 40" fill="none"><rect x="8" y="15" width="24" height="10" rx="2.5" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="20" cy="20" r="2.2" stroke="currentColor" stroke-width="1.4"/></svg>`,
  muzzle: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="16" width="26" height="8" rx="3" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/></svg>`,
  grip: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 10h16v4H23v16h-6V14h-5v-4Z" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/></svg>`,
  mag: `<svg viewBox="0 0 40 40" fill="none"><path d="M14 9h12l-2 22h-9l-1-22Z" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/></svg>`,
  stock: `<svg viewBox="0 0 40 40" fill="none"><path d="M9 13h22v14l-12-3H9V13Z" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/></svg>`,
};

const BACKPACK_ICON = `<svg viewBox="0 0 40 40" fill="none">
  <path d="M15 11V8a5 5 0 0 1 10 0v3" stroke="#c8b07a" stroke-width="2" stroke-linecap="round"/>
  <rect x="9" y="11" width="22" height="23" rx="5" fill="#4f5d3e" stroke="#a6b88e" stroke-width="1.5"/>
  <rect x="13" y="20" width="14" height="10" rx="2" fill="#3a452d" stroke="#8fa177" stroke-width="1.2"/>
  <path d="M15 15h10" stroke="#f2b441" stroke-width="2" stroke-linecap="round"/>
</svg>`;

const GEAR_ICONS = {
  helm0: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M9 24c0-7.5 4.8-13 11-13s11 5.5 11 13v3H9v-3Z" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/>
    <path d="M12 27v4M28 27v4" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/>
  </svg>`,
  helm1: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M9 24c0-7.5 4.8-13 11-13s11 5.5 11 13v2.5H9V24Z" fill="#546348" stroke="#9eb08d" stroke-width="1.5"/>
    <path d="M9 23h22v3.5H9V23Z" fill="#3a4531"/>
    <path d="M13 26.5l3 5.5h8l3-5.5" stroke="#8d9982" stroke-width="1.5" fill="none"/>
  </svg>`,
  helm2: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M8.5 24c0-8 5-13.5 11.5-13.5S31.5 16 31.5 24v3H8.5v-3Z" fill="#43543a" stroke="#a5be93" stroke-width="1.5"/>
    <path d="M12 16c2-2.5 5-3.5 8-3.5 2.5 0 4.5.7 6 1.8" stroke="#7a946b" stroke-width="2" stroke-linecap="round"/>
    <rect x="11" y="18" width="18" height="4.5" rx="1.5" fill="#232c20" stroke="#859978" stroke-width="1"/>
    <path d="M12 27l3 5h10l3-5" stroke="#9eb08d" stroke-width="1.6" fill="none"/>
  </svg>`,
  helm3: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M8.5 23.5c0-8.2 5-13.5 11.5-13.5s11.5 5.3 11.5 13.5v4.5a3 3 0 0 1-3 3h-17a3 3 0 0 1-3-3v-4.5Z" fill="#262c32" stroke="#f2b441" stroke-width="1.5"/>
    <path d="M10.5 20.5h19v8a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-8Z" fill="#374048" stroke="#90a4ae" stroke-width="1.2"/>
    <rect x="13" y="22.5" width="14" height="3.2" rx="1" fill="#101417" stroke="#f2b441" stroke-width=".9"/>
    <circle cx="11" cy="21" r="1.3" fill="#f2b441"/>
    <circle cx="29" cy="21" r="1.3" fill="#f2b441"/>
  </svg>`,

  vest0: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M13 8h4l3 4 3-4h4l4 6-3 3v15H12V17l-3-3 4-6Z" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/>
  </svg>`,
  vest1: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M13 8h4l3 4 3-4h4l4 6-3 3v15H12V17l-3-3 4-6Z" fill="#46525c" stroke="#90a4ae" stroke-width="1.5"/>
    <rect x="15" y="17" width="10" height="11" rx="1.5" fill="#333d45" stroke="#78909c" stroke-width="1.1"/>
    <path d="M15 22.5h10" stroke="#78909c" stroke-width="1.1"/>
  </svg>`,
  vest2: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M12.5 8h4.5l3 4 3-4h4.5l4 6-3 3v15.5H11.5V17l-3-3 4-6Z" fill="#4a583d" stroke="#9cb287" stroke-width="1.5"/>
    <rect x="14.5" y="15.5" width="11" height="8" rx="1.2" fill="#36412c" stroke="#859c71" stroke-width="1.1"/>
    <rect x="14" y="25" width="5" height="5" rx=".8" fill="#5e6e4e" stroke="#8fa37b" stroke-width="1"/>
    <rect x="21" y="25" width="5" height="5" rx=".8" fill="#5e6e4e" stroke="#8fa37b" stroke-width="1"/>
  </svg>`,
  vest3: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M11 7h5.5l3.5 4.2L23.5 7H29l4.5 6.5-3.5 3.5V33H10V17l-3.5-3.5L11 7Z" fill="#272d34" stroke="#f2b441" stroke-width="1.5"/>
    <rect x="14" y="14.5" width="12" height="8.5" rx="1.5" fill="#3a434d" stroke="#b0bec5" stroke-width="1.1"/>
    <rect x="13.5" y="24.5" width="5.5" height="6" rx="1" fill="#45505c" stroke="#f2b441" stroke-width=".9"/>
    <rect x="21" y="24.5" width="5.5" height="6" rx="1" fill="#45505c" stroke="#f2b441" stroke-width=".9"/>
    <path d="M16 18.5h8" stroke="#f2b441" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,

  pack0: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M15 11V8a5 5 0 0 1 10 0v3" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 2"/>
    <rect x="10" y="11" width="20" height="22" rx="4" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/>
  </svg>`,
  pack1: BACKPACK_ICON,
  pack2: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M14 11V8a6 6 0 0 1 12 0v3" stroke="#c8b07a" stroke-width="2" stroke-linecap="round"/>
    <rect x="8.5" y="11" width="23" height="23.5" rx="5" fill="#4a583a" stroke="#a6b88e" stroke-width="1.5"/>
    <rect x="12" y="19" width="16" height="12" rx="2" fill="#36422a" stroke="#8fa177" stroke-width="1.2"/>
    <path d="M13 15h14" stroke="#f2b441" stroke-width="2" stroke-linecap="round"/>
    <rect x="16" y="22" width="8" height="3.5" rx="1" fill="#5e6e4e"/>
  </svg>`,
  pack3: `<svg viewBox="0 0 40 40" fill="none">
    <path d="M14 10.5V7.5a6 6 0 0 1 12 0v3" stroke="#f2b441" stroke-width="2" stroke-linecap="round"/>
    <rect x="7.5" y="10.5" width="25" height="24.5" rx="5" fill="#2c333a" stroke="#f2b441" stroke-width="1.5"/>
    <rect x="11.5" y="18.5" width="17" height="12.5" rx="2" fill="#3e4750" stroke="#90a4ae" stroke-width="1.2"/>
    <path d="M12 14.5h16" stroke="#f2b441" stroke-width="2" stroke-linecap="round"/>
    <rect x="14.5" y="22" width="11" height="4" rx="1" fill="#23292e" stroke="#f2b441" stroke-width=".9"/>
  </svg>`,
};

/**
 * Return an inline SVG string for any inventory item, ammo caliber, attachment,
 * empty attachment slot, gear (helmet/vest/backpack by level), or backpack header.
 */
export function getItemIconSvg(kind, id) {
  if (kind === 'pack') return GEAR_ICONS['pack' + (id || 1)] || BACKPACK_ICON;
  if (kind === 'gear') return GEAR_ICONS[id] || '';
  if (kind === 'consumable') return CONSUMABLE_ICONS[id] || '';
  if (kind === 'ammo') return AMMO_ICONS[id] || AMMO_ICONS.ar;
  if (kind === 'att') return ATT_ICONS[id] || '';
  if (kind === 'slot') return EMPTY_SLOT_ICONS[id] || '';
  return '';
}
