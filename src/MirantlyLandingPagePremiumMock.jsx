import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronDown,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  Mail,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";

import { Copy } from "./content/mirantlyCopy";

const SECTION_ORDER = [
  { id: "hero", label: "Hero" },
  { id: "trust", label: "Trust" },
  { id: "problem", label: "Problem" },
  { id: "shift", label: "Shift" },
  { id: "benefits", label: "Benefits" },
  { id: "solution", label: "Solution" },
  { id: "engine", label: "Core Engine" },
  { id: "proof", label: "Social Proof" },
  { id: "how", label: "How It Works" },
  { id: "wedge", label: "Wedge" },
  { id: "experts", label: "Experts" },
  { id: "expertsCompare", label: "Comparison A" },
  { id: "compare", label: "Comparison B" },
  { id: "journey", label: "Journey" },
  { id: "cta", label: "Final CTA" },
  { id: "faq", label: "FAQ" },
  { id: "investors", label: "Investors / Partners" },
  { id: "footer", label: "Footer" },
];

const TABS = [
  { key: "client", label: "Clients", icon: Users },
  { key: "agent", label: "Agents", icon: LifeBuoy },
  { key: "partners", label: "Partners", icon: Building2 },
];

const ICONS = {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronDown,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  Mail,
  Sparkles,
  Star,
  Users,
  Zap,
};

const THEME = {
  client: {
    glowTop: "from-emerald-400/12 via-emerald-400/0 to-transparent",
    badge: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
    activeNav: "bg-emerald-400/12 text-emerald-200",
    accentBtn: "border-emerald-400/30 bg-emerald-400/12 text-emerald-200 hover:bg-emerald-400/18",
    accentSoft: "border-emerald-400/20 bg-emerald-400/10",
    accentText: "text-emerald-200",
    dot: "bg-emerald-300",
  },
  agent: {
    glowTop: "from-cyan-400/12 via-cyan-400/0 to-transparent",
    badge: "border-cyan-400/20 bg-cyan-400/10 text-cyan-200",
    activeNav: "bg-cyan-400/12 text-cyan-200",
    accentBtn: "border-cyan-400/30 bg-cyan-400/12 text-cyan-200 hover:bg-cyan-400/18",
    accentSoft: "border-cyan-400/20 bg-cyan-400/10",
    accentText: "text-cyan-200",
    dot: "bg-cyan-300",
  },
  partners: {
    glowTop: "from-amber-400/12 via-amber-400/0 to-transparent",
    badge: "border-amber-400/20 bg-amber-400/10 text-amber-200",
    activeNav: "bg-amber-400/12 text-amber-200",
    accentBtn: "border-amber-400/30 bg-amber-400/12 text-amber-200 hover:bg-amber-400/18",
    accentSoft: "border-amber-400/20 bg-amber-400/10",
    accentText: "text-amber-200",
    dot: "bg-amber-300",
  },
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0]);

  useEffect(() => {
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      { threshold: [0.15, 0.25, 0.35, 0.5, 0.65] }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sectionIds]);

  return active;
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 92;
  window.scrollTo({ top: y, behavior: "smooth" });
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function Section({ id, eyebrow, title, subtitle, children, className, theme }) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-16", className)}>
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="mb-8">
          {eyebrow ? (
            <div className={cn("mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs", theme.badge)}>
              <Sparkles className={cn("h-4 w-4", theme.accentText)} />
              <span className="tracking-wide">{eyebrow}</span>
            </div>
          ) : null}
          {title ? (
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
          ) : null}
          {subtitle ? (
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">{subtitle}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="text-sm text-white/60">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
    </div>
  );
}

function MiniCard({ title, desc, icon }) {
  const Icon = typeof icon === "string" ? ICONS[icon] : icon;
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-start gap-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-2">
          {Icon ? <Icon className="h-5 w-5 text-white/85" /> : null}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{title}</div>
          {desc ? <div className="mt-1 text-sm leading-relaxed text-white/65">{desc}</div> : null}
        </div>
      </div>
    </div>
  );
}

