import { useState, useEffect, useCallback } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Figtree:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');`;

const THEMES = {
  light: {
    id: "light", label: "Light", icon: "☀",
    bg: "#F7F7F5", surface: "#FFFFFF", surfaceAlt: "#F2F2EF",
    border: "#E5E5E0", borderStrong: "#D0D0C8",
    text: "#1A1A18", textSecondary: "#6B6B65", textMuted: "#A0A09A",
    accent: "#2563EB", accentBg: "#EFF6FF",
    success: "#059669", successBg: "#ECFDF5",
    warning: "#D97706", warningBg: "#FFFBEB",
    danger: "#DC2626", dangerBg: "#FEF2F2",
    shadow: "0 1px 3px rgba(0,0,0,0.08)", shadowMd: "0 4px 12px rgba(0,0,0,0.08)",
  },
  slate: {
    id: "slate", label: "Slate", icon: "◑",
    bg: "#0F1117", surface: "#181B24", surfaceAlt: "#1F2330",
    border: "#2A2E3F", borderStrong: "#373C52",
    text: "#E8E8EA", textSecondary: "#9B9EAD", textMuted: "#5C5F70",
    accent: "#4F80FF", accentBg: "#1A2240",
    success: "#10B981", successBg: "#0A2018",
    warning: "#F59E0B", warningBg: "#1F1800",
    danger: "#EF4444", dangerBg: "#200A0A",
    shadow: "0 1px 3px rgba(0,0,0,0.4)", shadowMd: "0 4px 16px rgba(0,0,0,0.4)",
  },
  navy: {
    id: "navy", label: "Executive", icon: "◆",
    bg: "#0B0E1A", surface: "#111525", surfaceAlt: "#171C2E",
    border: "#1E2540", borderStrong: "#283050",
    text: "#EEF0F8", textSecondary: "#8B91AC", textMuted: "#4E5470",
    accent: "#C9A84C", accentBg: "#1C1708",
    success: "#34D399", successBg: "#061510",
    warning: "#FBBF24", warningBg: "#1A1200",
    danger: "#F87171", dangerBg: "#1C0808",
    shadow: "0 1px 3px rgba(0,0,0,0.5)", shadowMd: "0 4px 16px rgba(0,0,0,0.5)",
  },
  forest: {
    id: "forest", label: "Forest", icon: "◉",
    bg: "#F5F7F4", surface: "#FFFFFF", surfaceAlt: "#EDF0EB",
    border: "#D8DDD5", borderStrong: "#C2C9BD",
    text: "#1C2118", textSecondary: "#5A6654", textMuted: "#9AA394",
    accent: "#2D6A4F", accentBg: "#EAF4EE",
    success: "#2D6A4F", successBg: "#EAF4EE",
    warning: "#A67C00", warningBg: "#FFF8E1",
    danger: "#C0392B", dangerBg: "#FDECEA",
    shadow: "0 1px 3px rgba(0,0,0,0.07)", shadowMd: "0 4px 12px rgba(0,0,0,0.07)",
  }
};

const PRESET_BRANDS = [
  "Mamaearth", "boAt Lifestyle", "Wow Skin Science", "Sugar Cosmetics",
  "Plum Goodness", "The Man Company", "Lenskart", "Nykaa Beauty"
];

const riskScore = (s) => s >= 70 ? "critical" : s >= 45 ? "high" : s >= 20 ? "medium" : "low";
const riskLabel = (s) => s >= 70 ? "Critical" : s >= 45 ? "High Risk" : s >= 20 ? "Moderate" : "Stable";
const trendIcon = (t) => t === "UP" ? "↑" : t === "DOWN" ? "↓" : "→";
const trendLabel = (t) => t === "UP" ? "Improving" : t === "DOWN" ? "Declining" : "Stable";

