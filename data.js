// CIDesign Studio — materials and printers database
window.MATERIALS = [
  { id: "pla",      name: "PLA",          tech: "FDM", price: 130, watts: 150, color: "#3aa7ff", waste: 3,  density: 1.24 },
  { id: "pla-plus", name: "PLA+",         tech: "FDM", price: 160, watts: 150, color: "#1f7fd6", waste: 3,  density: 1.24 },
  { id: "petg",     name: "PETG",         tech: "FDM", price: 150, watts: 180, color: "#2dd4a0", waste: 5,  density: 1.27 },
  { id: "abs",      name: "ABS",          tech: "FDM", price: 130, watts: 200, color: "#f5b71d", waste: 8,  density: 1.04 },
  { id: "asa",      name: "ASA",          tech: "FDM", price: 180, watts: 200, color: "#e89422", waste: 8,  density: 1.07 },
  { id: "tpu",      name: "TPU 95A",      tech: "FDM", price: 220, watts: 150, color: "#a78bfa", waste: 10, density: 1.21 },
  { id: "nylon",    name: "Nylon (PA)",   tech: "FDM", price: 320, watts: 220, color: "#9ca3af", waste: 10, density: 1.13 },
  { id: "pc",       name: "Policarbonato",tech: "FDM", price: 280, watts: 250, color: "#ef4d4d", waste: 12, density: 1.20 },
  { id: "pla-cf",   name: "PLA Carbono",  tech: "FDM", price: 280, watts: 160, color: "#1a1a1a", waste: 5,  density: 1.30 },
  { id: "petg-cf",  name: "PETG Carbono", tech: "FDM", price: 320, watts: 180, color: "#2a2a2a", waste: 6,  density: 1.30 },
  { id: "wood",     name: "Wood-fill",    tech: "FDM", price: 180, watts: 160, color: "#8b6f47", waste: 6,  density: 1.28 },
  { id: "silk",     name: "PLA Silk",     tech: "FDM", price: 170, watts: 150, color: "#fbd35a", waste: 4,  density: 1.24 },
  { id: "resin-std",name: "Resina Padrão",tech: "Resina", price: 250, watts: 60,  color: "#6366f1", waste: 5, density: 1.10 },
  { id: "resin-tough",name: "Resina ABS-like", tech: "Resina", price: 320, watts: 60, color: "#7c3aed", waste: 5, density: 1.12 },
  { id: "resin-flex",name: "Resina Flex", tech: "Resina", price: 380, watts: 60,  color: "#ec4899", waste: 5, density: 1.05 }
];

window.PRINTERS = [
  { group: "Bambu Lab", items: [
    { name: "A1 Mini",     watts: 80,  price: 2800 },
    { name: "A1",          watts: 120, price: 4200 },
    { name: "P1P",         watts: 350, price: 5400 },
    { name: "P1S",         watts: 350, price: 6800 },
    { name: "X1 Carbon",   watts: 350, price: 9800 },
    { name: "X1E",         watts: 600, price: 18500 },
    { name: "H2D",         watts: 1320, price: 24500 }
  ]},
  { group: "Creality", items: [
    { name: "Ender 3 V3 SE", watts: 110, price: 1300 },
    { name: "Ender 3 V2",    watts: 120, price: 1800 },
    { name: "Ender 3 S1 Pro",watts: 150, price: 2600 },
    { name: "K1",            watts: 220, price: 3700 },
    { name: "K1 Max",        watts: 350, price: 5900 },
    { name: "K2 Plus",       watts: 600, price: 11000 }
  ]},
  { group: "Anycubic", items: [
    { name: "Kobra 2 Neo", watts: 90,  price: 1500 },
    { name: "Kobra 2 Max", watts: 150, price: 3300 },
    { name: "Vyper",       watts: 120, price: 2200 },
    { name: "Photon Mono 2", watts: 45, price: 1800 },
    { name: "Photon Mono X2", watts: 60, price: 2900 }
  ]},
  { group: "Elegoo", items: [
    { name: "Neptune 4",      watts: 120, price: 1900 },
    { name: "Neptune 4 Pro",  watts: 150, price: 2400 },
    { name: "Mars 4 Ultra",   watts: 60,  price: 2200 },
    { name: "Saturn 3 Ultra", watts: 70,  price: 3700 }
  ]},
  { group: "FlashForge", items: [
    { name: "Adventurer 5M",     watts: 150, price: 3600 },
    { name: "Adventurer 5M Pro", watts: 180, price: 5100 },
    { name: "Creator Pro 2",     watts: 300, price: 6200 }
  ]}
];

window.FINISHING_PRESETS = [
  { id: "none",  name: "Sem acabamento", minutes: 0 },
  { id: "clean", name: "Limpeza/remover suportes", minutes: 5 },
  { id: "sand",  name: "Lixamento básico", minutes: 20 },
  { id: "sand-prime", name: "Lixa + primer", minutes: 45 },
  { id: "paint-basic", name: "Pintura básica", minutes: 60 },
  { id: "paint-detail", name: "Pintura detalhada", minutes: 120 },
  { id: "assembly", name: "Montagem/colagem", minutes: 30 }
];

window.PLATFORM_PRESETS = [
  { id: "none",          name: "Venda direta",       fee: 0 },
  { id: "ml-classic",    name: "Mercado Livre Clássico", fee: 11 },
  { id: "ml-premium",    name: "Mercado Livre Premium",  fee: 16 },
  { id: "shopee",        name: "Shopee",             fee: 14 },
  { id: "amazon",        name: "Amazon",             fee: 15 },
  { id: "shopify",       name: "Shopify (Pix/Cartão)", fee: 4 },
  { id: "instagram",     name: "Instagram/Direct",   fee: 0 }
];
