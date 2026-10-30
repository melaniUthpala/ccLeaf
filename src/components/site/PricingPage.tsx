import { Link } from "@tanstack/react-router";
import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";
import { Archive, Brush, Camera, Check, Download, Eye, Infinity as InfinityIcon, Layers, Play, X, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { Testimonials, FinalCTA } from "@/components/site/HomeSections";
import { FAQSection } from "@/components/site/FAQSection";
import { brand } from "@/data/site";
import { useAppUi } from "@/components/app/ui-context";


/** true when this page is shown inside the dashboard (/app/plans) */
const InAppContext = createContext(false);

/** Plan button: public site -> sign-up page. Inside the dashboard -> demo message (no payment exists). */
function PlanLink({ className, style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  const inApp = useContext(InAppContext);
  const { notify } = useAppUi();
  if (inApp) {
    return (
      <button type="button" className={className} style={style} onClick={() => notify("Checkout is not part of this demo. No payment is taken.")}>
        {children}
      </button>
    );
  }
  return (
    <Link to="/register" className={className} style={style}>
      {children}
    </Link>
  );
}

type Tone = "lime" | "grey" | "purple" | "white" | "dim";
type Row = { icon: LucideIcon | "logo"; label: string; value: string; tone: Tone };
type Feature = { text: string; ok: boolean; badge?: { label: string; tone: Tone } };

const badgeStyle: Record<Tone, { background: string; color: string }> = {
  lime: { background: "#b6f23a", color: "#111" },
  grey: { background: "#1c1c22", color: "#aaa" },
  purple: { background: "#7c5cff", color: "#fff" },
  white: { background: "#fff", color: "#111" },
  dim: { background: "#16161b", color: "#777" },
};

function Badge({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span className="shrink-0 rounded-[5px] px-[7px] py-[2px] text-[11px] font-bold leading-[16px]" style={badgeStyle[tone]}>
      {label}
    </span>
  );
}

const sparkle = (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#3bc9ff" aria-hidden="true"><path d="M12 1.5l2.6 7.9L22.5 12l-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" /></svg>
);

const plans = [
  {
    key: "essential",
    name: "Essential",
    badge: "15% OFF",
    desc: "For new creators. Just starting out.",
    monthly: 19,
    yearly: [16, 88] as [number, number],
    save: 36,
    colors: { c1: "#c6ff3a", c2: "#96e600", edge: "#5f9a00", main: "#b6f23a" },
    border: "1px solid rgba(170, 235, 50, 0.45)",
    cardBg: "#050505",
    cta: { yearly: "Or go Essential", monthly: "Go Essential" },
    compareCta: "Free 1-day trial",
    trial: { bg: "#0c1f08", fg: "#b6f23a" },
    box: {
      icon: <Play className="h-4 w-4 fill-[#b6f23a] text-[#b6f23a]" />,
      title: "200+ ANIMATIONS",
      bg: "#0e0e11",
      border: "#1d1d22",
      rows: [
        { icon: Camera, label: "Quick snaps", value: "Unlimited", tone: "lime" },
        { icon: Eye, label: "Previews", value: "500/mo", tone: "grey" },
        { icon: Download, label: "Up to 1080p exports", value: "40/mo", tone: "grey" },
      ] as Row[],
    },
    unlimited: null as null | { bg: string; border: string; rows: Row[] },
    features: [
      { text: "Export in 1080p, 60 FPS", ok: true },
      { text: "Text customizer", ok: true },
      { text: "Sound design included", ok: true },
      { text: "Access essential animations", ok: true, badge: { label: "200+", tone: "lime" } },
      { text: "15 MB media uploads", ok: true },
      { text: "25 variants, 3 collections", ok: true },
      { text: "15s cooldown", ok: true },
      { text: "4K exports", ok: false, badge: { label: "Not included", tone: "dim" } },
      { text: "Access all 600+ animations", ok: false, badge: { label: "Not included", tone: "dim" } },
      { text: "Unlimited previews", ok: false, badge: { label: "Not included", tone: "dim" } },
      { text: "Exclusive themes", ok: false, badge: { label: "Not included", tone: "dim" } },
      { text: "100 MB media uploads", ok: false, badge: { label: "Not included", tone: "dim" } },
      { text: "Unlimited collections", ok: false, badge: { label: "Not included", tone: "dim" } },
      { text: "Faster rendering", ok: false, badge: { label: "Not included", tone: "dim" } },
    ] as Feature[],
  },
  {
    key: "plus",
    name: "Plus",
    badge: "20% OFF",
    desc: "For most creators. Ready to level up.",
    monthly: 64,
    yearly: [51, 88] as [number, number],
    save: 156,
    colors: { c1: "#5ae6ff", c2: "#00c3ee", edge: "#0089a8", main: "#3bd9ff" },
    border: "2px solid #22d3ee",
    cardBg: "linear-gradient(180deg, #060d1c 0%, #040a16 100%)",
    cta: { yearly: "Or go Plus", monthly: "Go Plus" },
    compareCta: "Free 1-day trial",
    trial: { bg: "#071a33", fg: "#3bd9ff" },
    box: {
      icon: sparkle,
      title: "500+ ANIMATIONS",
      bg: "#0b1224",
      border: "#17213a",
      rows: [
        { icon: Layers, label: "Collection variants", value: "600", tone: "lime" },
        { icon: Eye, label: "Previews & quick snaps", value: "Unlimited", tone: "lime" },
        { icon: Download, label: "Up to 2K exports", value: "100/mo", tone: "grey" },
      ] as Row[],
    },
    unlimited: {
      bg: "#0b1226",
      border: "#1a2540",
      rows: [
        { icon: Eye, label: "Unlimited previews", value: "Unlimited", tone: "lime" },
        { icon: Camera, label: "Unlimited quick snaps", value: "Unlimited", tone: "lime" },
      ] as Row[],
    },
    features: [
      { text: "Export in 2K, 60 FPS", ok: true },
      { text: "Advanced text customizer", ok: true, badge: { label: "NEW", tone: "white" } },
      { text: "600 variants, 15 collections", ok: true },
      { text: "Sound design included", ok: true },
      { text: "Access essential & plus animations", ok: true, badge: { label: "500+", tone: "lime" } },
      { text: "25 MB media uploads", ok: true },
      { text: "Unlock editor themes", ok: true },
      { text: "10s cooldown", ok: true },
      { text: "Access all animations", ok: false, badge: { label: "In ultimate", tone: "dim" } },
      { text: "Unlimited collection & variants", ok: false, badge: { label: "In ultimate", tone: "dim" } },
      { text: "Highest queue priority", ok: false, badge: { label: "In ultimate", tone: "dim" } },
      { text: "5s preview cooldown", ok: false, badge: { label: "In ultimate", tone: "dim" } },
    ] as Feature[],
  },
  {
    key: "ultimate",
    name: "Ultimate",
    badge: "23% OFF",
    extraBadge: "EXCLUSIVE",
    desc: "For established creators. Creating at scale.",
    monthly: 109,
    yearly: [84, 88] as [number, number],
    save: 300,
    colors: { c1: "#ff6ae0", c2: "#f02cc0", edge: "#a3157f", main: "#ff4fd0" },
    border: "1.5px solid #e11fb4",
    cardBg: "linear-gradient(180deg, #14041a 0%, #070008 100%)",
    cta: { yearly: "Go Ultimate", monthly: "Go Ultimate" },
    compareCta: "Go Ultimate",
    trial: null as null | { bg: string; fg: string },
    box: {
      icon: <Zap className="h-4 w-4 fill-[#ff4fd0] text-[#ff4fd0]" />,
      title: "700+ ANIMATIONS",
      bg: "#100a16",
      border: "#241830",
      rows: [
        { icon: "logo", label: "Access to entire catalogue", value: "Full Access", tone: "purple" },
        { icon: Archive, label: "Collections, snaps & previews", value: "Unlimited", tone: "lime" },
        { icon: Download, label: "Up to 4K exports", value: "200/mo", tone: "lime" },
      ] as Row[],
    },
    unlimited: {
      bg: "linear-gradient(180deg, #14320a 0%, #0a1c06 100%)",
      border: "#2f6a14",
      rows: [
        { icon: Eye, label: "Unlimited previews", value: "Unlimited", tone: "lime" },
        { icon: Camera, label: "Unlimited quick snaps", value: "Unlimited", tone: "lime" },
        { icon: Archive, label: "Unlimited collections", value: "Unlimited", tone: "lime" },
        { icon: Brush, label: "Unlimited variants", value: "Unlimited", tone: "lime" },
      ] as Row[],
    },
    features: [
      { text: "Export in 4K, 60 FPS", ok: true },
      { text: "Advanced text customizer", ok: true, badge: { label: "NEW", tone: "white" } },
      { text: "Faster export & previews", ok: true },
      { text: "Highest queue priority", ok: true },
      { text: `Access all ${brand.name} animations`, ok: true, badge: { label: "700+", tone: "lime" } },
      { text: "100 MB media uploads", ok: true },
      { text: "Sound design included", ok: true },
      { text: "5s cooldown", ok: true },
      { text: "Unlock all editor themes", ok: true },
    ] as Feature[],
  },
];

type Plan = (typeof plans)[number];

function RowIcon({ icon }: { icon: Row["icon"] }) {
  if (icon === "logo") return <Logo className="h-[15px] w-auto text-white" />;
  const Icon = icon;
  return <Icon className="h-[15px] w-[15px] shrink-0 text-white/90" />;
}

function InfoBox({ bg, border, title, icon, rows }: { bg: string; border: string; title: React.ReactNode; icon: React.ReactNode; rows: Row[] }) {
  return (
    <div className="rounded-2xl px-4 py-3.5" style={{ background: bg, border: `1px solid ${border}` }}>
      <p className="flex items-center gap-2 text-[14px] font-bold">{icon}{title}</p>
      <div className="mt-3 space-y-[11px]">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 text-[14px]">
            <span className="flex items-center gap-2.5 text-white/95"><RowIcon icon={r.icon} />{r.label}</span>
            <Badge label={r.value} tone={r.tone} />
          </div>
        ))}
      </div>
    </div>
  );
}