const CHANNEL_META = {
  reddit: { abbr: "R·", label: "Reddit", color: "#FF4500" },
  amazon: { abbr: "A·", label: "Amazon", color: "#FF9900" },
  twitter: { abbr: "X·", label: "Twitter / X", color: "#1DA1F2" },
  news: { abbr: "N·", label: "News Media", color: "#6366F1" },
  google: { abbr: "G·", label: "Google", color: "#34A853" },
  instagram: { abbr: "IG", label: "Instagram", color: "#E1306C" },
  nykaa: { abbr: "NY", label: "Nykaa", color: "#FC2779" }
};

const ISSUE_META = {
  productQuality: "Product Quality",
  delivery: "Delivery",
  packaging: "Packaging",
  pricing: "Pricing",
  customerSupport: "Customer Support",
  sideEffects: "Side Effects",
  trust: "Trust & Authenticity"
};

function Badge({ children, variant = "default", t }) {
  const variants = {
    default: { bg: t.surfaceAlt, color: t.textSecondary, border: t.border },
    success: { bg: t.successBg, color: t.success, border: "transparent" },
    warning: { bg: t.warningBg, color: t.warning, border: "transparent" },
    danger: { bg: t.dangerBg, color: t.danger, border: "transparent" },
    accent: { bg: t.accentBg, color: t.accent, border: "transparent" },
  };
  const v = variants[variant] || variants.default;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", padding: "2px 8px", borderRadius: "4px",
      background: v.bg, color: v.color, border: `1px solid ${v.border}`,
      fontFamily: "'Figtree', sans-serif", fontSize: "11px", fontWeight: 600,
      letterSpacing: "0.01em", whiteSpace: "nowrap"
    }}>{children}</span>
  );
}

function Card({ children, style = {}, t, padded = true }) {
  return (
    <div style={{
      background: t.surface, border: `1px solid ${t.border}`,
      borderRadius: "10px", boxShadow: t.shadow,
      padding: padded ? "20px" : 0, ...style
    }}>{children}</div>
  );
}

function SectionLabel({ children, t }) {
  return (
    <div style={{
      fontFamily: "'Figtree', sans-serif", fontSize: "11px", fontWeight: 700,
      color: t.textMuted, letterSpacing: "0.08em",
      textTransform: "uppercase", marginBottom: "14px"
    }}>{children}</div>
  );
}

function ProgressBar({ value, color, t, height = 5 }) {
  return (
    <div style={{ height, background: t.surfaceAlt, borderRadius: "99px", overflow: "hidden" }}>
      <div style={{ width: `${Math.min(value, 100)}%`, height: "100%", background: color, borderRadius: "99px", transition: "width 0.8s ease" }} />
    </div>
  );
}

function ScoreRing({ score, size = 68, sw = 6, color }) {
  const r = (size - sw * 2) / 2;
  const circ = 2 * Math.PI * r;
  const progress = (score / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#88888820" strokeWidth={sw} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={sw}
        strokeDasharray={`${progress} ${circ}`} strokeLinecap="round"
        style={{ transition: "stroke-dasharray 1s ease" }} />
    </svg>
  );
}

function RiskBadge({ score, t }) {
  const map = { low: "success", medium: "accent", high: "warning", critical: "danger" };
  return <Badge variant={map[riskScore(score)]} t={t}>{riskLabel(score)}</Badge>;
}

function ThemeSwitcher({ themeId, setThemeId, t }) {
  return (
    <div style={{ display: "flex", gap: "3px", background: t.surfaceAlt, borderRadius: "8px", padding: "3px", border: `1px solid ${t.border}` }}>
      {Object.values(THEMES).map(theme => (
        <button key={theme.id} onClick={() => setThemeId(theme.id)} style={{
          background: themeId === theme.id ? t.surface : "transparent",
          border: themeId === theme.id ? `1px solid ${t.border}` : "1px solid transparent",
          borderRadius: "5px", padding: "4px 10px", cursor: "pointer",
          fontFamily: "'Figtree', sans-serif", fontSize: "12px", fontWeight: themeId === theme.id ? 600 : 400,
          color: themeId === theme.id ? t.text : t.textMuted,
          boxShadow: themeId === theme.id ? t.shadow : "none",
          transition: "all 0.15s ease", display: "flex", alignItems: "center", gap: "5px"
        }}>
          <span style={{ fontSize: "11px" }}>{theme.icon}</span> {theme.label}
        </button>
      ))}
    </div>
  );
}

