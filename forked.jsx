import { useState, useRef, useEffect } from "react";

const COLORS = {
  bg: "#0D0D0D",
  surface: "#161616",
  surfaceAlt: "#1E1E1E",
  text: "#F5F5F5",
  muted: "#A1A1A1",
  accent: "#E8B04A",
  accentDim: "#C4923A",
  border: "rgba(255,255,255,0.07)",
  overlay: "rgba(13,13,13,0.82)",
};

const FONTS = {
  display: "'Cormorant Garamond', serif",
  ui: "'Syne', sans-serif",
  body: "'DM Sans', sans-serif",
};

const DISHES = [
  { id: 1, name: "Truffle Tagliatelle", restaurant: "Osteria Noto", rating: 4.8, tags: ["Must Try", "Luxe"], user: "aya.eats", avatar: "AE", img: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600&q=80", time: "2h", note: "Shaved black truffle. Silence.", logs: 214 },
  { id: 2, name: "Smash Burger", restaurant: "Bruno's", rating: 4.2, tags: ["Mid"], user: "jav.food", avatar: "JF", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80", time: "4h", note: "Crispy edges saved it.", logs: 87 },
  { id: 3, name: "Matcha Tiramisu", restaurant: "Café Hiroko", rating: 4.9, tags: ["Must Try"], user: "rumi.plate", avatar: "RP", img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80", time: "6h", note: "Clouds in a cup.", logs: 349 },
  { id: 4, name: "Spicy Tuna Roll", restaurant: "Omakase 81", rating: 3.9, tags: ["Overpriced"], user: "kei.bites", avatar: "KB", img: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=600&q=80", time: "8h", note: "Presentation over substance.", logs: 61 },
  { id: 5, name: "Harissa Lamb Chops", restaurant: "Maison Brik", rating: 5.0, tags: ["Must Try", "Luxe"], user: "aya.eats", avatar: "AE", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80", time: "12h", note: "Perfect char.", logs: 502 },
];

const DISCOVER_IMGS = [
  { id: 1, img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80", name: "Saffron Risotto", rating: 4.7, h: 220 },
  { id: 2, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80", name: "Garden Bowl", rating: 4.3, h: 280 },
  { id: 3, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80", name: "Grilled Salmon", rating: 4.6, h: 200 },
  { id: 4, img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80", name: "Wagyu Steak", rating: 5.0, h: 300 },
  { id: 5, img: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&q=80", name: "Tasting Menu", rating: 4.8, h: 240 },
  { id: 6, img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=80", name: "Thai Curry", rating: 4.1, h: 180 },
  { id: 7, img: "https://images.unsplash.com/photo-1485963631004-f2f00b1d6606?w=400&q=80", name: "Acai Bowl", rating: 4.5, h: 260 },
  { id: 8, img: "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=400&q=80", name: "Breakfast Plate", rating: 4.2, h: 210 },
];

const PROFILE_LOGS = [
  "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80",
  "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80",
  "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80",
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
  "https://images.unsplash.com/photo-1485963631004-f2f00b1d6606?w=400&q=80",
  "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=80",
];

const BOARDS = [
  { id: 1, title: "Tokyo Finds", count: 14, cover: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80" },
  { id: 2, title: "Late Night", count: 8, cover: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
  { id: 3, title: "Pasta Only", count: 21, cover: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80" },
  { id: 4, title: "Weekend Brunch", count: 6, cover: "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=400&q=80" },
];

const QUICK_TAGS = ["Must Try", "Overpriced", "Avoid", "Mid", "Luxe", "Comfort", "Underrated", "Hidden Gem"];

const StarRating = ({ value, onChange, size = 24 }) => {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {[1,2,3,4,5].map(s => (
        <span
          key={s}
          onClick={() => onChange && onChange(s)}
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          style={{
            fontSize: size,
            cursor: onChange ? "pointer" : "default",
            color: s <= (hover || value) ? COLORS.accent : "rgba(255,255,255,0.15)",
            transition: "color 0.15s",
          }}
        >★</span>
      ))}
    </div>
  );
};

const Avatar = ({ initials, size = 32 }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%",
    background: `linear-gradient(135deg, ${COLORS.accentDim}, ${COLORS.accent})`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: size * 0.35, fontWeight: 700, color: "#0D0D0D",
    fontFamily: FONTS.ui, flexShrink: 0,
  }}>{initials}</div>
);

const Tag = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: "5px 12px", borderRadius: 999,
      background: active ? COLORS.accent : "transparent",
      border: `1px solid ${active ? COLORS.accent : COLORS.border}`,
      color: active ? "#0D0D0D" : COLORS.muted,
      fontSize: 11, fontWeight: active ? 700 : 400,
      fontFamily: FONTS.ui, cursor: "pointer",
      transition: "all 0.15s", letterSpacing: "0.04em",
      textTransform: "uppercase", whiteSpace: "nowrap",
    }}
  >{label}</button>
);

function FeedPage({ onDishClick }) {
  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{
        padding: "20px 16px 12px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontFamily: FONTS.display, fontSize: 28, fontStyle: "italic", color: COLORS.accent, letterSpacing: "-0.02em" }}>Forked</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ background: "none", border: "none", color: COLORS.muted, fontSize: 20, cursor: "pointer" }}>🔔</button>
          <button style={{ background: "none", border: "none", color: COLORS.muted, fontSize: 20, cursor: "pointer" }}>⚙</button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, padding: "0 16px 16px", overflowX: "auto", scrollbarWidth: "none" }}>
        {["All","Must Try","Luxe","Comfort","Trending"].map((f, i) => (
          <Tag key={f} label={f} active={i === 0} />
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {DISHES.map(dish => (
          <div key={dish.id} onClick={() => onDishClick(dish)} style={{ cursor: "pointer", position: "relative" }}>
            <div style={{ position: "relative", height: 420, overflow: "hidden" }}>
              <img
                src={dish.img}
                alt={dish.name}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
              }} />
              <div style={{ position: "absolute", top: 14, left: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <Avatar initials={dish.avatar} size={30} />
                <span style={{ fontFamily: FONTS.ui, fontSize: 12, color: "#fff", fontWeight: 500, letterSpacing: "0.03em" }}>@{dish.user}</span>
                <span style={{ fontFamily: FONTS.body, fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{dish.time}</span>
              </div>
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "16px 16px 20px" }}>
                <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
                  {dish.tags.map(t => (
                    <span key={t} style={{
                      padding: "3px 10px", borderRadius: 999,
                      background: "rgba(232,176,74,0.2)", border: "1px solid rgba(232,176,74,0.4)",
                      color: COLORS.accent, fontSize: 10, fontFamily: FONTS.ui,
                      textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600,
                    }}>{t}</span>
                  ))}
                </div>
                <div style={{ fontFamily: FONTS.display, fontSize: 26, fontStyle: "italic", color: "#fff", lineHeight: 1.15, marginBottom: 6 }}>{dish.name}</div>
                <div style={{ fontFamily: FONTS.body, fontSize: 12, color: "rgba(255,255,255,0.55)", marginBottom: 8 }}>{dish.restaurant}</div>
                {dish.note && (
                  <div style={{ fontFamily: FONTS.body, fontSize: 13, color: "rgba(255,255,255,0.75)", fontStyle: "italic", marginBottom: 10 }}>
                    "{dish.note}"
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <StarRating value={Math.round(dish.rating)} size={16} />
                  <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontFamily: FONTS.body }}>{dish.logs} logs</span>
                    <button style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", fontSize: 18, cursor: "pointer" }}>♡</button>
                    <button style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", fontSize: 16, cursor: "pointer" }}>↗</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DiscoverPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const left = DISCOVER_IMGS.filter((_, i) => i % 2 === 0);
  const right = DISCOVER_IMGS.filter((_, i) => i % 2 === 1);

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: "20px 16px 12px" }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 24, fontStyle: "italic", color: COLORS.text, letterSpacing: "-0.01em" }}>Discover</div>
      </div>
      <div style={{ padding: "0 16px 12px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: COLORS.surface, borderRadius: 12, padding: "10px 14px",
          border: `1px solid ${COLORS.border}`,
        }}>
          <span style={{ color: COLORS.muted, fontSize: 15 }}>🔍</span>
          <span style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.25)" }}>Search dishes, vibes, places…</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, padding: "0 16px 16px", overflowX: "auto", scrollbarWidth: "none" }}>
        {["All","Must Try","Ramen","Desserts","Brunch","Luxe"].map(f => (
          <Tag key={f} label={f} active={activeFilter === f} onClick={() => setActiveFilter(f)} />
        ))}
      </div>
      <div style={{ padding: "0 8px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {left.map(d => (
            <div key={d.id} style={{ position: "relative", borderRadius: 12, overflow: "hidden", cursor: "pointer" }}>
              <img src={d.img} alt={d.name} style={{ width: "100%", height: d.h, objectFit: "cover", display: "block" }} />
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 10px 10px",
                background: "linear-gradient(to top, rgba(0,0,0,0.75), transparent)",
              }}>
                <div style={{ fontFamily: FONTS.display, fontSize: 13, fontStyle: "italic", color: "#fff", lineHeight: 1.2 }}>{d.name}</div>
                <div style={{ color: COLORS.accent, fontSize: 11, fontFamily: FONTS.ui }}>★ {d.rating}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 24 }}>
          {right.map(d => (
            <div key={d.id} style={{ position: "relative", borderRadius: 12, overflow: "hidden", cursor: "pointer" }}>
              <img src={d.img} alt={d.name} style={{ width: "100%", height: d.h, objectFit: "cover", display: "block" }} />
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 10px 10px",
                background: "linear-gradient(to top, rgba(0,0,0,0.75), transparent)",
              }}>
                <div style={{ fontFamily: FONTS.display, fontSize: 13, fontStyle: "italic", color: "#fff", lineHeight: 1.2 }}>{d.name}</div>
                <div style={{ color: COLORS.accent, fontSize: 11, fontFamily: FONTS.ui }}>★ {d.rating}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfilePage({ onOpenLog }) {
  const [tab, setTab] = useState("logs");
  const stats = [
    { label: "Logs", value: 214 },
    { label: "Avg Rating", value: "4.6" },
    { label: "Boards", value: 8 },
  ];
  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ position: "relative" }}>
        <div style={{ height: 120, background: `linear-gradient(135deg, #1a1200, #2d1f00, #0D0D0D)`, overflow: "hidden" }}>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" alt="cover" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.3 }} />
        </div>
        <div style={{ padding: "0 16px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: -32 }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              background: `linear-gradient(135deg, ${COLORS.accentDim}, ${COLORS.accent})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, fontWeight: 800, color: "#0D0D0D", fontFamily: FONTS.ui,
              border: `3px solid ${COLORS.bg}`,
            }}>AE</div>
            <button style={{
              padding: "8px 18px", borderRadius: 999,
              background: "transparent", border: `1px solid ${COLORS.border}`,
              color: COLORS.text, fontSize: 12, fontFamily: FONTS.ui,
              cursor: "pointer", letterSpacing: "0.04em", textTransform: "uppercase",
            }}>Edit Profile</button>
          </div>
          <div style={{ marginTop: 10 }}>
            <div style={{ fontFamily: FONTS.ui, fontSize: 17, fontWeight: 700, color: COLORS.text }}>aya.eats</div>
            <div style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.muted, marginTop: 2 }}>Eating well is a practice. Tokyo → Paris → Home.</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              {["umami","seasonal","no-rush"].map(t => (
                <span key={t} style={{
                  padding: "2px 10px", borderRadius: 999, fontSize: 10,
                  background: "rgba(232,176,74,0.1)", border: "1px solid rgba(232,176,74,0.25)",
                  color: COLORS.accent, fontFamily: FONTS.ui, textTransform: "uppercase", letterSpacing: "0.05em",
                }}>#{t}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 0, marginTop: 16, background: COLORS.surface, borderRadius: 12, padding: "12px 0", border: `1px solid ${COLORS.border}` }}>
            {stats.map((s, i) => (
              <div key={s.label} style={{
                flex: 1, textAlign: "center",
                borderRight: i < stats.length - 1 ? `1px solid ${COLORS.border}` : "none",
              }}>
                <div style={{ fontFamily: FONTS.display, fontSize: 22, fontStyle: "italic", color: COLORS.accent }}>{s.value}</div>
                <div style={{ fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted, marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 0, marginTop: 16, borderBottom: `1px solid ${COLORS.border}` }}>
            {["logs","boards"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: "10px 0", background: "none", border: "none",
                fontFamily: FONTS.ui, fontSize: 12, cursor: "pointer",
                color: tab === t ? COLORS.accent : COLORS.muted,
                textTransform: "uppercase", letterSpacing: "0.07em",
                borderBottom: tab === t ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                marginBottom: -1,
              }}>{t}</button>
            ))}
          </div>
        </div>
      </div>
      {tab === "logs" ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2, marginTop: 2 }}>
          {PROFILE_LOGS.map((src, i) => (
            <div key={i} style={{ aspectRatio: "1", overflow: "hidden", cursor: "pointer" }}>
              <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      ) : (
        <div style={{ padding: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {BOARDS.map(b => (
            <div key={b.id} style={{ borderRadius: 12, overflow: "hidden", cursor: "pointer", background: COLORS.surface }}>
              <div style={{ height: 120, position: "relative" }}>
                <img src={b.cover} alt={b.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
              </div>
              <div style={{ padding: "10px 12px" }}>
                <div style={{ fontFamily: FONTS.ui, fontSize: 13, fontWeight: 600, color: COLORS.text }}>{b.title}</div>
                <div style={{ fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted, marginTop: 2 }}>{b.count} dishes</div>
              </div>
            </div>
          ))}
          <div
            onClick={onOpenLog}
            style={{
              borderRadius: 12, border: `1px dashed ${COLORS.border}`,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              height: 160, cursor: "pointer", background: "transparent",
            }}>
            <span style={{ fontSize: 28, color: COLORS.muted }}>+</span>
            <span style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted, marginTop: 4 }}>New Board</span>
          </div>
        </div>
      )}
    </div>
  );
}

function DishPage({ dish, onBack }) {
  const ratings = [
    { stars: 5, pct: 68 },
    { stars: 4, pct: 20 },
    { stars: 3, pct: 8 },
    { stars: 2, pct: 3 },
    { stars: 1, pct: 1 },
  ];
  const relatedImgs = [
    "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&q=80",
    "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
  ];
  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ position: "relative", height: 340 }}>
        <img src={dish.img} alt={dish.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,1) 0%, transparent 50%)" }} />
        <button
          onClick={onBack}
          style={{
            position: "absolute", top: 16, left: 16,
            width: 36, height: 36, borderRadius: "50%",
            background: "rgba(0,0,0,0.5)", border: "none",
            color: "#fff", fontSize: 18, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            backdropFilter: "blur(8px)",
          }}>←</button>
        <div style={{ position: "absolute", bottom: 20, left: 16, right: 16 }}>
          <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
            {dish.tags.map(t => (
              <span key={t} style={{
                padding: "3px 10px", borderRadius: 999, fontSize: 10,
                background: "rgba(232,176,74,0.2)", border: "1px solid rgba(232,176,74,0.4)",
                color: COLORS.accent, fontFamily: FONTS.ui, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600,
              }}>{t}</span>
            ))}
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 30, fontStyle: "italic", color: "#fff", lineHeight: 1.15 }}>{dish.name}</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 13, color: "rgba(255,255,255,0.55)", marginTop: 4 }}>{dish.restaurant}</div>
        </div>
      </div>
      <div style={{ padding: "20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <span style={{ fontFamily: FONTS.display, fontSize: 48, fontStyle: "italic", color: COLORS.accent, lineHeight: 1 }}>{dish.rating}</span>
          <div>
            <StarRating value={Math.round(dish.rating)} size={20} />
            <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted, marginTop: 4 }}>{dish.logs} logs</div>
          </div>
          <button style={{
            marginLeft: "auto", padding: "10px 20px", borderRadius: 999,
            background: COLORS.accent, border: "none", color: "#0D0D0D",
            fontSize: 12, fontFamily: FONTS.ui, fontWeight: 700,
            cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.06em",
          }}>Log This</button>
        </div>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontFamily: FONTS.ui, fontSize: 11, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Rating Distribution</div>
          {ratings.map(r => (
            <div key={r.stars} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 7 }}>
              <span style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted, width: 10 }}>{r.stars}</span>
              <span style={{ fontSize: 12, color: COLORS.accent }}>★</span>
              <div style={{ flex: 1, height: 5, borderRadius: 99, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${r.pct}%`, borderRadius: 99, background: COLORS.accent, opacity: 0.7 + r.pct * 0.003 }} />
              </div>
              <span style={{ fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted, width: 28, textAlign: "right" }}>{r.pct}%</span>
            </div>
          ))}
        </div>
        <div style={{ fontFamily: FONTS.ui, fontSize: 11, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Top Photos</div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none", marginBottom: 24 }}>
          {[dish.img, ...relatedImgs].map((src, i) => (
            <img key={i} src={src} alt="" style={{ width: 110, height: 110, objectFit: "cover", borderRadius: 10, flexShrink: 0 }} />
          ))}
        </div>
        <div style={{ fontFamily: FONTS.ui, fontSize: 11, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Where to Find It</div>
        {["Osteria Noto","Le Bernardin","Oxalis"].map(r => (
          <div key={r} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
            <div>
              <div style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.text }}>{r}</div>
              <div style={{ fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted, marginTop: 2 }}>Paris, FR · 0.8km</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: COLORS.accent, fontSize: 13 }}>★</span>
              <span style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.text }}>4.{Math.floor(Math.random() * 9)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LogSheet({ onClose, onPost }) {
  const [step, setStep] = useState(1);
  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [note, setNote] = useState("");
  const [dish, setDish] = useState("");
  const [restaurant, setRestaurant] = useState("");
  const [posted, setPosted] = useState(false);

  const toggleTag = (t) => setSelectedTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);

  const handlePost = () => {
    setPosted(true);
    setTimeout(() => { onPost(); onClose(); }, 1200);
  };

  if (step === 1) return (
    <div style={{
      position: "fixed", inset: 0, background: COLORS.bg,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      zIndex: 200,
    }}>
      <div style={{
        width: "100%", height: "100%", background: `linear-gradient(135deg, #111 0%, #1a1200 100%)`,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        position: "relative",
      }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }} />
        </div>
        <button onClick={onClose} style={{
          position: "absolute", top: 20, left: 16, background: "none", border: "none",
          color: COLORS.text, fontSize: 16, cursor: "pointer", fontFamily: FONTS.body,
        }}>✕ Cancel</button>
        <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 22, fontStyle: "italic", color: COLORS.muted, marginBottom: 8 }}>Point & shoot</div>
          <div style={{
            width: 72, height: 72, borderRadius: "50%",
            border: `3px solid ${COLORS.accent}`, margin: "0 auto 16px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: 54, height: 54, borderRadius: "50%", background: COLORS.accent }} />
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted }}>or</div>
          <button
            onClick={() => setStep(2)}
            style={{
              marginTop: 12, padding: "12px 28px", borderRadius: 999,
              background: "transparent", border: `1px solid ${COLORS.border}`,
              color: COLORS.text, fontFamily: FONTS.ui, fontSize: 12,
              textTransform: "uppercase", letterSpacing: "0.07em", cursor: "pointer",
            }}>
            Upload from Library
          </button>
        </div>
        <button
          onClick={() => setStep(2)}
          style={{
            position: "absolute", bottom: 48,
            width: 64, height: 64, borderRadius: "50%",
            background: COLORS.accent, border: "none",
            fontSize: 28, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>📷</button>
      </div>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} onClick={onClose} />
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        background: COLORS.surface, borderRadius: "24px 24px 0 0",
        height: "80%", overflow: "hidden", display: "flex", flexDirection: "column",
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 99, background: "rgba(255,255,255,0.15)", margin: "12px auto 0" }} />
        {posted ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>✓</div>
            <div style={{ fontFamily: FONTS.display, fontSize: 24, fontStyle: "italic", color: COLORS.accent }}>Logged.</div>
          </div>
        ) : (
          <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px 20px" }}>
            <div style={{ fontFamily: FONTS.display, fontSize: 22, fontStyle: "italic", color: COLORS.text, marginBottom: 20 }}>What did you eat?</div>
            <div style={{
              width: "100%", height: 120, borderRadius: 12, border: `2px dashed ${COLORS.border}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(232,176,74,0.04)", marginBottom: 16, cursor: "pointer",
            }}>
              <span style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.muted }}>Tap to add photo</span>
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontFamily: FONTS.ui, fontSize: 10, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Dish Name</div>
              <input
                value={dish}
                onChange={e => setDish(e.target.value)}
                placeholder="e.g. Truffle Tagliatelle"
                style={{
                  width: "100%", height: 44, borderRadius: 10,
                  background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
                  color: COLORS.text, fontSize: 14, padding: "0 14px",
                  fontFamily: FONTS.body, outline: "none", boxSizing: "border-box",
                }}
              />
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontFamily: FONTS.ui, fontSize: 10, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Restaurant</div>
              <input
                value={restaurant}
                onChange={e => setRestaurant(e.target.value)}
                placeholder="e.g. Osteria Noto"
                style={{
                  width: "100%", height: 44, borderRadius: 10,
                  background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
                  color: COLORS.text, fontSize: 14, padding: "0 14px",
                  fontFamily: FONTS.body, outline: "none", boxSizing: "border-box",
                }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontFamily: FONTS.ui, fontSize: 10, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Your Rating</div>
              <StarRating value={rating} onChange={setRating} size={36} />
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontFamily: FONTS.ui, fontSize: 10, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Quick Tags</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {QUICK_TAGS.map(t => (
                  <Tag key={t} label={t} active={selectedTags.includes(t)} onClick={() => toggleTag(t)} />
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: FONTS.ui, fontSize: 10, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Note (optional)</div>
              <input
                value={note}
                onChange={e => setNote(e.target.value.slice(0, 100))}
                placeholder="One sentence. Make it count."
                maxLength={100}
                style={{
                  width: "100%", height: 44, borderRadius: 10,
                  background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
                  color: COLORS.text, fontSize: 14, padding: "0 14px",
                  fontFamily: FONTS.body, outline: "none", boxSizing: "border-box",
                }}
              />
              <div style={{ textAlign: "right", fontFamily: FONTS.body, fontSize: 10, color: COLORS.muted, marginTop: 4 }}>{note.length}/100</div>
            </div>
            <button
              onClick={handlePost}
              disabled={!dish || !rating}
              style={{
                width: "100%", height: 50, borderRadius: 12,
                background: dish && rating ? COLORS.accent : "rgba(255,255,255,0.07)",
                border: "none", color: dish && rating ? "#0D0D0D" : COLORS.muted,
                fontSize: 14, fontFamily: FONTS.ui, fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.08em",
                cursor: dish && rating ? "pointer" : "default",
                transition: "all 0.2s",
              }}>Post Log</button>
          </div>
        )}
      </div>
    </div>
  );
}

function BottomNav({ active, onNav, onLog }) {
  const items = [
    { id: "feed", icon: "⊞", label: "Feed" },
    { id: "discover", icon: "◎", label: "Discover" },
    { id: "log", icon: null, label: "" },
    { id: "boards", icon: "▦", label: "Boards" },
    { id: "profile", icon: "◉", label: "Profile" },
  ];
  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(13,13,13,0.92)",
      backdropFilter: "blur(20px)",
      borderTop: `1px solid ${COLORS.border}`,
      display: "flex", alignItems: "center",
      height: 72, paddingBottom: "env(safe-area-inset-bottom, 0px)",
    }}>
      {items.map(item => (
        item.id === "log" ? (
          <div key="log" style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <button
              onClick={onLog}
              style={{
                width: 56, height: 56, borderRadius: "50%",
                background: COLORS.accent, border: "none",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", boxShadow: `0 0 0 6px ${COLORS.bg}`,
                fontSize: 22, color: "#0D0D0D",
                transform: "translateY(-8px)",
              }}>+</button>
          </div>
        ) : (
          <button
            key={item.id}
            onClick={() => onNav(item.id)}
            style={{
              flex: 1, background: "none", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
              padding: "10px 0",
            }}>
            <span style={{ fontSize: 18, color: active === item.id ? COLORS.accent : COLORS.muted, lineHeight: 1 }}>{item.icon}</span>
            <span style={{
              fontFamily: FONTS.ui, fontSize: 9, textTransform: "uppercase",
              letterSpacing: "0.07em", color: active === item.id ? COLORS.accent : COLORS.muted,
            }}>{item.label}</span>
          </button>
        )
      ))}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("feed");
  const [showLog, setShowLog] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Syne:wght@400;500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { display: none; }
        input, button { font-family: inherit; }
        input::placeholder { color: rgba(161,161,161,0.5); }
      `}</style>
      <div style={{
        width: "100%", maxWidth: 430, margin: "0 auto",
        minHeight: "100vh", background: COLORS.bg, color: COLORS.text,
        position: "relative", fontFamily: FONTS.body, overflow: "hidden",
      }}>
        <div style={{ overflowY: "auto", height: "100vh" }}>
          {selectedDish ? (
            <DishPage dish={selectedDish} onBack={() => setSelectedDish(null)} />
          ) : page === "feed" ? (
            <FeedPage onDishClick={setSelectedDish} />
          ) : page === "discover" ? (
            <DiscoverPage />
          ) : page === "profile" ? (
            <ProfilePage onOpenLog={() => setShowLog(true)} />
          ) : page === "boards" ? (
            <div style={{ padding: 16 }}>
              <div style={{ fontFamily: FONTS.display, fontSize: 24, fontStyle: "italic", color: COLORS.text, marginBottom: 16 }}>Boards</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {BOARDS.map(b => (
                  <div key={b.id} style={{ borderRadius: 12, overflow: "hidden", cursor: "pointer" }}>
                    <div style={{ height: 130, position: "relative" }}>
                      <img src={b.cover} alt={b.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
                      <div style={{ position: "absolute", bottom: 10, left: 12, right: 12 }}>
                        <div style={{ fontFamily: FONTS.ui, fontSize: 13, fontWeight: 600, color: "#fff" }}>{b.title}</div>
                        <div style={{ fontFamily: FONTS.body, fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{b.count} dishes</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
        {!selectedDish && (
          <BottomNav active={page} onNav={setPage} onLog={() => setShowLog(true)} />
        )}
        {showLog && (
          <LogSheet onClose={() => setShowLog(false)} onPost={() => setShowLog(false)} />
        )}
      </div>
    </>
  );
}
