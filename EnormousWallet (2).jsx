import { useState, useRef } from "react";

const DEFAULT_ASSETS = [
  { id: 1, symbol: "BTC", name: "Bitcoin",    amount: "2.48310000",      value: "164,821.04", change: "+2.34%", positive: true,  color: "#F7931A", bg: "#F7931A18" },
  { id: 2, symbol: "ETH", name: "Ethereum",   amount: "18.92500000",     value: "58,114.75",  change: "+1.12%", positive: true,  color: "#627EEA", bg: "#627EEA18" },
  { id: 3, symbol: "SOL", name: "Solana",     amount: "312.75000000",    value: "46,131.75",  change: "-0.87%", positive: false, color: "#9945FF", bg: "#9945FF18" },
  { id: 4, symbol: "XRP", name: "Ripple",     amount: "45,200.00000000", value: "110,388.00", change: "+3.45%", positive: true,  color: "#00AAE4", bg: "#00AAE418" },
  { id: 5, symbol: "AVAX", name: "Avalanche", amount: "890.50000000",    value: "28,416.25",  change: "-1.22%", positive: false, color: "#E84142", bg: "#E8414218" },
];

const SPARKLINES = {
  BTC:  [40,44,42,48,46,52,50,58,54,60,57,64],
  ETH:  [30,32,31,35,33,30,28,32,36,34,38,40],
  SOL:  [55,58,60,57,54,50,48,52,49,46,44,42],
  XRP:  [20,22,25,24,28,30,32,35,38,36,40,44],
  AVAX: [60,58,62,60,56,54,58,55,52,50,48,46],
};

const fmtBal = (v) => {
  const n = parseFloat(String(v).replace(/,/g, ""));
  return isNaN(n) ? v : n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

/* ── icons ── */
const GearIcon = ({ s = 18, c = "#9B9B9B" }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);
const ChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF4C4C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);
const ReceiveIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="8 17 12 21 16 17"/><line x1="12" y1="21" x2="12" y2="3"/>
  </svg>
);
const SwapIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
  </svg>
);

/* ── Sparkline ── */
function Sparkline({ data, color, positive }) {
  const w = 80, h = 32;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
    </svg>
  );
}