function LoadingScreen({ t }) {
  const [step, setStep] = useState(0);
  const [dots, setDots] = useState(1);
  const steps = ["Connecting to Groq nodes", "Scanning social mentions", "Aggregating review sentiment", "Running competitive benchmark", "Generating executive brief"];
  useEffect(() => {
    const t1 = setInterval(() => setDots(d => d >= 3 ? 1 : d + 1), 500);
    const t2 = setInterval(() => setStep(s => Math.min(s + 1, steps.length - 1)), 1500);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "420px", gap: "28px" }}>
      <div style={{ position: "relative", width: "52px", height: "52px" }}>
        <svg width="52" height="52" style={{ position: "absolute", animation: "spin 2s linear infinite" }}>
          <circle cx="26" cy="26" r="20" fill="none" stroke={t.border} strokeWidth="3" />
          <circle cx="26" cy="26" r="20" fill="none" stroke={t.accent} strokeWidth="3" strokeDasharray="32 94" strokeLinecap="round" />
        </svg>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: "20px", fontWeight: 400, color: t.text, marginBottom: "8px" }}>
          Processing Data{".".repeat(dots)}
        </div>
        <div style={{ fontFamily: "'Figtree', sans-serif", fontSize: "13px", color: t.textSecondary }}>{steps[step]}</div>
      </div>
    </div>
  );
}

