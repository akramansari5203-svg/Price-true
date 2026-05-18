import { useState, useEffect, useRef } from "react";

const BRAND = {
  name: "PriceTrue",
  tagline: "Know Before You Go.",
  mission: "Empowering every shopper with real prices, real trust, real power.",
  sub: "India's first AI-powered price transparency platform for offline markets.",
};

const NAV_LINKS = ["Home", "Explore", "AI Assistant", "For Shops", "About"];

const STATS = [
  { value: "2.4M+", label: "Products Listed" },
  { value: "18K+", label: "Verified Shops" },
  { value: "94%", label: "Overprice Detected" },
  { value: "₹340", label: "Avg. Savings/Visit" },
];

const CATEGORIES = [
  { icon: "👗", label: "Clothing", count: "840K+ items", color: "#FF6B6B" },
  { icon: "👟", label: "Shoes", count: "320K+ items", color: "#4ECDC4" },
  { icon: "💎", label: "Accessories", count: "210K+ items", color: "#FFE66D" },
  { icon: "📱", label: "Electronics", count: "560K+ items", color: "#A8E6CF" },
  { icon: "🧴", label: "Daily Use", count: "1.2M+ items", color: "#DDA0DD" },
  { icon: "🎒", label: "Bags", count: "180K+ items", color: "#F7DC6F" },
];

const FEATURES_CUSTOMER = [
  { icon: "🔍", title: "Smart Price Search", desc: "Search any product and instantly see fair market prices from hundreds of local shops near you." },
  { icon: "⚖️", title: "Price Comparison", desc: "Side-by-side comparison of prices, quality ratings, and shop trust scores." },
  { icon: "🤖", title: "AI Price Guard", desc: "Our AI engine flags overpriced items in real-time, so you never get cheated." },
  { icon: "✅", title: "Fair Price Badge", desc: "Shops and products with verified fair pricing earn our trusted green badge." },
  { icon: "📍", title: "Nearby Shop Map", desc: "Discover verified shops within walking distance, complete with price previews." },
  { icon: "🎙️", title: "Voice Search", desc: "Just speak the product name in your language. We support 12 regional languages." },
  { icon: "📲", title: "QR Verification", desc: "Scan any shop's QR code to instantly verify their certification and price history." },
  { icon: "🏷️", title: "Product Reservation", desc: "Reserve items at the listed price before visiting the shop. No surprises." },
];

const FEATURES_SHOP = [
  { icon: "🏪", title: "Shop Dashboard", desc: "Manage your entire inventory, pricing, and customer analytics from one clean interface." },
  { icon: "📊", title: "Analytics Suite", desc: "Track footfall, conversion, trending products, and customer satisfaction scores." },
  { icon: "🏅", title: "Verified Status", desc: "Get the PriceTrue Verified badge — the new trust mark customers look for." },
  { icon: "📣", title: "Promotional Ads", desc: "Run targeted promotions to nearby customers browsing in your category." },
];

const AI_FEATURES = [
  { title: "Overpricing Detection", desc: "Trained on millions of real transactions, our AI spots inflated prices with 97% accuracy.", badge: "CORE AI" },
  { title: "Smart Alternatives", desc: "When something's overpriced, we instantly suggest better-value options nearby.", badge: "RECOMMENDER" },
  { title: "Trend Analysis", desc: "Know when prices will drop. AI tracks seasonal and market trends for you.", badge: "PREDICTOR" },
  { title: "Fraud Shield", desc: "Fake discount alerts. Shops claiming \"80% off\" from inflated MRPs get flagged.", badge: "FRAUD DETECT" },
  { title: "Shopping Chatbot", desc: "Ask anything — \"What's a fair price for Nike Air Force 1 in Lajpat Nagar?\" — and get instant answers.", badge: "ASSISTANT" },
];

const PLANS = [
  { name: "Shopper", price: "Free", color: "#4ECDC4", features: ["Product search & comparison", "Nearby shop map", "5 reservations/month", "Basic AI suggestions", "Community reviews"] },
  { name: "Smart", price: "₹99/mo", color: "#FF6B6B", popular: true, features: ["Everything in Free", "Unlimited reservations", "Full AI Price Guard", "Fraud alerts", "Price drop notifications", "Priority support"] },
  { name: "Elite", price: "₹249/mo", color: "#FFE66D", features: ["Everything in Smart", "Personal AI shopping assistant", "Exclusive deals access", "Early access to new features", "Concierge support"] },
];

const SHOP_PLANS = [
  { name: "Starter", price: "₹499/mo", features: ["List up to 100 products", "Basic analytics", "Verified badge eligibility", "Customer reviews"] },
  { name: "Growth", price: "₹1,499/mo", popular: true, features: ["Unlimited product listings", "Full analytics dashboard", "Priority search placement", "Promotional ads (2/mo)", "Customer traffic insights"] },
  { name: "Enterprise", price: "Custom", features: ["Multi-branch management", "API integration", "Dedicated account manager", "Custom analytics", "Unlimited ads"] },
];

const TESTIMONIALS = [
  { name: "Priya Mehta", role: "Fashion Shopper, Delhi", text: "I saved ₹800 on a kurti in Sarojini Nagar just because PriceTrue showed me the fair market rate. I walked in confident and got the right price!", avatar: "PM", color: "#FF6B6B" },
  { name: "Rahul Sharma", role: "Shop Owner, Mumbai", text: "Since getting PriceTrue Verified, my shop gets 40% more footfall. Customers trust us more because they can see our pricing is fair.", avatar: "RS", color: "#4ECDC4" },
  { name: "Anita Krishnan", role: "Electronics Buyer, Bangalore", text: "The AI flagged a phone that was ₹3,000 overpriced at a local shop. Found a better deal 200 meters away. Incredible!", avatar: "AK", color: "#FFE66D" },
];