function threeD(c: Plan["colors"]) {
  return {
    background: `linear-gradient(180deg, ${c.c1}, ${c.c2})`,
    borderBottom: `4px solid ${c.edge}`,
    color: "#0a0a0a",
    boxShadow: `0 6px 18px ${c.main}33`,
  } as const;
}

function PriceLine({ p, yearly, big }: { p: Plan; yearly: boolean; big?: boolean }) {
  return (
    <span className="inline-flex items-baseline gap-2 font-display font-bold">
      {yearly && <span className="text-[22px] line-through" style={{ color: "#ff4fd0" }}>${p.monthly}</span>}
      <span style={{ fontSize: big ? 40 : 24 }}>${yearly ? p.yearly[0] : p.monthly}</span>
      {yearly && <sup className="text-[12px] text-white/70">{String(p.yearly[1])}</sup>}
    </span>
  );
}

function PlanCard({ p, yearly }: { p: Plan; yearly: boolean }) {
  const isPlus = p.key === "plus";
  return (
    <article
      className={`relative flex flex-col overflow-hidden ${isPlus ? "lg:-mt-7" : ""}`}
      style={{
        borderRadius: 32,
        border: p.border,
        background: p.cardBg,
        boxShadow: p.key === "ultimate" ? "0 0 50px rgba(255, 60, 200, 0.18)" : isPlus ? "0 0 40px rgba(34, 211, 238, 0.12)" : "none",
      }}
    >
      {isPlus && (
        <div className="flex h-8 items-center justify-center gap-2 text-[13px] font-bold text-black" style={{ background: "linear-gradient(90deg, #8af4ff, #00c8ff)" }}>
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="#111" aria-hidden="true"><path d="M12 1.5l2.6 7.9L22.5 12l-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" /></svg>
          MOST POPULAR
        </div>
      )}
      <div className="flex flex-1 flex-col p-[26px]">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="font-display text-[26px] font-bold uppercase leading-none">{p.name}</h2>
          {"extraBadge" in p && p.extraBadge && <span className="rounded-[5px] px-[7px] py-[2px] text-[11px] font-bold" style={{ background: "#e11fb4", color: "#fff" }}>{p.extraBadge}</span>}
          {yearly && <Badge label={p.badge} tone="lime" />}
        </div>
        <p className="mt-2 text-[14px] text-muted-foreground">{p.desc}</p>

        <div className="mt-6 space-y-3">
          <InfoBox bg={p.box.bg} border={p.box.border} title={p.box.title} icon={p.box.icon} rows={p.box.rows} />
        </div>

        <div className="mt-6 text-[14px]">
          <PriceLine p={p} yearly={yearly} big />
          <span className="ml-2 text-[13px] text-white/90">/month,</span>
          <span className="ml-1 text-[13px] text-muted-foreground">{yearly ? "billed annually" : "billed monthly"}</span>
        </div>

        <PlanLink className="mt-4 flex h-[46px] items-center justify-center rounded-xl text-[17px] font-semibold" style={threeD(p.colors)}>
          {yearly ? p.cta.yearly : p.cta.monthly}
        </PlanLink>
        {yearly && (
          <p className="mt-2 rounded-xl px-3 py-2.5 text-center text-[14px] text-muted-foreground" style={{ background: "#0f1013" }}>
            <span className="font-bold text-white">Save ${p.save}</span> compared to monthly
          </p>
        )}
        {p.trial && (
          <PlanLink className="mt-3 flex h-[44px] items-center justify-center rounded-xl text-[15px] font-semibold" style={{ background: p.trial.bg, color: p.trial.fg }}>
            Free 1-day trial
          </PlanLink>
        )}

        {p.unlimited && (
          <div className="mt-5">
            <InfoBox bg={p.unlimited.bg} border={p.unlimited.border} icon={<InfinityIcon className="h-4 w-4" />} title="UNLIMITED ACCESS" rows={p.unlimited.rows} />
          </div>
        )}

        <ul className="mt-6 space-y-[14px] text-[14px]">
          {p.features.map((f) => (
            <li key={f.text} className="flex items-center gap-3" style={{ opacity: f.ok ? 1 : 0.55 }}>
              {f.ok ? <Check className="h-4 w-4 shrink-0" /> : <X className="h-4 w-4 shrink-0 text-white/50" />}
              <span className={`flex-1 ${f.ok ? "" : "text-white/55"}`}>{f.text}</span>
              {f.badge && <Badge label={f.badge.label} tone={f.badge.tone} />}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

const compare: { group: string; rows: { label: string; values: (string | true)[] }[] }[] = [
  {
    group: "Features",
    rows: [
      { label: "Animations Library", values: [true, true, true] },
      { label: `Access to ${brand.name} Editor`, values: [true, true, true] },
      { label: "Monthly exports", values: ["40", "100", "200"] },
      { label: "Max export resolution", values: ["1080p", "2K", "4K"] },
      { label: "Export in all frame rates", values: [true, true, true] },
      { label: "Export in all formats", values: [true, true, true] },
      { label: "Variants", values: ["25", "600", "Unlimited"] },
      { label: "Collections", values: ["3", "15", "Unlimited"] },
      { label: "Themes", values: ["2", "3", "All"] },
      { label: "Preview cooldown", values: ["15s", "10s", "5s"] },
      { label: "Sound Effects Included", values: [true, true, true] },
      { label: "Text Customizer", values: [true, true, true] },
      { label: "Transparent exports", values: [true, true, true] },
      { label: "Preview Limit", values: ["500", "Unlimited", "Unlimited"] },
      { label: "Quick Snap Limit", values: ["Unlimited", "Unlimited", "Unlimited"] },
      { label: "New animation drops", values: [true, true, true] },
      { label: "New features included", values: [true, true, true] },
      { label: "Max upload size", values: ["25 MB", "25 MB", "100 MB"] },
      { label: "Custom export settings", values: [true, true, true] },
      { label: "No watermark on your videos", values: [true, true, true] },
      { label: "Render Queues", values: ["Standard", "Faster", "Priority"] },
    ],
  },
  {
    group: "Account & help",
    rows: [
      { label: "Support", values: ["Priority support", "Priority support", "Priority support"] },
      { label: "Cancel anytime", values: [true, true, true] },
      { label: "Switch plans anytime", values: [true, true, true] },
      { label: "Keep downloads forever", values: [true, true, true] },
      { label: "Tutorial content", values: [true, true, true] },
    ],
  },
];

export function PricingPage({ inApp = false }: { inApp?: boolean }) {
  const [yearly, setYearly] = useState(true);
  const cols = "grid-cols-[1.2fr_1fr_1fr_1fr]";
  return (
    <InAppContext.Provider value={inApp}>
    <main>
      <section className="px-5 pb-10 pt-12">
        <div className="mx-auto max-w-[1135px]">
          <h1 className="font-display font-bold leading-tight" style={{ fontSize: "clamp(26px, 2.6vw, 34px)" }}>Ship better videos starting today</h1>
          <p className="mt-3 text-[16px] text-white/90">Join 50,000+ creators, generated over 1.5B views. Cancel anytime.</p>

          <div className="mt-8 inline-flex rounded-2xl p-1.5" style={{ background: "#101012" }} role="group" aria-label="Billing period">
            <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)} className={`rounded-xl px-5 py-2 text-[15px] font-medium ${!yearly ? "bg-[#1d1d22] text-white" : "text-white/60"}`}>Monthly</button>
            <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)} className={`flex items-center gap-2 rounded-xl px-5 py-2 text-[15px] font-medium ${yearly ? "bg-[#1d1d22] text-white" : "text-white/60"}`}>
              Yearly <span className="rounded-md px-1.5 py-0.5 text-[12px] font-bold text-lime" style={{ background: "#1b2a08" }}>23% OFF</span>
            </button>
          </div>

          <div className="mt-12 grid items-stretch gap-[34px] lg:grid-cols-3">
            {plans.map((p) => <PlanCard key={p.key} p={p} yearly={yearly} />)}
          </div>
        </div>
      </section>

      {/* ---------- compare plans ---------- */}
      <section className="px-3 pb-16">
        <div className="mx-auto max-w-[1200px] rounded-[32px] px-5 pb-10 max-[1000px]:overflow-x-auto md:px-8" style={{ background: "#0b0b0b" }}>
          <div style={{ minWidth: 760 }}>
            <div className={`sticky top-16 z-10 grid items-end gap-x-6 pb-5 pt-8 ${cols}`} style={{ background: "#0b0b0b", borderBottom: "1px solid #1c1c1c" }}>
              <h2 className="font-display text-[34px] font-bold leading-tight">Compare<br />plans</h2>
              {plans.map((p) => (
                <div key={p.key} className="text-center">
                  <p className="font-display text-[24px] font-bold uppercase leading-none">{p.name}</p>
                  <p className="mt-2 font-display text-[22px] font-semibold">
                    ${yearly ? p.yearly[0] : p.monthly}{yearly && <sup className="ml-1 text-[11px] text-white/60">{p.yearly[1]}</sup>}
                  </p>
                  <p className="mt-1 text-[11px] text-white/50">per month + tax, billed {yearly ? "annually" : "monthly"}</p>
                  <PlanLink className="mt-3 flex h-10 items-center justify-center rounded-[10px] text-[15px] font-semibold" style={threeD(p.colors)}>{p.compareCta}</PlanLink>
                </div>
              ))}
            </div>

            {compare.map((g) => (
              <div key={g.group} className="mt-6">
                <h3 className="flex items-center gap-3 py-4 text-[18px] font-bold">
                  <svg viewBox="0 0 10 8" className="h-2 w-2.5" fill="currentColor" aria-hidden="true"><path d="M0 0h10L5 8z" /></svg>
                  {g.group}
                </h3>
                {g.rows.map((r) => (
                  <div key={r.label} className={`grid gap-x-6 text-[14px] ${cols}`}>
                    <div className="border-b py-[11px] font-semibold" style={{ borderColor: "#1f1f1f" }}>{r.label}</div>
                    {r.values.map((v, i) => (
                      <div key={i} className="flex items-center justify-center border-b py-[11px] text-center" style={{ borderColor: "#1f1f1f" }}>
                        {v === true ? <Check className="h-4 w-4" /> : v}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </main>
    </InAppContext.Provider>
  );
}