function QuoteCard({ name, role, quote }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/6 to-white/3 p-6">
      <div className="flex items-center gap-1 text-white/80">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4" />
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-white/75">“{quote}”</p>
      <div className="mt-5">
        <div className="text-sm font-semibold text-white">{name}</div>
        <div className="text-xs text-white/60">{role}</div>
      </div>
    </div>
  );
}

function Step({ index, title, desc, theme }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-semibold",
        theme.accentSoft, theme.accentText
      )}>
        {index}
      </div>
      <div>
        <div className="text-sm font-semibold text-white">{title}</div>
        <div className="mt-1 text-sm leading-relaxed text-white/65">{desc}</div>
      </div>
    </div>
  );
}

function ComparisonTable({ leftTitle, rightTitle, rows }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <div className="grid grid-cols-2 border-b border-white/10">
        <div className="p-5 text-sm font-semibold text-white/80">{leftTitle}</div>
        <div className="p-5 text-sm font-semibold text-white/80">{rightTitle}</div>
      </div>
      <div className="divide-y divide-white/10">
        {rows.map((r, idx) => (
          <div key={idx} className="grid grid-cols-2">
            <div className="flex items-start gap-2 p-5 text-sm text-white/65">
              <div className="mt-2 h-2 w-2 rounded-full bg-white/20" />
              <span>{r[0]}</span>
            </div>
            <div className="flex items-start gap-2 p-5 text-sm text-white/80">
              <Check className="mt-1 h-4 w-4 text-white/80" />
              <span>{r[1]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualNotice({ title, lines, caption, theme }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/6 to-white/3 p-6">
      <div className={cn("absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl",
        theme.key === "client" ? "bg-emerald-400/15" : theme.key === "agent" ? "bg-cyan-400/15" : "bg-amber-400/15"
      )} />
      <div className={cn("absolute -left-20 -bottom-24 h-64 w-64 rounded-full blur-3xl",
        theme.key === "client" ? "bg-emerald-400/10" : theme.key === "agent" ? "bg-cyan-400/10" : "bg-amber-400/10"
      )} />
      <div className="relative">
        <div className="text-sm font-semibold text-white">{title}</div>
        <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-black/25 p-4">
          {lines.map((l, i) => (
            <div
              key={i}
              className={cn(
                "flex items-center justify-between text-xs",
                l.tone === "bad"
                  ? "text-rose-200"
                  : l.tone === "warn"
                  ? "text-amber-200"
                  : "text-emerald-200"
              )}
            >
              <span className="text-white/75">{l.left}</span>
              <span className="font-medium">{l.right}</span>
            </div>
          ))}
        </div>
        {caption ? <div className="mt-4 text-xs leading-relaxed text-white/60">{caption}</div> : null}
      </div>
    </div>
  );
}

function StickySectionNav({ activeId, theme }) {
  return (
    <div className="hidden lg:block">
      <div className="sticky top-24 rounded-3xl border border-white/10 bg-white/5 p-4">
        <div className="mb-3 text-xs font-semibold text-white/70">On this page</div>
        <div className="grid gap-1">
          {SECTION_ORDER.filter((s) => s.id !== "footer").map((s) => {
            const isActive = activeId === s.id;
            return (
              <button
                key={s.id}
                onClick={() => scrollToId(s.id)}
                className={cn(
                  "flex items-center justify-between rounded-2xl px-3 py-2 text-left text-xs transition",
                  isActive ? theme.activeNav : "text-white/65 hover:bg-white/6 hover:text-white/85"
                )}
              >
                <span>{s.label}</span>
                <ChevronDown className={cn("h-4 w-4 rotate-[-90deg] opacity-70", isActive ? "opacity-100" : "")} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon: Icon, label, theme }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition",
        active ? cn("border-white/10", theme.activeNav) : "border-white/10 bg-white/5 text-white/70 hover:bg-white/8 hover:text-white/85"
      )}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}

function Header({ tabKey, setTabKey }) {
  const theme = { ...THEME[tabKey], key: tabKey };
  const pill =
    tabKey === "client"
      ? "The Immigration Operating System"
      : tabKey === "agent"
      ? "Warm leads. Clean files. Faster reviews."
      : "Guided journeys for your users.";

  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <div className={cn("h-3 w-3 rounded-full", theme.dot)} />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Mirantly</div>
            <div className="text-xs text-white/55">{pill}</div>
          </div>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {TABS.map((t) => (
            <TabButton
              key={t.key}
              active={tabKey === t.key}
              onClick={() => setTabKey(t.key)}
              icon={t.icon}
              label={t.label}
              theme={theme}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollToId("cta")}
            className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10 md:inline-flex"
          >
            Get started
          </button>
          <button
            onClick={() => scrollToId("hero")}
            className={cn("inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition", theme.accentBtn)}
          >
            Jump to top
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-4 md:hidden">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <TabButton
              key={t.key}
              active={tabKey === t.key}
              onClick={() => setTabKey(t.key)}
              icon={t.icon}
              label={t.label}
              theme={theme}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-4 md:pb-3">
        <div className="flex flex-wrap gap-2">
          {SECTION_ORDER.slice(0, 7).map((s) => (
            <button
              key={s.id}
              onClick={() => scrollToId(s.id)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-white/70 hover:bg-white/8"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DashboardMock({ tabKey }) {
  const variants = {
    client: {
      title: "One app. Total control.",
      chips: ["Eligibility", "MoveJourney™", "AI Audit", "Experts"],
      top: [
        { label: "Welcome back", value: "Simeon" },
        { label: "Your Pathway", value: "Express Entry" },
        { label: "Eligibility", value: "85% match" },
      ],
      nextAction: { title: "Action Required", value: "Upload proof of funds (bank statement)" },
      audit: [
        { left: "Passport_Scan.pdf", right: "Verified", tone: "good" },
        { left: "Bank_Statement.pdf", right: "Date missing", tone: "warn" },
        { left: "Employment_Letter.pdf", right: "Scanning…", tone: "warn" },
      ],
    },
    agent: {
      title: "Partner Dashboard",
      chips: ["Warm Leads", "Vault", "Reviews", "Payouts"],
      top: [
        { label: "New requests", value: "6" },
        { label: "Preparedness", value: "Starts at 80%" },
        { label: "Avg rating", value: "4.9★" },
      ],
      nextAction: { title: "Next Review", value: "Form — date format mismatch" },
      audit: [
        { left: "Client status", right: "Pre-screened", tone: "good" },
        { left: "Vault", right: "Organized", tone: "good" },
        { left: "Payment", right: "Escrow held", tone: "warn" },
      ],
    },
    partners: {
      title: "Partner Rollout",
      chips: ["Cohorts", "Bottlenecks", "Regions", "Completion"],
      top: [
        { label: "Active packs", value: "1" },
        { label: "Next pack", value: "UK" },
        { label: "Completion", value: "+21%" },
      ],
      nextAction: { title: "Top bottleneck", value: "Proof of funds upload → clarify checklist copy" },
      audit: [
        { left: "Guided steps", right: "Enabled", tone: "good" },
        { left: "Analytics", right: "Live", tone: "good" },
        { left: "Compliance", right: "Policy-first", tone: "warn" },
      ],
    },
  };

  const v = variants[tabKey];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/8 to-white/3 p-6">
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-white">{v.title}</div>
            <div className="mt-1 text-xs text-white/60">Visual placeholder — swap with real product shots later.</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70">
            Live status: <span className="text-emerald-200">On track</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {v.chips.map((c) => (
            <Pill key={c}>{c}</Pill>
          ))}
        </div>

        <div className="mt-6 grid gap-3">
          {v.top.map((it) => (
            <div key={it.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
              <div className="text-xs text-white/60">{it.label}</div>
              <div className="text-xs font-medium text-white/85">{it.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
          <div className="text-xs font-semibold text-white/80">📅 {v.nextAction.title}</div>
          <div className="mt-2 text-sm text-white/75">{v.nextAction.value}</div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 hover:bg-white/10">
              Open
            </button>
            <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 hover:bg-white/10">
              Later
            </button>
          </div>
        </div>

        <div className="mt-6">
          <div className="text-xs font-semibold text-white/80">AI Check</div>
          <div className="mt-3 grid gap-2">
            {v.audit.map((l, i) => (
              <div key={i} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-xs">
                <span className="text-white/75">{l.left}</span>
                <span className={cn("font-medium", l.tone === "good" ? "text-emerald-200" : l.tone === "warn" ? "text-amber-200" : "text-rose-200")}>
                  {l.right}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Steps" value="47" />
          <Stat label="Done" value="12" />
          <Stat label="Warnings" value="2" />
          <Stat label="Next" value="5" />
        </div>
      </div>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5">
      <button onClick={() => setOpen((s) => !s)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
        <div className="text-sm font-semibold text-white">{q}</div>
        <ChevronDown className={cn("h-4 w-4 text-white/70 transition", open ? "rotate-180" : "")} />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-sm leading-relaxed text-white/70">{a}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function InvestorsSection({ tabKey, c, theme }) {
  // different design per tab (client vs agent vs partners)
  const bg =
    tabKey === "client"
      ? "bg-gradient-to-b from-white/8 to-white/3"
      : tabKey === "agent"
      ? "bg-gradient-to-b from-cyan-400/10 to-white/3"
      : "bg-gradient-to-b from-amber-400/10 to-white/3";

  return (
    <div className={cn("grid gap-6 rounded-3xl border border-white/10 p-6 lg:grid-cols-[1fr_auto] lg:items-center", bg)}>
      <div>
        <div className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs", theme.badge)}>
          <Sparkles className="h-4 w-4" />
          <span>{tabKey === "client" ? "INVESTORS" : tabKey === "agent" ? "PARTNER ECONOMICS" : "INSTITUTIONAL"}</span>
        </div>

        <div className="mt-4 text-xl font-semibold text-white">{c.investors.title}</div>
        <div className="mt-2 text-sm text-white/70">{c.investors.sub}</div>

        <div className="mt-4 flex flex-wrap gap-2">
          {c.investors.bullets.map((b) => (
            <Pill key={b}>{b}</Pill>
          ))}
        </div>

        {c.investors.note ? <div className="mt-4 text-sm text-white/65">{c.investors.note}</div> : null}
      </div>

      <div className="flex flex-col gap-3">
        {c.investors.ctas.map((btn) => {
          const Icon = typeof btn.icon === "string" ? ICONS[btn.icon] : btn.icon;
          return (
            <button
              key={btn.label}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition",
                tabKey === "client"
                  ? "border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                  : cn("border-white/10 bg-black/20 text-white/85 hover:bg-black/30")
              )}
            >
              {Icon ? <Icon className="h-4 w-4" /> : null}
              {btn.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function MirantlyLandingPagePremiumMock() {
  const [tabKey, setTabKey] = useState("client");
  const theme = { ...THEME[tabKey], key: tabKey };

  const sectionIds = useMemo(() => SECTION_ORDER.map((s) => s.id), []);
  const activeSection = useActiveSection(sectionIds);

  const c = Copy[tabKey]; // ✅ now Copy comes from mirantlyCopy.js

  const firstPaint = useRef(true);
  useEffect(() => {
    if (firstPaint.current) {
      firstPaint.current = false;
      return;
    }
    scrollToId("hero");
  }, [tabKey]);

  // --- Agent/Partners get a slightly different hero layout (client stays the same look/feel)
  const heroLayout =
    tabKey === "client"
      ? "lg:grid-cols-[1.1fr_0.9fr]"
      : "lg:grid-cols-[0.9fr_1.1fr]"; // flipped weight for non-client

  return (
    <div className="min-h-screen bg-black text-white">
      <Header tabKey={tabKey} setTabKey={setTabKey} />

      <main className="relative">
        <div className={cn("absolute inset-x-0 top-0 -z-10 h-[700px] bg-gradient-to-b", theme.glowTop)} />

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 lg:grid-cols-[1fr_280px] lg:gap-10">
          <div>
            {/* HERO */}
            <section id="hero" className="scroll-mt-24 py-16">
              <div className={cn("grid gap-10 lg:items-center", heroLayout)}>
                <div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs", theme.badge)}
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{c.hero.kicker}</span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.05 }}
                    className={cn(
                      "mt-5 font-semibold tracking-tight text-white sm:text-5xl",
                      tabKey === "client" ? "text-3xl" : "text-4xl"
                    )}
                  >
                    {c.hero.headline}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.1 }}
                    className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg"
                  >
                    {c.hero.subhead}
                  </motion.p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button className={cn("inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition", theme.accentBtn)}>
                      {c.hero.primary}
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => scrollToId("how")}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10"
                    >
                      {c.hero.secondary}
                    </button>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {c.hero.overlays.map((o) => (
                      <Pill key={o}>{o}</Pill>
                    ))}
                  </div>

                  {/* Agent/Partners only: extra “strip” under hero */}
                  {tabKey !== "client" ? (
                    <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
                        <span className={cn("font-semibold", theme.accentText)}>
                          {tabKey === "agent" ? "Partner mode:" : "Institution mode:"}
                        </span>
                        <span>structured intake</span>
                        <span className="text-white/30">•</span>
                        <span>pre-audit</span>
                        <span className="text-white/30">•</span>
                        <span>clear outcomes</span>
                      </div>
                    </div>
                  ) : null}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                  className={cn(tabKey !== "client" ? "lg:order-first" : "")}
                >
                  <DashboardMock tabKey={tabKey} />
                </motion.div>
              </div>
            </section>

            {/* TRUST */}
            <Section id="trust" title="Trust Bar" subtitle={c.trust.line} className="pt-0" theme={theme}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MiniCard title="Secure by design" desc="Encryption + permissioned sharing." icon="Lock" />
                <MiniCard title="Gov-data backed" desc="Cited, verifiable recommendations." icon="BadgeCheck" />
                <MiniCard title="Execution engine" desc="MoveJourney™ tasks and timelines." icon="LayoutDashboard" />
                <MiniCard title="Global-ready" desc="Destination Pack architecture." icon="Globe" />
              </div>
            </Section>

            {/* PROBLEM */}
            <Section id="problem" title={c.problem.title} subtitle={c.problem.body} theme={theme}>
              <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {c.problem.stats.map((s) => (
                    <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                      <div className="text-xs text-white/60">{s.label}</div>
                      <div className="mt-2 text-lg font-semibold text-white">{s.value}</div>
                    </div>
                  ))}
                </div>
                <VisualNotice title={c.problem.notice.title} lines={c.problem.notice.lines} caption={c.problem.notice.caption} theme={theme} />
              </div>
            </Section>

            {/* SHIFT */}
            <Section id="shift" title={c.shift.title} subtitle={c.shift.body} theme={theme}>
              <div className={cn("rounded-3xl border p-6", theme.accentSoft)}>
                <div className={cn("text-sm font-semibold", theme.accentText)}>{c.shift.calloutTitle}</div>
                <div className="mt-2 text-sm leading-relaxed text-white/80">{c.shift.callout}</div>
              </div>
            </Section>

            {/* BENEFITS */}
            <Section id="benefits" eyebrow={c.benefits.eyebrow} title={c.benefits.title} subtitle="" theme={theme}>
              <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="grid gap-4">
                  {c.benefits.items.map((it) => (
                    <MiniCard key={it.title} title={it.title} desc={it.desc} icon={it.icon} />
                  ))}
                </div>
                <VisualNotice title={c.benefits.visual.title} lines={c.benefits.visual.lines} theme={theme} />
              </div>
            </Section>

            {/* SOLUTION */}
            <Section id="solution" title={c.solution.title} subtitle={c.solution.sub} theme={theme}>
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <LayoutDashboard className="h-5 w-5 text-white/80" />
                    What’s inside
                  </div>
                  <div className="mt-4 grid gap-3">
                    {["Eligibility + route clarity", "MoveJourney™ roadmap", "AI audits", "Optional expert layer"].map((m) => (
                      <div key={m} className="flex items-start gap-2 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                        <Check className="mt-0.5 h-4 w-4 text-white/80" />
                        <div className="text-sm text-white/75">{m}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/6 to-white/3 p-6">
                  <div className="text-sm font-semibold text-white">Why this feels different</div>
                  <div className="mt-2 text-sm text-white/65">
                    You always know what’s next — and you catch issues before they become delays.
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs text-white/60">Clarity</div>
                      <div className="mt-2 text-2xl font-semibold text-white">High</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs text-white/60">Avoidable errors</div>
                      <div className="mt-2 text-2xl font-semibold text-white">Low</div>
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* ENGINE */}
            <Section id="engine" title={c.engine.title} subtitle={c.engine.sub} theme={theme}>
              <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="grid gap-4">
                  {c.engine.cores.map((core) => (
                    <div key={core.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                      <div className="text-sm font-semibold text-white">{core.title}</div>
                      <div className="mt-2 text-sm leading-relaxed text-white/65">{core.desc}</div>
                    </div>
                  ))}
                </div>
                <VisualNotice title={c.engine.auditVisual.title} lines={c.engine.auditVisual.lines} theme={theme} />
              </div>
            </Section>

            {/* PROOF */}
            <Section id="proof" title={c.proof.title} subtitle="" theme={theme}>
              <div className="mb-6 flex flex-wrap gap-2">
                {c.proof.stats.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                {c.proof.quotes.map((q) => (
                  <QuoteCard key={q.name} name={q.name} role={q.role} quote={q.quote} />
                ))}
              </div>
            </Section>

            {/* HOW */}
            <Section id="how" title={c.how.title} subtitle={c.how.sub} theme={theme}>
              <div className="grid gap-4 lg:grid-cols-2">
                {c.how.steps.map((s, idx) => (
                  <Step key={s.title} index={idx + 1} title={s.title} desc={s.desc} theme={theme} />
                ))}
              </div>
            </Section>

            {/* WEDGE */}
            <Section id="wedge" title={c.wedge.title} subtitle={c.wedge.sub} theme={theme}>
              <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="text-sm font-semibold text-white">Why this approach works</div>
                  <div className="mt-4 grid gap-3">
                    {c.wedge.why.map((w) => (
                      <div key={w} className="flex items-start gap-2 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                        <Check className="mt-0.5 h-4 w-4 text-white/80" />
                        <div className="text-sm text-white/75">{w}</div>
                      </div>
                    ))}
                  </div>
                  <div className={cn("mt-6 rounded-2xl border p-4", theme.accentSoft)}>
                    <div className={cn("text-sm font-semibold", theme.accentText)}>{c.wedge.calloutTitle}</div>
                    <div className="mt-2 text-sm leading-relaxed text-white/80">{c.wedge.callout}</div>
                  </div>
                  <div className="mt-4 text-sm italic text-white/70">“{c.wedge.quote}”</div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/6 to-white/3 p-6">
                  <div className="text-sm font-semibold text-white">Timeline</div>
                  <div className="mt-4 grid gap-3">
                    {c.wedge.roadmap.map((r) => (
                      <div key={r.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="text-lg">{r.flag}</div>
                          <div>
                            <div className="text-sm font-semibold text-white">{r.name}</div>
                            <div className="text-xs text-white/60">{r.note}</div>
                          </div>
                        </div>
                        <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">{r.status}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* EXPERTS */}
            <Section id="experts" title={c.experts.title} subtitle={c.experts.sub} theme={theme}>
              <div className={cn("grid gap-6 lg:grid-cols-[1.05fr_0.95fr]",
                tabKey === "agent" ? "lg:grid-cols-[0.95fr_1.05fr]" : ""
              )}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="text-sm font-semibold text-white">
                    {tabKey === "agent" ? "Pain points we remove" : "Where people get stuck"}
                  </div>
                  <div className="mt-4 grid gap-3">
                    {c.experts.problem.map((p) => (
                      <div key={p} className="flex items-start gap-2 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                        <div className="mt-2 h-2 w-2 rounded-full bg-rose-300/70" />
                        <div className="text-sm text-white/75">{p}</div>
                      </div>
                    ))}
                  </div>

                  <div className={cn("mt-6 rounded-2xl border p-4", theme.accentSoft)}>
                    <div className={cn("text-sm font-semibold", theme.accentText)}>
                      {tabKey === "agent" ? "How to join" : "Quick steps"}
                    </div>
                    <div className="mt-3 grid gap-2">
                      {c.experts.joinSteps.map((s, i) => (
                        <div key={s} className="flex items-start gap-2 text-sm text-white/80">
                          <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-black/20 text-xs font-semibold text-white/90">
                            {i + 1}
                          </span>
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                    <button className={cn("mt-4 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition", theme.accentBtn)}>
                      {c.experts.cta}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/6 to-white/3 p-6">
                  <div className="text-sm font-semibold text-white">What you get</div>
                  <div className="mt-4 grid gap-3">
                    {c.experts.gets.map((g) => (
                      <div key={g.title} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                        <div className="text-sm font-semibold text-white">{g.title}</div>
                        <div className="mt-1 text-sm text-white/65">{g.desc}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-xs font-semibold text-white/80">Testimonial</div>
                    <div className="mt-2 text-sm text-white/70">“{c.experts.expertQuote}”</div>
                    <div className="mt-3 text-xs text-white/60">
                      — {c.experts.expertName}, {c.experts.expertRole}
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* EXPERTS COMPARE */}
            <Section id="expertsCompare" title={c.expertsCompare.title} subtitle={c.expertsCompare.bottom} theme={theme}>
              <ComparisonTable leftTitle={c.expertsCompare.left} rightTitle={c.expertsCompare.right} rows={c.expertsCompare.rows} />
            </Section>

            {/* COMPARE */}
            <Section id="compare" title={c.compare.title} subtitle={c.compare.question} theme={theme}>
              <div className="grid gap-4 lg:grid-cols-3">
                {c.compare.cards.map((card) => (
                  <div key={card.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <div className="text-sm font-semibold text-white">{card.title}</div>
                    <div className="mt-3 text-xs text-white/60">The promise</div>
                    <div className="mt-1 text-sm text-white/75">“{card.promise}”</div>
                    <div className="mt-4 text-xs text-white/60">The reality</div>
                    <div className="mt-2 grid gap-2">
                      {card.reality.map((r) => (
                        <div key={r} className="flex items-start gap-2 text-sm text-white/70">
                          <div className="mt-2 h-2 w-2 rounded-full bg-white/20" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 text-xs text-white/60">Who it’s for</div>
                    <div className="mt-1 text-sm text-white/70">{card.who}</div>
                  </div>
                ))}
              </div>
            </Section>

            {/* JOURNEY */}
            <Section id="journey" title={c.journey.title} subtitle={c.journey.body} theme={theme}>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="flex flex-wrap gap-2">
                  {c.journey.chips.map((ch) => (
                    <Pill key={ch}>{ch}</Pill>
                  ))}
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {["Canada → UK", "UK → US", "US → LatAm/Africa"].map((t) => (
                    <div key={t} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-sm font-semibold text-white">{t}</div>
                      <div className="mt-1 text-sm text-white/65">Profile + docs + timeline carry over.</div>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            {/* CTA */}
            <Section id="cta" title={c.cta.title} subtitle={c.cta.body} className="pb-10" theme={theme}>
              <div className={cn("grid gap-4 rounded-3xl border p-6 sm:grid-cols-[1fr_auto] sm:items-center", theme.accentSoft)}>
                <div>
                  <div className={cn("text-sm font-semibold", theme.accentText)}>Start now</div>
                  <div className="mt-2 text-sm leading-relaxed text-white/80">
                    Hook these CTAs to real flows later (eligibility, verification, demo, deck).
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.cta.badges.map((b) => (
                      <Pill key={b}>{b}</Pill>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className={cn("inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition", theme.accentBtn)}>
                    {c.cta.primary}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white/80 hover:bg-white/10">
                    {c.cta.secondary}
                  </button>
                </div>
              </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" title={c.faq.title} subtitle="" theme={theme}>
              <div className="grid gap-3">
                {c.faq.items.map((it) => (
                  <FAQItem key={it.q} q={it.q} a={it.a} />
                ))}
              </div>
            </Section>

            {/* INVESTORS / PARTNERS (different design per tab) */}
            <Section id="investors" title="" subtitle="" theme={theme}>
              <InvestorsSection tabKey={tabKey} c={c} theme={theme} />
            </Section>

            {/* FOOTER */}
            <section id="footer" className="scroll-mt-24 py-16">
              <div className="mx-auto w-full max-w-6xl px-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                  <div className="grid gap-8 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                          <div className={cn("h-3.5 w-3.5 rounded-full", theme.dot)} />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">Mirantly</div>
                          <div className="text-xs text-white/60">{c.footer.title}</div>
                        </div>
                      </div>

                      <div className="mt-4 text-sm leading-relaxed text-white/65">“{c.footer.quote}”</div>
                      <div className="mt-3 text-sm text-white/70">{c.footer.sig}</div>

                      <div className="mt-6 text-xs text-white/55">
                        Information-only guidance. Not legal advice. Always verify requirements with official sources or licensed professionals.
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-semibold text-white">Product</div>
                      <div className="mt-3 grid gap-2 text-sm text-white/65">
                        {["How It Works", "Benefits", "Engine", "Wedge", "FAQ"].map((l) => (
                          <button
                            key={l}
                            onClick={() =>
                              scrollToId(
                                l === "How It Works"
                                  ? "how"
                                  : l === "Benefits"
                                  ? "benefits"
                                  : l === "Engine"
                                  ? "engine"
                                  : l === "Wedge"
                                  ? "wedge"
                                  : "faq"
                              )
                            }
                            className="text-left hover:text-white"
                          >
                            {l}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-semibold text-white">Company</div>
                      <div className="mt-3 grid gap-2 text-sm text-white/65">
                        {["About", "Careers", "Press", "Contact"].map((l) => (
                          <button key={l} onClick={() => scrollToId("cta")} className="text-left hover:text-white">
                            {l}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
                    <div>© {new Date().getFullYear()} Mirantly. All rights reserved.</div>
                    <div className="flex flex-wrap gap-4">
                      {["⭐ Execution-first", "🔒 Privacy-first", "🌍 Global-ready"].map((s) => (
                        <span key={s} className="text-white/50">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <StickySectionNav activeId={activeSection} theme={theme} />
        </div>
      </main>

      <div className="pointer-events-none fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
        <AnimatePresence mode="wait">
          <motion.div
            key={tabKey}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto rounded-full border border-white/10 bg-black/70 px-3 py-2 text-xs text-white/70 backdrop-blur"
          >
            Viewing: <span className={cn("font-medium", theme.accentText)}>{TABS.find((t) => t.key === tabKey)?.label}</span>
            <span className="mx-2 text-white/35">•</span>
            Section: <span className="text-white/80">{SECTION_ORDER.find((s) => s.id === activeSection)?.label}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