export default function App() {
  const [themeId, setThemeId] = useState("slate");
  const t = THEMES[themeId];
  const [inputBrand, setInputBrand] = useState("Mamaearth");
  const [activeBrand, setActiveBrand] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchData = useCallback(async (brandName) => {
    setLoading(true); setError(null); setData(null);
    
    // Using REACT_APP_ prefix for Vercel/CRA compatibility
    const apiKey = process.env.REACT_APP_GROQ_API_KEY || "";

    const sys = `Analyze the Indian D2C brand: "${brandName}". 
    Return ONLY a valid JSON object. Do not include markdown or backticks.
    
    Required structure:
    {
      "brand": "${brandName}",
      "overallHealthScore": 0-100,
      "crisisPredictionScore": 0-100,
      "crisisSummary": "Executive factual summary sentence",
      "channels": {
        "reddit": {"sentiment": 0-100, "volume": 100, "trend": "UP|DOWN|STABLE", "topIssue": "string"},
        "amazon": {"sentiment": 0-100, "volume": 100, "trend": "UP|DOWN|STABLE", "topIssue": "string"},
        "twitter": {"sentiment": 0-100, "volume": 100, "trend": "UP|DOWN|STABLE", "topIssue": "string"},
        "news": {"sentiment": 0-100, "volume": 100, "trend": "UP|DOWN|STABLE", "topIssue": "string"},
        "google": {"sentiment": 0-100, "volume": 100, "trend": "UP|DOWN|STABLE", "topIssue": "string"},
        "instagram": {"sentiment": 0-100, "volume": 100, "trend": "UP|DOWN|STABLE", "topIssue": "string"}
      },
      "issueTaxonomy": {"productQuality": 20, "delivery": 20, "packaging": 20, "pricing": 20, "customerSupport": 10, "sideEffects": 5, "trust": 5},
      "precursorSignals": [{"signal": "Sample signal text","severity": "LOW|MEDIUM|HIGH","channel": "Reddit","timeDetected": "2h ago","escalationProbability": 30}],
      "emergingRisks": [{"risk": "Example risk name","probability": 40,"window": "24h"}],
      "topMentions": [{"text": "Sample tweet text","sentiment": "POSITIVE|NEGATIVE","channel": "Twitter","impact": "HIGH"}],
      "competitors": [{"name": "Comp Name","healthScore": 75,"trend": "STABLE"}],
      "dailyBrief": {"headline": "Stable Outlook","summary": "Analysis summary here.","topActions": ["Action 1", "Action 2"],"watchList": ["Item 1"],"positiveHighlight": "Highlight here"},
      "identifiers": {"products": ["Product Name"],"locations": ["Region"],"deliveryPartners": ["Partner"]}
    }`;

    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "system", content: sys }],
          response_format: { type: "json_object" }
        })
      });

      if (!res.ok) throw new Error("API Key required. Set REACT_APP_GROQ_API_KEY in Vercel.");
      
      const result = await res.json();
      const content = result.choices[0].message.content;
      setData(JSON.parse(content));
      setActiveBrand(brandName);
      setLastUpdated(new Date());
    } catch (e) { 
      setError(e.message); 
    } finally { 
      setLoading(false); 
    }
  }, []);

  const healthColor = data ? (data.overallHealthScore >= 70 ? t.success : data.overallHealthScore >= 40 ? t.warning : t.danger) : t.accent;
  const crisisCol = data ? (data.crisisPredictionScore >= 70 ? t.danger : data.crisisPredictionScore >= 45 ? t.warning : data.crisisPredictionScore >= 20 ? t.accent : t.success) : t.accent;
  const taxEntries = data?.issueTaxonomy ? Object.entries(data.issueTaxonomy).sort((a, b) => b[1] - a[1]) : [];
  const maxTax = taxEntries[0]?.[1] || 100;
  const taxColor = (v) => (v / maxTax) > 0.6 ? t.danger : (v / maxTax) > 0.35 ? t.warning : t.success;

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 0.25s, color 0.25s" }}>
      <style>{`
        ${FONTS}
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        input, button { font-family: inherit; }
        input:focus { outline: none; }
        button { cursor: pointer; transition: opacity 0.15s; }
        button:disabled { opacity: 0.5; cursor: not-allowed; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.45s ease; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: ${t.borderStrong}; border-radius: 3px; }
      `}</style>

      {/* TOPBAR */}
      <div style={{
        background: t.surface, borderBottom: `1px solid ${t.border}`,
        padding: "0 24px", height: "56px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 50, boxShadow: t.shadow
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div>
            <span style={{ fontFamily: "'Fraunces', serif", fontSize: "17px", fontWeight: 500, color: t.text, letterSpacing: "-0.01em" }}>Brand Reputation</span>
            <span style={{ fontFamily: "'Figtree', sans-serif", fontSize: "13px", color: t.textMuted, marginLeft: "8px" }}>Command Centre</span>
          </div>
          <div style={{ width: "1px", height: "20px", background: t.border }} />
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: "7px", padding: "0 12px", height: "34px" }}>
              <input value={inputBrand} onChange={e => setInputBrand(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !loading && fetchData(inputBrand)}
                placeholder="Enter brand name..." style={{ background: "none", border: "none", fontFamily: "'Figtree', sans-serif", fontSize: "13px", color: t.text, width: "160px" }} />
            </div>
            <button onClick={() => !loading && fetchData(inputBrand)} disabled={loading} style={{ background: t.accent, border: "none", borderRadius: "7px", padding: "0 18px", height: "34px", fontFamily: "'Figtree', sans-serif", fontSize: "13px", fontWeight: 600, color: "#fff" }}>
              {loading ? "Analysing…" : "Scan"}
            </button>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          {lastUpdated && <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: t.textMuted }}>Updated {lastUpdated.toLocaleTimeString()}</span>}
          <ThemeSwitcher themeId={themeId} setThemeId={setThemeId} t={t} />
        </div>
      </div>

      {/* BRAND CHIPS */}
      <div style={{ background: t.surface, borderBottom: `1px solid ${t.border}`, padding: "0 24px", display: "flex", gap: "4px", alignItems: "center", height: "40px", overflowX: "auto" }}>
        <span style={{ fontFamily: "'Figtree', sans-serif", fontSize: "11px", color: t.textMuted, marginRight: "8px", whiteSpace: "nowrap" }}>Presets:</span>
        {PRESET_BRANDS.map(b => (
          <button key={b} onClick={() => fetchData(b)} disabled={loading} style={{
            background: activeBrand === b ? t.accentBg : "transparent",
            border: `1px solid ${activeBrand === b ? t.accent : t.border}`, borderRadius: "5px", padding: "3px 10px",
            fontFamily: "'Figtree', sans-serif", fontSize: "12px", color: activeBrand === b ? t.accent : t.textSecondary, whiteSpace: "nowrap"
          }}>{b}</button>
        ))}
      </div>

      <div style={{ padding: "20px 24px", maxWidth: "1400px", margin: "0 auto" }}>
        {!loading && !data && !error && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: "30px", fontWeight: 300, color: t.textMuted, marginBottom: "12px" }}>Input a brand to monitor</div>
            <p style={{ fontFamily: "'Figtree', sans-serif", fontSize: "14px", color: t.textMuted }}>Live intelligence powered by Groq Llama 3.3</p>
          </div>
        )}

        {loading && <LoadingScreen t={t} />}

        {error && (
          <div style={{ textAlign: "center", color: t.danger, padding: "40px" }}>
            <p>{error}</p>
            <button onClick={() => fetchData(inputBrand)} style={{ marginTop: "10px", color: t.accent, background: "none", border: "none", textDecoration: "underline" }}>Retry</button>
          </div>
        )}

        {data && !loading && (
          <div className="fade-in">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "18px" }}>
              <div>
                <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: "26px", color: t.text }}>{data.brand}</h1>
                <p style={{ fontSize: "13px", color: t.textSecondary }}>{data.crisisSummary}</p>
              </div>
              <RiskBadge score={data.crisisPredictionScore} t={t} />
            </div>

            {/* KPI ROW */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "14px" }}>
              <Card t={t} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <ScoreRing score={data.overallHealthScore} color={healthColor} />
                <div>
                  <SectionLabel t={t}>Health</SectionLabel>
                  <div style={{ fontSize: "24px", fontWeight: 600 }}>{data.overallHealthScore}</div>
                </div>
              </Card>
              <Card t={t} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <ScoreRing score={data.crisisPredictionScore} color={crisisCol} />
                <div>
                  <SectionLabel t={t}>Risk</SectionLabel>
                  <div style={{ fontSize: "24px", fontWeight: 600 }}>{data.crisisPredictionScore}</div>
                </div>
              </Card>
              <Card t={t}>
                <SectionLabel t={t}>Signals</SectionLabel>
                <div style={{ display: "flex", gap: "15px", marginTop: "5px" }}>
                  <div style={{ color: t.danger }}><div style={{ fontSize: "18px", fontWeight: 600 }}>{(data.precursorSignals || []).filter(s => s.severity === "HIGH").length}</div><small>High</small></div>
                  <div style={{ color: t.warning }}><div style={{ fontSize: "18px", fontWeight: 600 }}>{(data.precursorSignals || []).filter(s => s.severity === "MEDIUM").length}</div><small>Med</small></div>
                </div>
              </Card>
              <Card t={t}>
                <SectionLabel t={t}>Emerging Risk</SectionLabel>
                <div style={{ fontSize: "13px" }}>{data.emergingRisks?.[0]?.risk || "None"}</div>
                <Badge variant="warning" t={t} style={{ marginTop: "5px" }}>{data.emergingRisks?.[0]?.window}</Badge>
              </Card>
            </div>

            {/* MAIN GRID */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "14px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <Card t={t} padded={false}>
                  <div style={{ padding: "15px" }}><SectionLabel t={t}>Channel Analytics</SectionLabel></div>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ textAlign: "left", fontSize: "10px", color: t.textMuted, background: t.surfaceAlt }}>
                        <th style={{ padding: "10px 15px" }}>SOURCE</th>
                        <th style={{ padding: "10px 15px" }}>SENTIMENT</th>
                        <th style={{ padding: "10px 15px" }}>TREND</th>
                        <th style={{ padding: "10px 15px" }}>TOP ISSUE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(data.channels).map(([name, ch]) => (
                        <tr key={name} style={{ borderTop: `1px solid ${t.border}` }}>
                          <td style={{ padding: "10px 15px", fontSize: "13px", textTransform: "capitalize" }}>{name}</td>
                          <td style={{ padding: "10px 15px", width: "140px" }}><ProgressBar value={ch.sentiment} color={t.accent} t={t} /></td>
                          <td style={{ padding: "10px 15px", fontSize: "12px" }}>{trendIcon(ch.trend)} {ch.trend}</td>
                          <td style={{ padding: "10px 15px", fontSize: "12px", color: t.textSecondary }}>{ch.topIssue}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Card>

                <Card t={t}>
                  <SectionLabel t={t}>Precursor Signals</SectionLabel>
                  {data.precursorSignals?.map((s, i) => (
                    <div key={i} style={{ borderBottom: `1px solid ${t.border}`, padding: "10px 0" }}>
                      <div style={{ display: "flex", gap: "8px", marginBottom: "4px" }}>
                        <Badge variant={s.severity === "HIGH" ? "danger" : "warning"} t={t}>{s.severity}</Badge>
                        <span style={{ fontSize: "11px", color: t.textMuted }}>{s.channel} · {s.timeDetected}</span>
                      </div>
                      <div style={{ fontSize: "13px" }}>{s.signal}</div>
                    </div>
                  ))}
                </Card>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <Card t={t}>
                  <SectionLabel t={t}>Issue Taxonomy</SectionLabel>
                  {taxEntries.map(([k, v]) => (
                    <div key={k} style={{ marginBottom: "10px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", marginBottom: "3px" }}>
                        <span>{ISSUE_META[k] || k}</span><span>{v}%</span>
                      </div>
                      <ProgressBar value={v} color={taxColor(v)} t={t} />
                    </div>
                  ))}
                </Card>

                <Card t={t}>
                  <SectionLabel t={t}>Benchmark</SectionLabel>
                  {data.competitors?.map((c, i) => (
                    <div key={i} style={{ marginBottom: "12px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                        <span>{c.name}</span><span>{c.healthScore}</span>
                      </div>
                      <ProgressBar value={c.healthScore} color={t.textMuted} t={t} height={3} />
                    </div>
                  ))}
                </Card>
              </div>
            </div>

            {/* BRIEF */}
            <Card t={t} style={{ marginTop: "14px", borderLeft: `4px solid ${t.accent}` }}>
              <SectionLabel t={t}>Executive Brief</SectionLabel>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>{data.dailyBrief?.headline}</h3>
              <p style={{ fontSize: "14px", color: t.textSecondary, lineHeight: 1.5 }}>{data.dailyBrief?.summary}</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "15px" }}>
                <div>
                  <small style={{ fontWeight: 700, color: t.accent }}>Actions</small>
                  <ul style={{ fontSize: "12px", marginTop: "5px" }}>
                    {data.dailyBrief?.topActions?.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                </div>
                <div>
                  <small style={{ fontWeight: 700, color: t.warning }}>Watchlist</small>
                  <ul style={{ fontSize: "12px", marginTop: "5px" }}>
                    {data.dailyBrief?.watchList?.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