const PITCH_POINTS = [
  { icon: "🇮🇳", title: "₹140B+ Market", desc: "India's offline retail market is massive, deeply fragmented, and ripe for disruption." },
  { icon: "🚀", title: "Network Effects", desc: "More shops → better prices → more users → more shops. Classic marketplace flywheel." },
  { icon: "💰", title: "Multiple Revenue Streams", desc: "Subscriptions + commissions + ads + verification fees + B2B data licensing." },
  { icon: "🤝", title: "Trust Economy", desc: "We're not just an app. We're building the trust infrastructure for offline commerce." },
];

// ---- COMPONENT ----

export default function PriceTrue() {
  const [activeTab, setActiveTab] = useState("customer");
  const [activePage, setActivePage] = useState("home");
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [aiQuery, setAiQuery] = useState("");
  const [aiMessages, setAiMessages] = useState([
    { role: "assistant", text: "Hi! I'm PriceAI 🤖 Ask me anything about fair prices, product comparisons, or nearby shops. Try: \"What's a fair price for a silk saree in Chandni Chowk?\"" }
  ]);
  const [aiLoading, setAiLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [animatedStats, setAnimatedStats] = useState(false);
  const statsRef = useRef(null);
  const chatEndRef = useRef(null);

  const bg = darkMode ? "#0A0A0F" : "#FAFAFA";
  const surface = darkMode ? "#12121A" : "#FFFFFF";
  const surfaceAlt = darkMode ? "#1A1A28" : "#F3F4F6";
  const text = darkMode ? "#F0F0FF" : "#0A0A1A";
  const textMuted = darkMode ? "#8888AA" : "#6B7280";
  const border = darkMode ? "#2A2A3A" : "#E5E7EB";
  const accent = "#FF6B35";
  const accentGreen = "#00C896";
  const accentBlue = "#4B8BFF";

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimatedStats(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [aiMessages]);

  const sendAiMessage = async () => {
    if (!aiQuery.trim() || aiLoading) return;
    const userMsg = aiQuery.trim();
    setAiMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setAiQuery("");
    setAiLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are PriceAI, the intelligent shopping assistant for PriceTrue — India's #1 price transparency platform for offline markets. You help customers understand fair market prices, detect overpricing, find better alternatives, and shop confidently at local shops. Be concise, friendly, and use emojis naturally. Always give specific, practical price guidance in Indian Rupees (₹). Mention nearby market areas in India when relevant. Never say you're Claude or an AI model — you are PriceAI by PriceTrue.`,
          messages: [{ role: "user", content: userMsg }]
        })
      });
      const data = await res.json();
      const reply = data.content?.map(b => b.text).join("") || "I'm having trouble right now. Please try again!";
      setAiMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setAiMessages(prev => [...prev, { role: "assistant", text: "Connection issue. Please try again in a moment!" }]);
    }
    setAiLoading(false);
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', sans-serif; }
    .display-font { font-family: 'Syne', sans-serif; }
    .hero-font { font-family: 'Clash Display', sans-serif; }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
    @keyframes pulse-ring { 0%{transform:scale(1);opacity:1} 100%{transform:scale(1.6);opacity:0} }
    @keyframes slide-up { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }
    @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
    @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes gradient-flow { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
    .float { animation: float 4s ease-in-out infinite; }
    .slide-up { animation: slide-up 0.6s ease-out both; }
    .gradient-text { background: linear-gradient(135deg, #FF6B35 0%, #FF3CAC 50%, #4B8BFF 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
    .gradient-text-green { background: linear-gradient(135deg, #00C896, #4B8BFF); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
    .gradient-bg { background: linear-gradient(135deg, #FF6B35, #FF3CAC, #4B8BFF); background-size:300% 300%; animation: gradient-flow 6s ease infinite; }
    .shimmer { background: linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.08) 50%, transparent 75%); background-size:200% 100%; animation: shimmer 2s infinite; }
    .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; cursor:pointer; }
    .card-hover:hover { transform: translateY(-6px); }
    .btn-primary { background: linear-gradient(135deg, #FF6B35, #FF3CAC); color: white; border: none; border-radius: 50px; padding: 14px 32px; font-weight: 600; font-size: 15px; cursor: pointer; transition: all 0.3s; letter-spacing:0.3px; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(255,107,53,0.4); }
    .btn-ghost { background: transparent; border: 1.5px solid; border-radius: 50px; padding: 13px 30px; font-weight: 600; font-size: 15px; cursor: pointer; transition: all 0.3s; }
    .badge { display:inline-flex; align-items:center; gap:4px; padding:4px 10px; border-radius:20px; font-size:11px; font-weight:700; letter-spacing:0.8px; }
    .verified-badge { background: rgba(0,200,150,0.15); color: #00C896; border: 1px solid rgba(0,200,150,0.3); }
    .ai-badge { background: rgba(75,139,255,0.15); color: #4B8BFF; border: 1px solid rgba(75,139,255,0.3); }
    .hot-badge { background: rgba(255,107,53,0.15); color: #FF6B35; border: 1px solid rgba(255,107,53,0.3); }
    ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: #3A3A5A; border-radius: 3px; }
    .nav-link { position:relative; cursor:pointer; transition:color 0.2s; }
    .nav-link::after { content:''; position:absolute; bottom:-4px; left:0; width:0; height:2px; background:linear-gradient(90deg,#FF6B35,#FF3CAC); transition:width 0.3s; border-radius:2px; }
    .nav-link:hover::after { width:100%; }
    .glow { box-shadow: 0 0 40px rgba(255,107,53,0.2); }
    .grid-lines { background-image: linear-gradient(rgba(255,107,53,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,53,0.05) 1px, transparent 1px); background-size: 60px 60px; }
    .noise { position:relative; } .noise::before { content:''; position:absolute; inset:0; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E"); pointer-events:none; z-index:0; }
  `;

  // ====== PAGES ======

  const renderHome = () => (
    <div>
      {/* HERO */}
      <section style={{ minHeight:"100vh", display:"flex", alignItems:"center", position:"relative", overflow:"hidden", background: darkMode ? "radial-gradient(ellipse at 20% 50%, #1A0A2E 0%, #0A0A0F 60%)" : "radial-gradient(ellipse at 20% 50%, #FFF5F0 0%, #FAFAFA 60%)" }} className="grid-lines">
        {/* Decorative blobs */}
        <div style={{ position:"absolute", top:"10%", right:"5%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(255,107,53,0.15) 0%, transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:"5%", left:"10%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(75,139,255,0.1) 0%, transparent 70%)", pointerEvents:"none" }} />

        <div style={{ maxWidth:1200, margin:"0 auto", padding:"120px 24px 80px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
          <div className="slide-up">
            <div className="badge ai-badge" style={{ marginBottom:24 }}>
              <span>✨</span> AI-Powered Price Intelligence
            </div>
            <h1 className="hero-font" style={{ fontSize:"clamp(44px,5.5vw,76px)", lineHeight:1.05, color:text, marginBottom:24, fontWeight:700 }}>
              Shop Offline.<br />
              <span className="gradient-text">Pay Fairly.</span><br />
              Every Time.
            </h1>
            <p style={{ fontSize:18, color:textMuted, lineHeight:1.8, marginBottom:40, maxWidth:480 }}>
              PriceTrue is India's first AI-powered price transparency platform. Know real market prices before you walk into any shop — never get overcharged again.
            </p>
            <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
              <button className="btn-primary" style={{ fontSize:16, padding:"16px 36px" }} onClick={() => setActivePage("explore")}>
                🔍 Search Products
              </button>
              <button className="btn-ghost" style={{ color:text, borderColor:border, fontSize:16 }} onClick={() => setActivePage("shops")}>
                🏪 For Shopkeepers
              </button>
            </div>
            <div style={{ marginTop:40, display:"flex", gap:32 }}>
              {["₹340 avg. savings", "94% accuracy", "18K+ shops"].map(s => (
                <div key={s}>
                  <div style={{ fontSize:13, color:textMuted }}>{s.split(" ").slice(1).join(" ")}</div>
                  <div style={{ fontSize:18, fontWeight:700, color:text }}>{s.split(" ")[0]}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero mockup */}
          <div style={{ position:"relative", display:"flex", justifyContent:"center" }} className="float">
            <div style={{ width:320, background:surface, borderRadius:32, padding:24, boxShadow:`0 40px 120px ${darkMode?"rgba(0,0,0,0.8)":"rgba(0,0,0,0.15)"}`, border:`1px solid ${border}`, position:"relative", zIndex:2 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:12, color:textMuted }}>You searched</div>
                  <div style={{ fontSize:16, fontWeight:700, color:text }}>Nike Air Force 1</div>
                </div>
                <div className="badge verified-badge">✓ Verified</div>
              </div>
              {[
                { shop:"StarKicks Lajpat Nagar", price:"₹6,200", fair:true, dist:"0.3 km" },
                { shop:"Urban Steps Sarojini", price:"₹8,500", fair:false, dist:"0.7 km" },
                { shop:"SneakerHub Karol Bagh", price:"₹6,400", fair:true, dist:"1.2 km" },
              ].map((item, i) => (
                <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0", borderTop:`1px solid ${border}` }}>
                  <div>
                    <div style={{ fontSize:13, fontWeight:600, color:text }}>{item.shop}</div>
                    <div style={{ fontSize:11, color:textMuted }}>{item.dist} away</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:15, fontWeight:700, color: item.fair ? accentGreen : "#FF4444" }}>{item.price}</div>
                    <div style={{ fontSize:10, color: item.fair ? accentGreen : "#FF4444" }}>{item.fair ? "✓ Fair Price" : "⚠ Overpriced"}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop:16, padding:12, borderRadius:16, background: darkMode?"rgba(0,200,150,0.1)":"rgba(0,200,150,0.08)", border:`1px solid rgba(0,200,150,0.2)` }}>
                <div style={{ fontSize:12, color:accentGreen, fontWeight:600 }}>🤖 AI Recommendation</div>
                <div style={{ fontSize:13, color:text, marginTop:4 }}>Best deal: StarKicks — saves you ₹2,300 vs market high</div>
              </div>
            </div>
            {/* Floating chips */}
            <div style={{ position:"absolute", top:-20, right:-20, background:"linear-gradient(135deg,#FF6B35,#FF3CAC)", borderRadius:20, padding:"8px 16px", color:"white", fontSize:13, fontWeight:700, boxShadow:"0 8px 24px rgba(255,107,53,0.5)" }}>🔥 ₹2,300 Saved!</div>
            <div style={{ position:"absolute", bottom:30, left:-40, background:surface, borderRadius:20, padding:"10px 16px", border:`1px solid ${border}`, boxShadow:`0 8px 24px ${darkMode?"rgba(0,0,0,0.5)":"rgba(0,0,0,0.1)"}`, fontSize:13, color:text, fontWeight:600 }}>📍 3 shops nearby</div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} style={{ padding:"80px 24px", background: darkMode ? "#0E0E18" : "#F9F9FF" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:32 }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ textAlign:"center" }}>
              <div className="hero-font gradient-text" style={{ fontSize:52, fontWeight:700 }}>{s.value}</div>
              <div style={{ color:textMuted, fontSize:15, marginTop:4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ padding:"100px 24px", background:bg }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div className="badge hot-badge" style={{ marginBottom:16 }}>📦 Browse by Category</div>
            <h2 className="display-font" style={{ fontSize:"clamp(32px,4vw,52px)", color:text, fontWeight:800 }}>Everything You Shop,<br /><span className="gradient-text">Price-Verified.</span></h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {CATEGORIES.map((cat, i) => (
              <div key={i} className="card-hover" onClick={() => setActivePage("explore")} style={{ background:surface, borderRadius:24, padding:28, border:`1px solid ${border}`, display:"flex", alignItems:"center", gap:20, boxShadow: darkMode?"0 4px 20px rgba(0,0,0,0.3)":"0 4px 20px rgba(0,0,0,0.05)" }}>
                <div style={{ width:56, height:56, borderRadius:16, background:`${cat.color}22`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, flexShrink:0 }}>{cat.icon}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:18, color:text }}>{cat.label}</div>
                  <div style={{ fontSize:13, color:textMuted, marginTop:2 }}>{cat.count}</div>
                </div>
                <div style={{ marginLeft:"auto", color:textMuted, fontSize:20 }}>→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding:"100px 24px", background: darkMode ? "#0E0E18" : "#F0F4FF" }}>
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:72 }}>
            <h2 className="display-font" style={{ fontSize:"clamp(32px,4vw,52px)", color:text, fontWeight:800 }}>How <span className="gradient-text">PriceTrue</span> Works</h2>
            <p style={{ color:textMuted, marginTop:16, fontSize:17 }}>Three steps to shopping confidence</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:40, position:"relative" }}>
            <div style={{ position:"absolute", top:48, left:"16%", right:"16%", height:2, background:`linear-gradient(90deg, ${accent}, #FF3CAC, ${accentBlue})`, opacity:0.4, zIndex:0 }} />
            {[
              { step:"01", icon:"🔍", title:"Search the Product", desc:"Type or say any product name. PriceTrue searches 18,000+ verified local shops in real-time." },
              { step:"02", icon:"⚖️", title:"Compare & Verify", desc:"See prices from multiple shops, AI-computed fair price, quality ratings, and distance — all at once." },
              { step:"03", icon:"🛍️", title:"Shop with Confidence", desc:"Visit the shop knowing the fair price. Or reserve it online. The power is now in your hands." },
            ].map((step, i) => (
              <div key={i} style={{ textAlign:"center", position:"relative", zIndex:1 }}>
                <div style={{ width:80, height:80, borderRadius:"50%", background:"linear-gradient(135deg,#FF6B35,#FF3CAC)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", fontSize:32, boxShadow:"0 12px 40px rgba(255,107,53,0.35)" }}>{step.icon}</div>
                <div style={{ fontSize:11, fontWeight:800, letterSpacing:2, color:accent, marginBottom:8 }}>STEP {step.step}</div>
                <h3 style={{ fontSize:20, fontWeight:700, color:text, marginBottom:12 }}>{step.title}</h3>
                <p style={{ color:textMuted, lineHeight:1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES CUSTOMER/SHOP TABS */}
      <section style={{ padding:"100px 24px", background:bg }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <h2 className="display-font" style={{ fontSize:"clamp(32px,4vw,52px)", color:text, fontWeight:800 }}>Built for <span className="gradient-text">Everyone</span></h2>
            <div style={{ display:"flex", justifyContent:"center", gap:0, marginTop:32, background:surfaceAlt, borderRadius:50, padding:4, width:"fit-content", margin:"32px auto 0" }}>
              {["customer","shop"].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding:"10px 28px", borderRadius:50, border:"none", cursor:"pointer", fontWeight:600, fontSize:14, transition:"all 0.3s", background: activeTab===tab ? "linear-gradient(135deg,#FF6B35,#FF3CAC)" : "transparent", color: activeTab===tab ? "white" : textMuted }}>
                  {tab === "customer" ? "👤 Customers" : "🏪 Shopkeepers"}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
            {(activeTab === "customer" ? FEATURES_CUSTOMER : FEATURES_SHOP).map((f, i) => (
              <div key={i} className="card-hover" style={{ background:surface, borderRadius:20, padding:24, border:`1px solid ${border}`, boxShadow: darkMode?"0 4px 20px rgba(0,0,0,0.3)":"0 4px 20px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize:32, marginBottom:16 }}>{f.icon}</div>
                <h3 style={{ fontSize:16, fontWeight:700, color:text, marginBottom:8 }}>{f.title}</h3>
                <p style={{ fontSize:13, color:textMuted, lineHeight:1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI SECTION */}
      <section style={{ padding:"100px 24px", background: darkMode ? "radial-gradient(ellipse at center, #0D0D2B 0%, #0A0A0F 100%)" : "radial-gradient(ellipse at center, #EEF2FF 0%, #F5F5FF 100%)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
          <div>
            <div className="badge ai-badge" style={{ marginBottom:20 }}>🤖 Powered by AI</div>
            <h2 className="display-font" style={{ fontSize:"clamp(32px,4vw,52px)", color:text, fontWeight:800, marginBottom:24 }}>Your Personal<br /><span className="gradient-text-green">Price Intelligence</span><br />Engine</h2>
            <p style={{ color:textMuted, fontSize:17, lineHeight:1.8, marginBottom:40 }}>
              PriceAI is trained on millions of real market transactions across India. It doesn't just show prices — it understands them, predicts them, and protects you from manipulation.
            </p>
            <button className="btn-primary" onClick={() => setActivePage("ai")}>Try PriceAI Free →</button>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {AI_FEATURES.map((f, i) => (
              <div key={i} style={{ background:surface, borderRadius:16, padding:"18px 20px", border:`1px solid ${border}`, display:"flex", gap:16, alignItems:"flex-start" }}>
                <div style={{ flexShrink:0, padding:"4px 10px", borderRadius:8, background:"rgba(75,139,255,0.1)", fontSize:10, fontWeight:800, color:accentBlue, letterSpacing:1, whiteSpace:"nowrap" }}>{f.badge}</div>
                <div>
                  <div style={{ fontWeight:700, color:text, fontSize:14 }}>{f.title}</div>
                  <div style={{ color:textMuted, fontSize:13, marginTop:4, lineHeight:1.6 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding:"100px 24px", background:bg }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <h2 className="display-font" style={{ fontSize:"clamp(32px,4vw,52px)", color:text, fontWeight:800 }}>Real People, <span className="gradient-text">Real Savings</span></h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card-hover" style={{ background:surface, borderRadius:24, padding:32, border:`1px solid ${border}` }}>
                <div style={{ fontSize:32, marginBottom:16, color:"#FFD700" }}>★★★★★</div>
                <p style={{ color:text, fontSize:15, lineHeight:1.8, fontStyle:"italic", marginBottom:24 }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:44, height:44, borderRadius:"50%", background:`${t.color}33`, border:`2px solid ${t.color}`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, color:t.color, fontSize:14 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight:700, color:text, fontSize:14 }}>{t.name}</div>
                    <div style={{ fontSize:12, color:textMuted }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={{ padding:"100px 24px", background: darkMode ? "#0E0E18" : "#F9FAFB" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <h2 className="display-font" style={{ fontSize:"clamp(32px,4vw,52px)", color:text, fontWeight:800 }}>Simple, <span className="gradient-text">Transparent</span> Pricing</h2>
            <p style={{ color:textMuted, marginTop:12, fontSize:17 }}>Yes, we practice what we preach.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
            {PLANS.map((plan, i) => (
              <div key={i} className="card-hover" onClick={() => setSelectedPlan(plan.name)} style={{ background: plan.popular ? "linear-gradient(135deg,#FF6B35,#FF3CAC)" : surface, borderRadius:24, padding:32, border: selectedPlan===plan.name ? `2px solid ${accent}` : `1px solid ${border}`, position:"relative", overflow:"hidden" }}>
                {plan.popular && <div style={{ position:"absolute", top:16, right:16, background:"rgba(255,255,255,0.25)", borderRadius:20, padding:"4px 12px", fontSize:11, fontWeight:700, color:"white" }}>POPULAR</div>}
                <div style={{ fontSize:20, fontWeight:800, color: plan.popular?"white":text, marginBottom:8 }}>{plan.name}</div>
                <div style={{ fontSize:40, fontWeight:800, color: plan.popular?"white":text, marginBottom:24 }}>{plan.price}</div>
                {plan.features.map((f, j) => (
                  <div key={j} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:12 }}>
                    <span style={{ color: plan.popular?"rgba(255,255,255,0.8)":accentGreen, flexShrink:0 }}>✓</span>
                    <span style={{ color: plan.popular?"rgba(255,255,255,0.9)":textMuted, fontSize:14 }}>{f}</span>
                  </div>
                ))}
                <button className="btn-primary" style={{ width:"100%", marginTop:24, background: plan.popular?"rgba(255,255,255,0.2)":"linear-gradient(135deg,#FF6B35,#FF3CAC)", border: plan.popular?"2px solid rgba(255,255,255,0.4)":"none", backdropFilter: plan.popular?"blur(10px)":"none" }}>
                  Get Started →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTOR PITCH */}
      <section style={{ padding:"100px 24px", background:bg }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div className="badge" style={{ background:"rgba(255,215,0,0.15)", color:"#B8860B", border:"1px solid rgba(255,215,0,0.3)", marginBottom:20 }}>📈 Investor Perspective</div>
            <h2 className="display-font" style={{ fontSize:"clamp(32px,4vw,52px)", color:text, fontWeight:800 }}>Why <span className="gradient-text">PriceTrue</span> Wins</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:24 }}>
            {PITCH_POINTS.map((p, i) => (
              <div key={i} className="card-hover" style={{ background:surface, borderRadius:20, padding:32, border:`1px solid ${border}`, display:"flex", gap:20 }}>
                <div style={{ fontSize:40, flexShrink:0 }}>{p.icon}</div>
                <div>
                  <h3 style={{ fontSize:20, fontWeight:700, color:text, marginBottom:8 }}>{p.title}</h3>
                  <p style={{ color:textMuted, lineHeight:1.7 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:60, background:"linear-gradient(135deg,#FF6B35,#FF3CAC,#4B8BFF)", backgroundSize:"300%", borderRadius:32, padding:60, textAlign:"center" }} className="gradient-bg">
            <h2 className="display-font" style={{ fontSize:"clamp(28px,4vw,48px)", color:"white", fontWeight:800, marginBottom:16 }}>Join the Price Transparency Revolution</h2>
            <p style={{ color:"rgba(255,255,255,0.85)", fontSize:17, marginBottom:40, maxWidth:560, margin:"0 auto 40px" }}>
              Be part of India's first AI-powered market intelligence platform. Early access, founding member pricing, and co-shaping the product.
            </p>
            <div style={{ display:"flex", gap:16, justifyContent:"center" }}>
              <button className="btn-primary" style={{ background:"rgba(255,255,255,0.2)", border:"2px solid rgba(255,255,255,0.5)", backdropFilter:"blur(10px)", fontSize:16 }}>🚀 Join Waitlist</button>
              <button className="btn-primary" style={{ background:"white", color:"#FF6B35", fontSize:16 }}>📊 Investor Deck</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const renderExplore = () => (
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"120px 24px 80px" }}>
      <div style={{ marginBottom:40 }}>
        <h1 className="display-font" style={{ fontSize:42, fontWeight:800, color:text, marginBottom:8 }}>Explore Products</h1>
        <p style={{ color:textMuted }}>Search any product. Know the fair price. Shop confidently.</p>
      </div>
      {/* Search bar */}
      <div style={{ position:"relative", marginBottom:40 }}>
        <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search: 'Levi's 501 jeans', 'Nike Air Max', 'iPhone 15'..." style={{ width:"100%", padding:"20px 60px 20px 24px", borderRadius:50, border:`2px solid ${border}`, background:surface, color:text, fontSize:17, outline:"none", fontFamily:"DM Sans, sans-serif" }} />
        <button className="btn-primary" style={{ position:"absolute", right:6, top:"50%", transform:"translateY(-50%)", padding:"12px 24px" }}>Search</button>
      </div>
      {/* Filters row */}
      <div style={{ display:"flex", gap:12, marginBottom:40, flexWrap:"wrap" }}>
        {["All","Clothing","Shoes","Electronics","Accessories","Daily Use"].map(f => (
          <button key={f} style={{ padding:"8px 20px", borderRadius:50, border:`1.5px solid ${border}`, background:f==="All"?"linear-gradient(135deg,#FF6B35,#FF3CAC)":"transparent", color:f==="All"?"white":text, cursor:"pointer", fontWeight:600, fontSize:13, transition:"all 0.2s" }}>{f}</button>
        ))}
        <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
          <button style={{ padding:"8px 16px", borderRadius:50, border:`1.5px solid ${border}`, background:"transparent", color:text, cursor:"pointer", fontSize:13 }}>⚖️ Compare</button>
          <button style={{ padding:"8px 16px", borderRadius:50, border:`1.5px solid ${border}`, background:"transparent", color:text, cursor:"pointer", fontSize:13 }}>📍 Near Me</button>
        </div>
      </div>
      {/* Product grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
        {[
          { name:"Levi's 501 Original", cat:"Jeans", fair:"₹2,899", market:"₹4,500", shops:12, rating:4.6, verified:true, img:"👖" },
          { name:"Nike Air Force 1 Low", cat:"Shoes", fair:"₹6,200", market:"₹8,500", shops:8, rating:4.8, verified:true, img:"👟" },
          { name:"OnePlus Nord CE 4", cat:"Electronics", fair:"₹24,999", market:"₹28,000", shops:5, rating:4.4, verified:true, img:"📱" },
          { name:"Floral Silk Saree", cat:"Clothing", fair:"₹3,200", market:"₹5,000", shops:20, rating:4.3, verified:false, img:"👗" },
          { name:"Ray-Ban Aviator", cat:"Accessories", fair:"₹5,800", market:"₹7,200", shops:6, rating:4.7, verified:true, img:"🕶️" },
          { name:"Fastrack Analog Watch", cat:"Accessories", fair:"₹1,999", market:"₹2,800", shops:14, rating:4.2, verified:true, img:"⌚" },
          { name:"Bata School Shoes", cat:"Shoes", fair:"₹999", market:"₹1,500", shops:9, rating:4.0, verified:true, img:"👞" },
          { name:"Cotton Kurta Set", cat:"Clothing", fair:"₹850", market:"₹1,400", shops:25, rating:4.5, verified:true, img:"👘" },
        ].map((p, i) => (
          <div key={i} className="card-hover" style={{ background:surface, borderRadius:20, overflow:"hidden", border:`1px solid ${border}` }}>
            <div style={{ height:140, background: darkMode?"#1A1A2E":"#F3F4F6", display:"flex", alignItems:"center", justifyContent:"center", fontSize:60, position:"relative" }}>
              {p.img}
              {p.verified && <div className="badge verified-badge" style={{ position:"absolute", top:10, right:10, fontSize:10 }}>✓ Fair</div>}
            </div>
            <div style={{ padding:16 }}>
              <div style={{ fontSize:10, color:textMuted, fontWeight:600, letterSpacing:1, marginBottom:4 }}>{p.cat.toUpperCase()}</div>
              <div style={{ fontWeight:700, color:text, fontSize:14, marginBottom:8 }}>{p.name}</div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                <div>
                  <div style={{ fontSize:18, fontWeight:800, color:accentGreen }}>{p.fair}</div>
                  <div style={{ fontSize:11, color:textMuted, textDecoration:"line-through" }}>{p.market}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:13, fontWeight:600, color:"#FFD700" }}>★ {p.rating}</div>
                  <div style={{ fontSize:11, color:textMuted }}>{p.shops} shops</div>
                </div>
              </div>
              <button className="btn-primary" style={{ width:"100%", padding:"10px 0", fontSize:13 }}>Compare Prices →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAI = () => (
    <div style={{ maxWidth:900, margin:"0 auto", padding:"120px 24px 80px" }}>
      <div style={{ textAlign:"center", marginBottom:48 }}>
        <div className="badge ai-badge" style={{ marginBottom:16, fontSize:13, padding:"6px 16px" }}>🤖 AI-Powered</div>
        <h1 className="display-font" style={{ fontSize:"clamp(36px,5vw,64px)", fontWeight:800, color:text }}>Meet <span className="gradient-text-green">PriceAI</span></h1>
        <p style={{ color:textMuted, fontSize:17, marginTop:16 }}>Your personal market intelligence assistant. Ask anything about prices, shops, or deals.</p>
      </div>
      <div style={{ background:surface, borderRadius:32, border:`1px solid ${border}`, overflow:"hidden", boxShadow: darkMode?"0 20px 60px rgba(0,0,0,0.5)":"0 20px 60px rgba(0,0,0,0.08)" }}>
        {/* Chat header */}
        <div style={{ padding:"20px 28px", borderBottom:`1px solid ${border}`, display:"flex", alignItems:"center", gap:16, background: darkMode?"rgba(75,139,255,0.05)":"rgba(75,139,255,0.03)" }}>
          <div style={{ width:44, height:44, borderRadius:"50%", background:"linear-gradient(135deg,#4B8BFF,#00C896)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>🤖</div>
          <div>
            <div style={{ fontWeight:700, color:text }}>PriceAI</div>
            <div style={{ fontSize:12, color:accentGreen }}>● Online — Knows prices in 500+ markets</div>
          </div>
        </div>
        {/* Messages */}
        <div style={{ height:420, overflowY:"auto", padding:"24px 28px", display:"flex", flexDirection:"column", gap:16 }}>
          {aiMessages.map((msg, i) => (
            <div key={i} style={{ display:"flex", justifyContent: msg.role==="user"?"flex-end":"flex-start" }}>
              <div style={{ maxWidth:"75%", padding:"14px 18px", borderRadius: msg.role==="user"?"20px 20px 4px 20px":"20px 20px 20px 4px", background: msg.role==="user"?"linear-gradient(135deg,#FF6B35,#FF3CAC)":"transparent", border: msg.role==="assistant"?`1.5px solid ${border}`:"none", color: msg.role==="user"?"white":text, fontSize:14, lineHeight:1.7, whiteSpace:"pre-wrap" }}>
                {msg.text}
              </div>
            </div>
          ))}
          {aiLoading && (
            <div style={{ display:"flex", gap:6, padding:"14px 18px" }}>
              {[0,1,2].map(d => <div key={d} style={{ width:8, height:8, borderRadius:"50%", background:accentBlue, animation:`float ${0.8+d*0.2}s ease-in-out infinite`, animationDelay:`${d*0.15}s` }} />)}
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
        {/* Quick prompts */}
        <div style={{ padding:"0 28px 16px", display:"flex", gap:10, flexWrap:"wrap" }}>
          {["Fair price for Nike Air Max?","Best kurta shops near CP?","Is ₹4,500 fair for Ray-Ban?","Trending sneakers under ₹5K"].map(q => (
            <button key={q} onClick={() => { setAiQuery(q); }} style={{ padding:"6px 14px", borderRadius:50, border:`1.5px solid ${border}`, background:"transparent", color:textMuted, cursor:"pointer", fontSize:12, transition:"all 0.2s", fontFamily:"DM Sans, sans-serif" }}>{q}</button>
          ))}
        </div>
        {/* Input */}
        <div style={{ padding:"16px 20px", borderTop:`1px solid ${border}`, display:"flex", gap:12 }}>
          <input value={aiQuery} onChange={e => setAiQuery(e.target.value)} onKeyDown={e => e.key==="Enter" && sendAiMessage()} placeholder="Ask about any product price, market, or deal..." style={{ flex:1, padding:"14px 20px", borderRadius:50, border:`1.5px solid ${border}`, background:surfaceAlt, color:text, fontSize:14, outline:"none", fontFamily:"DM Sans, sans-serif" }} />
          <button onClick={sendAiMessage} disabled={aiLoading} className="btn-primary" style={{ padding:"14px 24px", opacity:aiLoading?0.6:1 }}>Send →</button>
        </div>
      </div>
      {/* Capability cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginTop:40 }}>
        {AI_FEATURES.slice(0,3).map((f, i) => (
          <div key={i} style={{ background:surface, borderRadius:20, padding:20, border:`1px solid ${border}`, textAlign:"center" }}>
            <div style={{ fontSize:11, fontWeight:800, color:accentBlue, letterSpacing:1, marginBottom:8 }}>{f.badge}</div>
            <div style={{ fontWeight:700, color:text, marginBottom:6 }}>{f.title}</div>
            <div style={{ fontSize:12, color:textMuted, lineHeight:1.6 }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderShops = () => (
    <div>
      {/* Hero */}
      <section style={{ padding:"140px 24px 100px", background: darkMode?"radial-gradient(ellipse at 30% 50%, #0A1628 0%, #0A0A0F 70%)":"radial-gradient(ellipse at 30% 50%, #EEF7FF 0%, #FAFAFA 70%)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
          <div>
            <div className="badge verified-badge" style={{ marginBottom:20 }}>🏪 For Shop Owners</div>
            <h1 className="display-font" style={{ fontSize:"clamp(36px,4.5vw,60px)", fontWeight:800, color:text, marginBottom:24 }}>Turn Trust Into <span className="gradient-text">Revenue</span></h1>
            <p style={{ color:textMuted, fontSize:17, lineHeight:1.8, marginBottom:40 }}>Join 18,000+ shops that have increased footfall by up to 40% by getting PriceTrue Verified. Customers trust verified shops. Trusted shops grow faster.</p>
            <button className="btn-primary" style={{ fontSize:16, padding:"16px 36px" }}>Register Your Shop →</button>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
            {FEATURES_SHOP.map((f, i) => (
              <div key={i} style={{ background:surface, borderRadius:20, padding:24, border:`1px solid ${border}`, display:"flex", gap:16, alignItems:"flex-start" }}>
                <div style={{ fontSize:28, flexShrink:0 }}>{f.icon}</div>
                <div>
                  <div style={{ fontWeight:700, color:text, marginBottom:4 }}>{f.title}</div>
                  <div style={{ fontSize:13, color:textMuted, lineHeight:1.6 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Shop Plans */}
      <section style={{ padding:"100px 24px", background:bg }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <h2 className="display-font" style={{ fontSize:42, fontWeight:800, color:text, textAlign:"center", marginBottom:60 }}>Shop <span className="gradient-text">Subscription</span> Plans</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
            {SHOP_PLANS.map((plan, i) => (
              <div key={i} className="card-hover" style={{ background: plan.popular?"linear-gradient(135deg,#4B8BFF,#00C896)":surface, borderRadius:24, padding:32, border:`1px solid ${border}` }}>
                {plan.popular && <div style={{ background:"rgba(255,255,255,0.25)", width:"fit-content", borderRadius:20, padding:"4px 12px", fontSize:11, fontWeight:700, color:"white", marginBottom:12 }}>MOST POPULAR</div>}
                <div style={{ fontSize:22, fontWeight:800, color:plan.popular?"white":text, marginBottom:8 }}>{plan.name}</div>
                <div style={{ fontSize:40, fontWeight:800, color:plan.popular?"white":text, marginBottom:24 }}>{plan.price}</div>
                {plan.features.map((f, j) => (
                  <div key={j} style={{ display:"flex", gap:10, marginBottom:12 }}>
                    <span style={{ color:plan.popular?"rgba(255,255,255,0.8)":accentGreen }}>✓</span>
                    <span style={{ color:plan.popular?"rgba(255,255,255,0.9)":textMuted, fontSize:14 }}>{f}</span>
                  </div>
                ))}
                <button className="btn-primary" style={{ width:"100%", marginTop:24, background:plan.popular?"rgba(255,255,255,0.2)":"linear-gradient(135deg,#FF6B35,#FF3CAC)", border:plan.popular?"2px solid rgba(255,255,255,0.4)":"none" }}>Get Started →</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const renderAbout = () => (
    <div style={{ maxWidth:900, margin:"0 auto", padding:"140px 24px 100px" }}>
      <div className="badge ai-badge" style={{ marginBottom:20 }}>🌟 Our Story</div>
      <h1 className="display-font" style={{ fontSize:"clamp(40px,5vw,68px)", fontWeight:800, color:text, marginBottom:32, lineHeight:1.1 }}>Built on One<br />Simple <span className="gradient-text">Truth.</span></h1>
      <p style={{ fontSize:20, color:textMuted, lineHeight:1.9, marginBottom:40 }}>Millions of Indians shop at local markets every single day. Vibrant, chaotic, human — these markets are the soul of Indian commerce. But they have a problem: <strong style={{color:text}}>nobody knows the real price.</strong></p>
      <p style={{ fontSize:17, color:textMuted, lineHeight:1.9, marginBottom:40 }}>Shoppers get charged based on how they look, what they're wearing, and whether the shopkeeper thinks they can afford more. A tourist pays ₹5,000 for something worth ₹1,500. A local gets a "special price" that's still double the fair rate.</p>
      <p style={{ fontSize:17, color:textMuted, lineHeight:1.9, marginBottom:60 }}>PriceTrue was born to fix this. We built AI that understands Indian markets — their seasons, their margins, their culture — and puts that intelligence in every shopper's pocket.</p>
      <div style={{ padding:40, background:"linear-gradient(135deg,#FF6B35,#FF3CAC)", borderRadius:32, textAlign:"center" }}>
        <div className="display-font" style={{ fontSize:32, fontWeight:800, color:"white", marginBottom:16 }}>"{BRAND.mission}"</div>
        <div style={{ color:"rgba(255,255,255,0.8)", fontSize:15 }}>— The PriceTrue Mission</div>
      </div>
      <div style={{ marginTop:80, display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:24 }}>
        {[
          { label:"Founded", value:"2024" },
          { label:"Headquartered", value:"New Delhi, India" },
          { label:"Focus Markets", value:"Tier 1 & 2 Indian Cities" },
          { label:"Stage", value:"Pre-Series A" },
        ].map((item, i) => (
          <div key={i} style={{ background:surface, borderRadius:20, padding:28, border:`1px solid ${border}` }}>
            <div style={{ fontSize:13, color:textMuted, marginBottom:4 }}>{item.label}</div>
            <div style={{ fontSize:24, fontWeight:700, color:text }}>{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const pages = { home: renderHome(), explore: renderExplore(), ai: renderAI(), shops: renderShops(), about: renderAbout() };
  const pageMap = { "Home":"home","Explore":"explore","AI Assistant":"ai","For Shops":"shops","About":"about" };

  return (
    <div style={{ background:bg, minHeight:"100vh", transition:"background 0.3s, color 0.3s" }}>
      <style>{css}</style>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000, background:`${surface}EE`, backdropFilter:"blur(20px)", borderBottom:`1px solid ${border}`, padding:"0 24px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:72, display:"flex", alignItems:"center", gap:40 }}>
          <div onClick={() => setActivePage("home")} style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#FF6B35,#FF3CAC)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>✓</div>
            <span className="display-font" style={{ fontSize:22, fontWeight:800, color:text, letterSpacing:-0.5 }}>Price<span style={{ color:accent }}>True</span></span>
          </div>
          <div style={{ display:"flex", gap:28, marginLeft:20 }}>
            {NAV_LINKS.map(link => (
              <span key={link} className="nav-link" onClick={() => setActivePage(pageMap[link])} style={{ fontSize:14, fontWeight:500, color: activePage===pageMap[link] ? accent : textMuted }}>{link}</span>
            ))}
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:12, alignItems:"center" }}>
            <button onClick={() => setDarkMode(!darkMode)} style={{ background:surfaceAlt, border:`1px solid ${border}`, borderRadius:50, padding:"8px 14px", cursor:"pointer", fontSize:16, color:text }}>
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button className="btn-ghost" style={{ color:text, borderColor:border, padding:"9px 22px", fontSize:14 }}>Log In</button>
            <button className="btn-primary" style={{ padding:"9px 22px", fontSize:14 }}>Get Started →</button>
          </div>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <main>{pages[activePage]}</main>

      {/* FOOTER */}
      <footer style={{ background: darkMode?"#07070F":"#0A0A1A", padding:"80px 24px 40px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:60, marginBottom:60 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#FF6B35,#FF3CAC)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>✓</div>
                <span className="display-font" style={{ fontSize:22, fontWeight:800, color:"white" }}>Price<span style={{ color:accent }}>True</span></span>
              </div>
              <p style={{ color:"#888", lineHeight:1.8, fontSize:14, maxWidth:280 }}>{BRAND.sub}</p>
              <div style={{ marginTop:24, display:"flex", gap:12 }}>
                {["𝕏","in","▶","📘"].map(s => <div key={s} style={{ width:36, height:36, borderRadius:10, background:"#1A1A2E", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:14, color:"#888" }}>{s}</div>)}
              </div>
            </div>
            {[
              { title:"Product", links:["Search Prices","Compare Shops","AI Assistant","Price Alerts","QR Verify"] },
              { title:"Business", links:["Shop Registration","Pricing Plans","Analytics","API Access","Partner Program"] },
              { title:"Company", links:["About Us","Careers","Press Kit","Privacy Policy","Terms of Use"] },
            ].map((col, i) => (
              <div key={i}>
                <div style={{ fontWeight:700, color:"white", marginBottom:20, fontSize:15 }}>{col.title}</div>
                {col.links.map(l => <div key={l} style={{ color:"#666", fontSize:14, marginBottom:12, cursor:"pointer", transition:"color 0.2s" }} onMouseEnter={e=>e.target.style.color="#FF6B35"} onMouseLeave={e=>e.target.style.color="#666"}>{l}</div>)}
              </div>
            ))}
          </div>
          <div style={{ borderTop:"1px solid #1A1A2E", paddingTop:32, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ color:"#555", fontSize:13 }}>© 2024 PriceTrue Technologies Pvt. Ltd. All rights reserved.</div>
            <div style={{ color:"#555", fontSize:13 }}>Made with ❤️ in India 🇮🇳</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
