// CIDesign Studio — calculation engine + storage
const STORAGE_KEYS = {
  STATE: "cd3d_state_v1",
  HISTORY: "cd3d_history_v1",
  TWEAKS: "cd3d_tweaks_v1"
};

const DEFAULT_STATE = {
  // material
  materialId: "pla",
  pieceWeight: 50,
  supportWeight: 5,
  spoolCost: 130,
  spoolWeight: 1000,
  filamentChanges: 0, // AMS / multi-material color changes
  changeMinutes: 2,   // minutes per color change
  failureRate: 5,     // %

  // print
  printerName: "Bambu Lab A1",
  printerWatts: 120,
  printerPrice: 4200,
  printerLifeHours: 5000,
  printHours: 3,
  printMinutes: 0,
  energyRate: 0.85,
  bedSetupMinutes: 5,
  batchPieces: 1,    // peças no mesmo lote (compartilham tempo de setup)

  // labor
  hourlyRate: 35,
  finishingId: "clean",
  finishingMinutes: 5,
  designHours: 0,
  packagingCost: 5.0,

  // pricing
  quantity: 1,
  profitMargin: 100,
  platformId: "none",
  platformFee: 0,
  shippingCost: 0,
  shippingIncluded: false,
  taxRate: 0, // ISS / Simples nacional opcional

  // quote
  clientName: "",
  projectName: "",
  validityDays: 15,
  observations: "",
  quoteNumber: ""
};

function calculate(s) {
  const totalWeight = (Number(s.pieceWeight) || 0) + (Number(s.supportWeight) || 0);
  const failureMultiplier = 1 + ((Number(s.failureRate) || 0) / 100);
  const effectiveWeight = totalWeight * failureMultiplier;
  const costPerGram = (Number(s.spoolCost) || 0) / Math.max(1, Number(s.spoolWeight) || 1);
  const filamentCost = effectiveWeight * costPerGram;

  const printHoursTotal = (Number(s.printHours) || 0) + (Number(s.printMinutes) || 0) / 60;
  const colorChangeHours = ((Number(s.filamentChanges) || 0) * (Number(s.changeMinutes) || 0)) / 60;
  const setupHours = (Number(s.bedSetupMinutes) || 0) / 60;
  const machineHoursPerPiece = printHoursTotal + colorChangeHours + setupHours / Math.max(1, Number(s.batchPieces) || 1);

  const energyCost = (Number(s.printerWatts) || 0) / 1000 * machineHoursPerPiece * (Number(s.energyRate) || 0);

  // Depreciation (amortization): printer price / life hours * machine hours
  const wearCost = (Number(s.printerPrice) || 0) / Math.max(1, Number(s.printerLifeHours) || 1) * machineHoursPerPiece;

  const finishingHours = (Number(s.finishingMinutes) || 0) / 60;
  const designHoursPerPiece = (Number(s.designHours) || 0) / Math.max(1, Number(s.quantity) || 1);
  const laborHours = finishingHours + designHoursPerPiece;
  const laborCost = laborHours * (Number(s.hourlyRate) || 0);

  const packagingCost = Number(s.packagingCost) || 0;

  const productionCost = filamentCost + energyCost + wearCost + laborCost + packagingCost;

  // Profit
  const margin = (Number(s.profitMargin) || 0) / 100;
  const priceBeforeFees = productionCost * (1 + margin);

  // Platform fees and tax — gross-up so seller still gets target net
  const fee = (Number(s.platformFee) || 0) / 100;
  const tax = (Number(s.taxRate) || 0) / 100;
  const totalDeduction = fee + tax;
  const grossPrice = totalDeduction < 1
    ? priceBeforeFees / (1 - totalDeduction)
    : priceBeforeFees;
  const platformFeeValue = grossPrice * fee;
  const taxValue = grossPrice * tax;

  const shipping = Number(s.shippingCost) || 0;
  const shippingIncluded = !!s.shippingIncluded;
  const finalUnitPrice = grossPrice + (shippingIncluded ? shipping : 0);

  const profit = priceBeforeFees - productionCost;

  const qty = Math.max(1, Number(s.quantity) || 1);
  const totalCost = productionCost * qty;
  const totalRevenue = finalUnitPrice * qty;
  const totalProfit = profit * qty;

  // hourly machine rate
  const hourlyMachineRate = machineHoursPerPiece > 0 ? finalUnitPrice / machineHoursPerPiece : 0;

  return {
    // breakdown
    filamentCost,
    energyCost,
    wearCost,
    laborCost,
    packagingCost,
    platformFeeValue,
    taxValue,
    shipping,
    shippingIncluded,
    // totals
    productionCost,
    profit,
    grossPrice,
    finalUnitPrice,
    totalCost,
    totalRevenue,
    totalProfit,
    // misc
    machineHoursPerPiece,
    effectiveWeight,
    hourlyMachineRate,
    qty
  };
}

// Reverse calc — given desired final price, what's the margin?
function reverseCalc(s, targetPrice) {
  const c = calculate({ ...s, profitMargin: 0 });
  // Need: targetPrice * (1 - feeRate - taxRate) - shippingIncluded ? = productionCost * (1 + m)
  // Solve for m
  const fee = (Number(s.platformFee) || 0) / 100;
  const tax = (Number(s.taxRate) || 0) / 100;
  const shipping = s.shippingIncluded ? (Number(s.shippingCost) || 0) : 0;
  const netReceived = (targetPrice - shipping) * (1 - fee - tax);
  if (c.productionCost <= 0) return { margin: 0, profit: 0 };
  const margin = (netReceived / c.productionCost - 1) * 100;
  const profit = netReceived - c.productionCost;
  return { margin, profit };
}

window.CD3D = { calculate, reverseCalc, STORAGE_KEYS, DEFAULT_STATE };

// Storage helpers
window.cdStorage = {
  load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }
};

// Currency formatter
window.fmtBRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
window.fmtNum = (n, d = 2) => Number(n || 0).toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });
window.fmtPct = (n) => Number(n || 0).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";