/* ── Detail Sparkline (larger) ── */
function DetailSparkline({ data, color }) {
  const w = 320, h = 80;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 8) - 4;
    return `${x},${y}`;
  });
  const pathD = "M " + pts.map(p => p).join(" L ");
  const areaD = pathD + ` L ${w},${h} L 0,${h} Z`;
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#sparkGrad)"/>
      <path d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function EnormousWallet() {
  const [assets, setAssets]             = useState(DEFAULT_ASSETS);
  const [totalBalance, setTotalBalance] = useState("408,271.79");
  const [selected, setSelected]         = useState(null);          // asset detail view
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab]   = useState("balance");
  const [toast, setToast]               = useState(null);
  const [editBalance, setEditBalance]   = useState("");
  const [editingId, setEditingId]       = useState(null);
  const [editAmt, setEditAmt]           = useState("");
  const [newSym, setNewSym]             = useState("");
  const [newName, setNewName]           = useState("");
  const [newAmt, setNewAmt]             = useState("");
  const toastRef = useRef(null);

  const showToast = (msg, success = true) => {
    setToast({ msg, success });
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 2600);
  };

  const saveBalance = () => {
    if (editBalance.trim()) { setTotalBalance(editBalance.trim()); setEditBalance(""); showToast("Balance updated"); }
  };
  const saveAmt = (id) => {
    setAssets(p => p.map(a => a.id === id ? { ...a, amount: editAmt } : a));
    if (selected?.id === id) setSelected(s => ({ ...s, amount: editAmt }));
    setEditingId(null); showToast("Amount saved");
  };
  const removeAsset = (id) => {
    setAssets(p => p.filter(a => a.id !== id));
    if (selected?.id === id) setSelected(null);
  };
  const addAsset = () => {
    if (!newSym.trim() || !newName.trim()) return;
    const colors = ["#F7931A","#627EEA","#9945FF","#00AAE4","#E84142","#00C896","#FF6B35"];
    const c = colors[assets.length % colors.length];
    setAssets(p => [...p, { id: Date.now(), symbol: newSym.toUpperCase().trim(), name: newName.trim(), amount: newAmt.trim() || "0.00000000", value: "0.00", change: "0.00%", positive: true, color: c, bg: c + "18" }]);
    setNewSym(""); setNewName(""); setNewAmt(""); showToast(`${newSym.toUpperCase()} added`);
  };

  /* ── palette ── */
  const C = {
    bg:       "#0F0F10",
    card:     "#181818",
    border:   "#242424",
    border2:  "#2C2C2C",
    text:     "#FFFFFF",
    sub:      "#9B9B9B",
    faint:    "#3A3A3A",
    accent:   "#7B61FF",   // Ledger purple
    green:    "#00D395",
    red:      "#FF4D4D",
  };

  const S = {
    root: { minHeight:"100vh", background: C.bg, display:"flex", justifyContent:"center", fontFamily:"'Inter','SF Pro Display',-apple-system,sans-serif" },
    phone: { width:"100%", maxWidth:"420px", minHeight:"100vh", background: C.bg, display:"flex", flexDirection:"column", position:"relative" },

    /* header */
    header: { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"52px 20px 14px", borderBottom:`1px solid ${C.border}` },
    logoWrap: { display:"flex", alignItems:"center", gap:"10px" },
    logoBox: { width:"28px", height:"28px", borderRadius:"8px", background: C.accent, display:"flex", alignItems:"center", justifyContent:"center" },
    logoText: { fontSize:"13px", fontWeight:"700", letterSpacing:"0.05em", color: C.text },
    gearBtn: { background:"none", border:`1px solid ${C.border2}`, borderRadius:"8px", width:"36px", height:"36px", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" },

    /* balance hero */
    hero: { padding:"28px 20px 20px", borderBottom:`1px solid ${C.border}` },
    heroLabel: { fontSize:"11px", fontWeight:"600", letterSpacing:"0.14em", textTransform:"uppercase", color: C.sub, marginBottom:"8px" },
    heroAmount: { fontSize:"38px", fontWeight:"700", color: C.text, letterSpacing:"-0.03em", lineHeight:1, fontVariantNumeric:"tabular-nums" },
    heroCurrency: { fontSize:"16px", color: C.sub, fontWeight:"400", marginLeft:"6px" },
    heroChange: { marginTop:"8px", fontSize:"12px", fontWeight:"600", color: C.green },

    /* section */
    sectionHead: { padding:"18px 20px 10px", display:"flex", justifyContent:"space-between", alignItems:"center" },
    sectionLabel: { fontSize:"11px", fontWeight:"700", letterSpacing:"0.14em", textTransform:"uppercase", color: C.sub },

    /* asset list */
    list: { overflowY:"auto", flex:1, paddingBottom:"20px" },
    row: { display:"flex", alignItems:"center", gap:"12px", padding:"14px 20px", borderBottom:`1px solid ${C.border}`, cursor:"pointer", transition:"background 0.15s" },
    iconBox: (bg) => ({ width:"40px", height:"40px", borderRadius:"12px", background: bg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:"11px", fontWeight:"800" }),
    rowInfo: { flex:1, minWidth:0 },
    rowName: { fontSize:"14px", fontWeight:"600", color: C.text, marginBottom:"2px" },
    rowSub: { fontSize:"12px", color: C.sub, fontVariantNumeric:"tabular-nums" },
    rowRight: { textAlign:"right", flexShrink:0 },
    rowValue: { fontSize:"14px", fontWeight:"600", color: C.text, fontVariantNumeric:"tabular-nums", marginBottom:"2px" },
    rowChange: (pos) => ({ fontSize:"12px", fontWeight:"600", color: pos ? C.green : C.red }),

    /* detail view */
    detailHeader: { display:"flex", alignItems:"center", gap:"12px", padding:"52px 20px 16px", borderBottom:`1px solid ${C.border}` },
    backBtn: { background:"none", border:`1px solid ${C.border2}`, borderRadius:"8px", width:"36px", height:"36px", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0 },
    detailTitle: { fontSize:"16px", fontWeight:"700", color: C.text },
    detailSub: { fontSize:"12px", color: C.sub, marginTop:"2px" },
    detailHero: { padding:"24px 20px 0" },
    detailAmt: { fontSize:"32px", fontWeight:"700", color: C.text, letterSpacing:"-0.02em", fontVariantNumeric:"tabular-nums" },
    detailVal: { fontSize:"14px", color: C.sub, marginTop:"4px", fontVariantNumeric:"tabular-nums" },
    chartWrap: { padding:"16px 0 8px", margin:"0 0" },
    timeRow: { display:"flex", gap:"6px", padding:"0 20px 20px" },
    timeBtn: (active) => ({ padding:"5px 12px", borderRadius:"6px", border:"none", background: active ? C.accent : "transparent", color: active ? "#fff" : C.sub, fontSize:"11px", fontWeight:"700", cursor:"pointer", letterSpacing:"0.06em" }),

    /* action buttons row */
    actionRow: { display:"flex", gap:"10px", padding:"0 20px 20px" },
    actionBtn: (bg, border) => ({ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"6px", padding:"14px 8px", background: bg, border:`1px solid ${border}`, borderRadius:"14px", cursor:"pointer", color:"#fff", fontSize:"12px", fontWeight:"700", letterSpacing:"0.06em" }),

    /* detail stats */
    statsGrid: { margin:"0 20px", background: C.card, borderRadius:"14px", border:`1px solid ${C.border2}`, overflow:"hidden" },
    statRow: { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"13px 16px", borderBottom:`1px solid ${C.border}` },
    statLabel: { fontSize:"12px", color: C.sub },
    statValue: { fontSize:"12px", fontWeight:"600", color: C.text, fontVariantNumeric:"tabular-nums" },

    /* tx history */
    txSection: { padding:"20px 20px 0" },
    txLabel: { fontSize:"11px", fontWeight:"700", letterSpacing:"0.14em", textTransform:"uppercase", color: C.sub, marginBottom:"12px" },
    txRow: { display:"flex", alignItems:"center", gap:"12px", paddingBottom:"14px" },
    txDot: (c) => ({ width:"36px", height:"36px", borderRadius:"10px", background: c + "18", border:`1px solid ${c}30`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }),
    txInfo: { flex:1 },
    txName: { fontSize:"13px", fontWeight:"600", color: C.text },
    txDate: { fontSize:"11px", color: C.sub, marginTop:"2px" },
    txAmt: (pos) => ({ fontSize:"13px", fontWeight:"700", color: pos ? C.green : C.red, fontVariantNumeric:"tabular-nums", textAlign:"right" }),

    /* settings */
    overlay: { position:"fixed", inset:0, background:"rgba(0,0,0,0.8)", backdropFilter:"blur(6px)", zIndex:50, display:"flex", alignItems:"flex-end", justifyContent:"center" },
    panel: { width:"100%", maxWidth:"420px", background:"#141414", border:`1px solid ${C.border2}`, borderBottom:"none", borderRadius:"20px 20px 0 0", padding:"0 0 40px", maxHeight:"85vh", overflowY:"auto" },
    handle: { width:"32px", height:"3px", background: C.faint, borderRadius:"2px", margin:"12px auto 18px" },
    panelTitle: { fontSize:"13px", fontWeight:"700", letterSpacing:"0.14em", textTransform:"uppercase", color: C.text, padding:"0 20px 14px", borderBottom:`1px solid ${C.border}` },
    tabRow: { display:"flex", gap:"6px", padding:"14px 20px 0", marginBottom:"18px" },
    tab: (a) => ({ flex:1, padding:"9px", borderRadius:"8px", border:`1px solid ${a ? C.accent : C.border2}`, background: a ? C.accent + "18" : "transparent", color: a ? C.accent : C.sub, fontSize:"11px", fontWeight:"700", letterSpacing:"0.1em", textTransform:"uppercase", cursor:"pointer", textAlign:"center" }),
    panelSection: { padding:"0 20px" },
    fieldLabel: { fontSize:"10px", fontWeight:"700", letterSpacing:"0.18em", textTransform:"uppercase", color: C.sub, marginBottom:"8px" },
    input: { width:"100%", background:"#1E1E1E", border:`1px solid ${C.border2}`, borderRadius:"10px", padding:"13px 14px", color: C.text, fontSize:"15px", fontWeight:"600", outline:"none", boxSizing:"border-box", marginBottom:"10px", fontVariantNumeric:"tabular-nums" },
    saveBtn: { width:"100%", padding:"14px", background: C.accent, border:"none", borderRadius:"10px", color:"#fff", fontSize:"13px", fontWeight:"700", letterSpacing:"0.1em", textTransform:"uppercase", cursor:"pointer", marginBottom:"6px" },
    manageRow: { display:"flex", alignItems:"center", gap:"10px", padding:"12px 0", borderBottom:`1px solid ${C.border}` },
    manageDot: (c) => ({ width:"7px", height:"7px", borderRadius:"50%", background: c, flexShrink:0 }),
    manageName: { flex:1, fontSize:"13px", fontWeight:"600", color: C.text },
    manageSym: { fontSize:"11px", color: C.sub, fontWeight:"600", letterSpacing:"0.06em", marginRight:"8px" },
    trashBtn: { background:"rgba(255,77,77,0.1)", border:`1px solid rgba(255,77,77,0.2)`, borderRadius:"7px", width:"30px", height:"30px", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" },
    divider: { height:"1px", background: C.border, margin:"16px 0" },
    addRow: { display:"flex", gap:"8px", marginBottom:"8px" },
    addInput: { flex:1, background:"#1E1E1E", border:`1px solid ${C.border2}`, borderRadius:"8px", padding:"10px 12px", color: C.text, fontSize:"13px", fontWeight:"600", outline:"none" },
    addBtn: { display:"flex", alignItems:"center", gap:"6px", padding:"10px 16px", background: C.accent, border:"none", borderRadius:"8px", color:"#fff", fontSize:"12px", fontWeight:"700", cursor:"pointer", whiteSpace:"nowrap" },

    /* inline edit */
    inlineEdit: { display:"flex", gap:"6px", alignItems:"center" },
    inlineInput: { flex:1, background:"#1E1E1E", border:`1px solid ${C.accent}`, borderRadius:"7px", padding:"6px 10px", color: C.text, fontSize:"13px", fontWeight:"600", outline:"none", fontVariantNumeric:"tabular-nums" },
    checkBtn: { background: C.accent, border:"none", borderRadius:"7px", width:"30px", height:"30px", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" },

    /* toast */
    toast: (success) => ({ position:"fixed", top:"58px", left:"50%", transform:"translateX(-50%)", background: success ? "rgba(0,211,149,0.12)" : "rgba(255,77,77,0.12)", border:`1px solid ${success ? C.green : C.red}`, backdropFilter:"blur(12px)", borderRadius:"10px", padding:"11px 20px", color: success ? C.green : C.red, fontSize:"12px", fontWeight:"700", letterSpacing:"0.06em", zIndex:100, whiteSpace:"nowrap", boxShadow:`0 4px 20px rgba(0,0,0,0.4)` }),
  };

  const MOCK_TX = (asset) => [
    { id:1, type:"Received",  date:"Jun 18, 2026", amt:`+0.12 ${asset.symbol}`, pos:true  },
    { id:2, type:"Sent",      date:"Jun 14, 2026", amt:`-0.05 ${asset.symbol}`, pos:false },
    { id:3, type:"Received",  date:"Jun 09, 2026", amt:`+0.31 ${asset.symbol}`, pos:true  },
  ];

  const [activeTime, setActiveTime] = useState("1W");

  /* ── DETAIL VIEW ── */
  if (selected) {
    const asset = assets.find(a => a.id === selected.id) || selected;
    const spark = SPARKLINES[asset.symbol] || SPARKLINES.BTC;
    return (
      <div style={S.root}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
          *{box-sizing:border-box;margin:0;padding:0;}
          ::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-thumb{background:#333;border-radius:2px;}
          button:active{opacity:0.8;}
        `}</style>
        <div style={S.phone}>
          {toast && <div style={S.toast(toast.success)}>{toast.msg}</div>}

          {/* back header */}
          <div style={S.detailHeader}>
            <button style={S.backBtn} onClick={() => setSelected(null)}><BackIcon /></button>
            <div>
              <div style={S.detailTitle}>{asset.name}</div>
              <div style={S.detailSub}>{asset.symbol} · Crypto</div>
            </div>
            <div style={{ marginLeft:"auto", width:"36px", height:"36px", borderRadius:"12px", background: asset.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:"800", color: asset.color }}>{asset.symbol.slice(0,3)}</div>
          </div>

          <div style={{ overflowY:"auto", flex:1, paddingBottom:"30px" }}>
            {/* amount */}
            <div style={S.detailHero}>
              <div style={S.detailAmt}>{asset.amount} <span style={{ fontSize:"18px", color: C.sub, fontWeight:"500" }}>{asset.symbol}</span></div>
              <div style={S.detailVal}>≈ ${fmtBal(asset.value)} USD &nbsp;<span style={{ color: asset.positive ? C.green : C.red }}>{asset.change}</span></div>
            </div>

            {/* chart */}
            <div style={S.chartWrap}><DetailSparkline data={spark} color={asset.color} /></div>
            <div style={S.timeRow}>
              {["1D","1W","1M","3M","1Y"].map(t => (
                <button key={t} style={S.timeBtn(activeTime === t)} onClick={() => setActiveTime(t)}>{t}</button>
              ))}
            </div>

            {/* action buttons — Buy & Sell appear here */}
            <div style={S.actionRow}>
              <button style={S.actionBtn("rgba(0,211,149,0.1)", "rgba(0,211,149,0.3)")} onClick={() => showToast(`✓ Buy order placed — Transaction Successful`)}>
                <ReceiveIcon /><span style={{ color: C.green }}>Buy</span>
              </button>
              <button style={S.actionBtn("rgba(255,77,77,0.1)", "rgba(255,77,77,0.3)")} onClick={() => showToast(`✓ Sell executed — Transaction Successful`)}>
                <SendIcon /><span style={{ color: C.red }}>Sell</span>
              </button>
              <button style={S.actionBtn("#1E1E1E", C.border2)} onClick={() => showToast("Swap initiated")}>
                <SwapIcon /><span style={{ color: C.sub }}>Swap</span>
              </button>
            </div>

            {/* stats */}
            <div style={S.statsGrid}>
              <div style={S.statRow}><span style={S.statLabel}>Portfolio share</span><span style={S.statValue}>—</span></div>
              <div style={S.statRow}><span style={S.statLabel}>24h change</span><span style={{ ...S.statValue, color: asset.positive ? C.green : C.red }}>{asset.change}</span></div>
              <div style={S.statRow}><span style={S.statLabel}>Holdings</span><span style={S.statValue}>{asset.amount} {asset.symbol}</span></div>
              <div style={{ ...S.statRow, borderBottom:"none", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={S.statLabel}>Edit amount</span>
                {editingId === asset.id ? (
                  <div style={{ ...S.inlineEdit, flex:1, marginLeft:"12px" }}>
                    <input autoFocus style={S.inlineInput} value={editAmt} onChange={e => setEditAmt(e.target.value)} onKeyDown={e => e.key==="Enter" && saveAmt(asset.id)} placeholder="New amount…"/>
                    <button style={S.checkBtn} onClick={() => saveAmt(asset.id)}><CheckIcon /></button>
                  </div>
                ) : (
                  <button style={{ background:"none", border:`1px solid ${C.border2}`, borderRadius:"7px", padding:"5px 12px", color: C.sub, fontSize:"11px", fontWeight:"700", cursor:"pointer", letterSpacing:"0.08em" }} onClick={() => { setEditingId(asset.id); setEditAmt(asset.amount); }}>Edit</button>
                )}
              </div>
            </div>

            {/* transaction history */}
            <div style={S.txSection}>
              <div style={S.txLabel}>Recent Transactions</div>
              {MOCK_TX(asset).map(tx => (
                <div key={tx.id} style={S.txRow}>
                  <div style={S.txDot(asset.color)}>
                    {tx.pos ? <ReceiveIcon /> : <SendIcon />}
                  </div>
                  <div style={S.txInfo}>
                    <div style={S.txName}>{tx.type}</div>
                    <div style={S.txDate}>{tx.date}</div>
                  </div>
                  <div style={S.txAmt(tx.pos)}>{tx.amt}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── DASHBOARD ── */
  return (
    <div style={S.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-thumb{background:#333;border-radius:2px;}
        button:active{opacity:0.8;}
        .asset-row:hover{background:#161616;}
      `}</style>

      <div style={S.phone}>
        {toast && <div style={S.toast(toast.success)}>{toast.msg}</div>}

        {/* Header */}
        <div style={S.header}>
          <div style={S.logoWrap}>
            <div style={S.logoBox}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            </div>
            <span style={S.logoText}>Enormous Wallet</span>
          </div>
          <button style={S.gearBtn} onClick={() => setSettingsOpen(true)}><GearIcon /></button>
        </div>

        {/* Balance Hero */}
        <div style={S.hero}>
          <div style={S.heroLabel}>Total Balance</div>
          <div style={S.heroAmount}>
            <span style={{ fontSize:"20px", color: C.sub, fontWeight:"400" }}>$</span>
            {fmtBal(totalBalance)}
            <span style={S.heroCurrency}>USD</span>
          </div>
          <div style={S.heroChange}>▲ +14.82% this week</div>
        </div>

        {/* Asset list */}
        <div style={S.sectionHead}>
          <span style={S.sectionLabel}>Assets</span>
          <span style={{ fontSize:"11px", color: C.sub }}>{assets.length} tokens</span>
        </div>

        <div style={S.list}>
          {assets.map(asset => (
            <div key={asset.id} className="asset-row" style={S.row} onClick={() => setSelected(asset)}>
              <div style={S.iconBox(asset.bg)}>
                <span style={{ color: asset.color, fontSize:"11px", fontWeight:"800" }}>{asset.symbol.slice(0,3)}</span>
              </div>
              <div style={S.rowInfo}>
                <div style={S.rowName}>{asset.name}</div>
                <div style={S.rowSub}>{asset.amount} {asset.symbol}</div>
              </div>
              <div style={{ marginRight:"8px" }}>
                <Sparkline data={SPARKLINES[asset.symbol] || SPARKLINES.BTC} color={asset.color} positive={asset.positive} />
              </div>
              <div style={S.rowRight}>
                <div style={S.rowValue}>${fmtBal(asset.value)}</div>
                <div style={S.rowChange(asset.positive)}>{asset.change}</div>
              </div>
              <ChevronRight />
            </div>
          ))}
        </div>
      </div>

      {/* Settings Overlay */}
      {settingsOpen && (
        <div style={S.overlay} onClick={e => { if (e.target === e.currentTarget) setSettingsOpen(false); }}>
          <div style={S.panel}>
            <div style={S.handle} />
            <div style={S.panelTitle}>Settings</div>
            <div style={S.tabRow}>
              <div style={S.tab(settingsTab === "balance")} onClick={() => setSettingsTab("balance")}>Balance</div>
              <div style={S.tab(settingsTab === "assets")} onClick={() => setSettingsTab("assets")}>Assets</div>
            </div>

            {settingsTab === "balance" && (
              <div style={S.panelSection}>
                <div style={S.fieldLabel}>Set Total Balance (USD)</div>
                <div style={{ fontSize:"11px", color: C.sub, marginBottom:"10px" }}>Current: ${fmtBal(totalBalance)}</div>
                <input style={S.input} placeholder="e.g. 12,500,000.00" value={editBalance} onChange={e => setEditBalance(e.target.value)} onKeyDown={e => e.key==="Enter" && saveBalance()} />
                <button style={S.saveBtn} onClick={saveBalance}>Save Balance</button>
              </div>
            )}

            {settingsTab === "assets" && (
              <div style={S.panelSection}>
                <div style={S.fieldLabel}>Manage Assets</div>
                {assets.map(a => (
                  <div key={a.id} style={S.manageRow}>
                    <div style={S.manageDot(a.color)} />
                    <div style={S.manageName}>{a.name}</div>
                    <span style={S.manageSym}>{a.symbol}</span>
                    <button style={S.trashBtn} onClick={() => removeAsset(a.id)}><TrashIcon /></button>
                  </div>
                ))}
                <div style={S.divider} />
                <div style={S.fieldLabel}>Add Asset</div>
                <div style={S.addRow}>
                  <input style={{ ...S.addInput, maxWidth:"80px" }} placeholder="Symbol" value={newSym} onChange={e => setNewSym(e.target.value)} />
                  <input style={S.addInput} placeholder="Full name" value={newName} onChange={e => setNewName(e.target.value)} />
                </div>
                <div style={{ ...S.addRow, marginBottom:"14px" }}>
                  <input style={S.addInput} placeholder="Amount" value={newAmt} onChange={e => setNewAmt(e.target.value)} />
                </div>
                <button style={S.addBtn} onClick={addAsset}><PlusIcon /> Add Asset</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
