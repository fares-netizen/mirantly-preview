// src/content/mirantlyCopy.js
// Copy-only module. No imports here. Icons are strings (resolved in UI file).

export const Copy = {
  client: {
    hero: {
      kicker: "The Immigration Operating System.",
      headline: "We turn 8,000+ pages of confusing rules into a clear, step-by-step plan.",
      subhead: "No guessing. No gambling. Just progress.",
      primary: "Start My Free Plan",
      secondary: "Watch How It Works (1 min)",
      overlays: ["✓ Gov-Data Backed", "✓ $0 to Start", "✓ AI Audit", "✓ Optional Experts"],
    },
    trust: {
      line: "Cited recommendations • Secure by design • Built for clarity and execution",
    },
    problem: {
      title: "You aren’t failing. The system is broken.",
      body:
        "Moving your life shouldn’t feel like rolling dice with your future. Government websites read like legal textbooks, lawyers can charge thousands before they even assess you, and forums are full of outdated guesses. One missing signature. One wrong date format. One outdated step. That’s all it takes to lose months and start over.",
      stats: [
        { label: "Time wasted", value: "40+ hrs" },
        { label: "Small mistakes", value: "Big delays" },
        { label: "Rules to navigate", value: "8,000+ pages" },
        { label: "Confidence", value: "Low" },
      ],
      notice: {
        title: "Rejection Notice (Example)",
        lines: [
          { left: "STATUS", right: "REJECTED", tone: "bad" },
          { left: "Ref", right: "#89921", tone: "warn" },
          { left: "Reason", right: "Date format inconsistent", tone: "warn" },
        ],
        caption: "They weren’t ineligible — they just didn’t know the exact execution rules.",
      },
    },
    shift: {
      title: "The shift: from generic advice → precision execution.",
      body:
        "Immigration used to be a service you buy. Now it’s a system you operate. The winners use software to execute with precision — then bring in experts only for the parts that need human judgment.",
      calloutTitle: "💡 The new rule",
      callout: "Data-driven execution > expensive guesswork.",
    },
    benefits: {
      eyebrow: "THE BENEFITS",
      title: "What you get with Mirantly.",
      items: [
        {
          icon: "Sparkles",
          title: "Radical clarity",
          desc: "Every recommendation is sourced and verifiable. No vibes. No outdated blogs.",
        },
        {
          icon: "LayoutDashboard",
          title: "Execution engine",
          desc: "MoveJourney™ turns your route into a live roadmap: what’s next, when, cost, and what unlocks after.",
        },
        {
          icon: "Zap",
          title: "Error prevention",
          desc: "AI audits documents before submission: missing fields, illegible scans, inconsistent info, wrong formats.",
        },
      ],
      visual: {
        title: "Document Audit (Example)",
        lines: [
          { left: "Document", right: "Bank_Statement.pdf", tone: "warn" },
          { left: "⚠️ Date missing", right: "Page 2", tone: "warn" },
          { left: "⚠️ Scan quality", right: "Low contrast", tone: "warn" },
          { left: "Action", right: "Fix now", tone: "good" },
        ],
      },
    },
    solution: {
      title: "One app. Total control.",
      sub: "Stop guessing. Start executing.",
    },
    engine: {
      title: "The Mirantly Tri-Core System™",
      sub: "Not a checklist. An operating system.",
      cores: [
        {
          title: "🧭 Core 1: Eligibility + route engine",
          desc: "We match your profile to route criteria with traceable references and confidence signals.",
        },
        {
          title: "📅 Core 2: MoveJourney™ protocol",
          desc: "Rules become tasks with timelines, costs, links, and dependencies. You always know the next best step.",
        },
        {
          title: "🔍 Core 3: Pre-submission audit",
          desc: "We flag avoidable errors before the government sees them: dates, signatures, missing pages, inconsistent details.",
        },
      ],
      auditVisual: {
        title: "Pre-Submission Audit (Example)",
        lines: [
          { left: "Form", right: "IMM5710", tone: "warn" },
          { left: "✓ Fields", right: "Completed", tone: "good" },
          { left: "⚠️ Date format", right: "Use YYYY-MM-DD", tone: "warn" },
          { left: "❌ Initials", right: "Missing", tone: "bad" },
        ],
      },
    },
    proof: {
      title: "Real people. Real progress.",
      stats: ["✓ Cited guidance", "✓ AI checks", "✓ Optional experts", "✓ Built for global expansion"],
      quotes: [
        {
          name: "Adebayo L.",
          role: "Nigeria → Canada",
          quote: "In minutes I knew my best route and what to do next. I finally feel in control.",
        },
        {
          name: "Priya K.",
          role: "India → Canada",
          quote: "The scanner caught a missing signature. That alone saved weeks.",
        },
        {
          name: "Sarah J.",
          role: "Licensed consultant",
          quote: "People coming from Mirantly are better prepared than most walk-ins. It saves time.",
        },
      ],
    },
    how: {
      title: "How it works",
      sub: "Four steps. Total clarity.",
      steps: [
        { title: "Eligibility check", desc: "Answer a few questions and see ranked routes with reasoning." },
        { title: "Generate a plan", desc: "Get a MoveJourney™ timeline with tasks, docs, costs, and links." },
        { title: "Audit documents", desc: "Upload files and catch avoidable errors before submission." },
        { title: "Optional expert review", desc: "Use experts only when you want targeted judgment." },
      ],
    },
    wedge: {
      title: "Canada is the wedge. The world is the market.",
      sub:
        "We’re not building a Canada-only app. We’re building the global operating system for mobility — country packs on the same engine.",
      why: [
        "High demand + repeatable patterns",
        "Digital-first systems (structured requirements)",
        "Clearer rulesets (easier to operationalize)",
        "English-first wedge (faster launch)",
        "Compounding templates + marketplace",
      ],
      roadmap: [
        { flag: "🇨🇦", name: "Canada", status: "NOW", note: "Active wedge" },
        { flag: "🇬🇧", name: "UK", status: "Q2 2026", note: "Next pack" },
        { flag: "🇺🇸", name: "USA", status: "Q4 2026", note: "Planned" },
        { flag: "🌎", name: "LatAm", status: "2027", note: "Expansion" },
        { flag: "🌍", name: "Africa", status: "2027–2028", note: "Expansion" },
      ],
      calloutTitle: "💡 The compounding effect",
      callout: "Each new country pack makes the next faster: richer templates, smarter retrieval, stronger network.",
      quote: "Global mobility should be dignified, transparent, and accessible.",
    },
    experts: {
      title: "Experts are optional — but powerful.",
      sub: "Bring in human judgment only when needed.",
      problem: [
        "You don’t know what’s truly required",
        "You’re not sure if your docs are “good enough”",
        "You want peace of mind before submission",
      ],
      gets: [
        { title: "Targeted reviews", desc: "30/60-min sessions focused on what matters most." },
        { title: "Verified experts", desc: "Credentials + reputation visible up front." },
        { title: "Clean context", desc: "Your journey + documents arrive organized." },
      ],
      joinSteps: ["Pick a session type", "Share specific documents", "Get clear corrections", "Continue your plan"],
      cta: "Browse verified experts →",
      expertQuote: "The session told me exactly what to fix — no fluff.",
      expertName: "User",
      expertRole: "Client",
    },
    expertsCompare: {
      title: "Why Mirantly is different",
      left: "Typical experience",
      right: "Mirantly",
      rows: [
        ["Generic advice", "Task-level execution"],
        ["Forum confusion", "Cited recommendations"],
        ["Catch errors after submission", "Pre-submission audit"],
        ["Expensive retainers", "Pay only when needed"],
      ],
      bottom: "Mirantly is built to reduce uncertainty and increase completion.",
    },
    compare: {
      title: "Three ways to move",
      question: "Want someone to do it for you? Hire a lawyer. Want to gamble? DIY. Want a system? Use Mirantly.",
      cards: [
        {
          title: "Lawyer route",
          promise: "We handle everything.",
          reality: ["High upfront cost", "You still collect docs", "You don’t learn your route"],
          who: "Complex cases or people who want zero involvement.",
        },
        {
          title: "DIY / forums",
          promise: "Free advice online.",
          reality: ["Conflicting info", "Outdated rules", "High mistake risk"],
          who: "People with time and high risk tolerance.",
        },
        {
          title: "Mirantly",
          promise: "Clarity + execution.",
          reality: ["Free eligibility", "Live roadmap", "AI checks", "Experts optional"],
          who: "People who want precision without the price tag.",
        },
      ],
    },
    journey: {
      title: "Built for global mobility.",
      body: "Same engine. Different country pack. Your profile + docs carry forward — no starting over.",
      chips: ["Destination packs", "Portable profile", "Localized checklists", "Partner ecosystem"],
    },
    cta: {
      title: "Start with clarity.",
      body: "No credit card. No pressure. Just a better way to move.",
      primary: "Start My Free Plan →",
      secondary: "Join the Waitlist",
      badges: ["🔒 Encrypted", "✓ Permissioned sharing", "✓ Privacy-first", "✓ Built for trust"],
    },
    faq: {
      title: "FAQ",
      items: [
        {
          q: "Is this legal advice?",
          a: "No. Mirantly provides information and self-help tools. For complex cases, we connect you to licensed experts.",
        },
        { q: "Is my data safe?", a: "Yes. Encryption + permissioned sharing. We don’t share without consent." },
        { q: "Is it free?", a: "Core flow can be free. Paid features can include advanced audits or expert sessions." },
        { q: "What if rules change?", a: "Plans can update — your tasks refresh when requirements change." },
      ],
    },
    investors: {
      title: "Investors",
      sub: "We’re building the operating system for mobility — software-first with a marketplace layer.",
      bullets: ["Wedge: Canada → UK → US", "Model: freemium + marketplace", "Moat: workflows + data + network effects"],
      ctas: [
        { label: "Email investors@mirantly.com", icon: "Mail" },
        { label: "Request deck", icon: "ArrowRight" },
        { label: "Book a call", icon: "ArrowRight" },
      ],
      note: "This is a landing-page preview. The dedicated investor page should hold metrics, projections, and comps.",
    },
    footer: {
      title: "Built by immigrants, for immigrants.",
      quote:
        "Moving borders shouldn’t be chaos. We’re building a world where your birthplace doesn’t determine your destiny — and your journey is clear, verifiable, and human.",
      sig: "— Mirantly",
    },
  },

  // ---------------- AGENT TAB COPY (optimized) ----------------
  agent: {
    hero: {
      kicker: "For Licensed Experts",
      headline: "Pre-screened clients. Clean files. Faster reviews.",
      subhead:
        "Mirantly standardizes intake and pre-audits documents so you can focus on judgment — not chasing PDFs and fixing avoidable errors.",
      primary: "Apply for Verification",
      secondary: "See partner workflow",
      overlays: ["✓ Warm lead flow", "✓ Structured intake", "✓ Escrow payouts", "✓ Reputation flywheel"],
    },
    trust: {
      line: "Built for experts • Structured submissions • Audit-friendly trails • Faster throughput",
    },
    problem: {
      title: "Your expertise is valuable. Your intake is the bottleneck.",
      body:
        "Most time gets burned on admin: unstructured chats, missing pages, unclear scope, and clients who aren’t eligible yet. Mirantly cleans the input so your output becomes faster, more consistent, and more defensible.",
      stats: [
        { label: "Admin time", value: "8–15 hrs/wk" },
        { label: "Unqualified leads", value: "40–60%" },
        { label: "Rework loops", value: "2–4 cycles" },
        { label: "Ad spend", value: "$2K–$5K/mo" },
      ],
      notice: {
        title: "Messy Intake (Example)",
        lines: [
          { left: "Client message", right: "“Is this enough?”", tone: "warn" },
          { left: "Files", right: "13 screenshots", tone: "bad" },
          { left: "Missing", right: "Dates / signatures", tone: "bad" },
        ],
        caption: "You shouldn’t reconstruct a case just to review it.",
      },
    },
    shift: {
      title: "The shift: software-led execution + targeted expert judgment.",
      body:
        "Clients want speed and clarity. The winning model is: software handles structure + checks, experts handle judgment + strategy. Mirantly gives you cleaner cases and predictable delivery.",
      calloutTitle: "💡 Expert advantage",
      callout: "Structured intake → pre-audit → clear scope → faster reviews → better outcomes → higher ratings.",
    },
    benefits: {
      eyebrow: "BENEFITS FOR EXPERTS",
      title: "A partner workflow that respects your time.",
      items: [
        { icon: "Users", title: "Warm leads, pre-screened", desc: "Clients arrive with eligibility context and clear scope." },
        { icon: "LayoutDashboard", title: "Vault + checklist mapping", desc: "Every upload is mapped to a requirement, not a random file." },
        { icon: "Zap", title: "Pre-audited docs", desc: "We flag common errors before you ever open the file." },
      ],
      visual: {
        title: "Partner Review Snapshot",
        lines: [
          { left: "Readiness", right: "Pre-screened", tone: "good" },
          { left: "Checklist coverage", right: "92%", tone: "good" },
          { left: "AI warnings", right: "2", tone: "warn" },
          { left: "Outcome", right: "Approve / Request fix", tone: "good" },
        ],
      },
    },
    solution: { title: "An operating system for your practice.", sub: "Less admin. More judgment. Better outcomes." },
    engine: {
      title: "What we standardize for you",
      sub: "Three parts: clean intake, pre-audit, and trust rails.",
      cores: [
        { title: "📥 Structured intake", desc: "Scoped requests (review, milestone approval, strategy) + checklist mapping." },
        { title: "🔍 Pre-submission audit", desc: "Flags missing pages, inconsistent dates, scan quality, format errors." },
        { title: "💸 Escrow + payouts", desc: "Paid upfront. Clear receipts. Release after completion." },
      ],
      auditVisual: {
        title: "Audit Trail (Example)",
        lines: [
          { left: "Request type", right: "Doc review (30m)", tone: "good" },
          { left: "AI flags", right: "2 items", tone: "warn" },
          { left: "Decision", right: "Approve / Fix", tone: "good" },
          { left: "Payout", right: "Auto-release", tone: "good" },
        ],
      },
    },
    proof: {
      title: "Why experts join Mirantly",
      stats: ["✓ Less admin", "✓ Cleaner files", "✓ Faster delivery", "✓ Ratings compound visibility"],
      quotes: [
        { name: "Michael T.", role: "Licensed consultant", quote: "Clients arrive prepared. My time goes to judgment, not file cleanup." },
        { name: "Elena R.", role: "Immigration lawyer", quote: "Cleaner intake means more defensible feedback and better client experience." },
        { name: "Kofi A.", role: "Case reviewer", quote: "Pre-audit reduces back-and-forth. Reviews are faster and clients are happier." },
      ],
    },
    how: {
      title: "How partnering works",
      sub: "Simple workflow. Predictable delivery.",
      steps: [
        { title: "Verify credentials", desc: "We verify license and specialties." },
        { title: "Set rates + availability", desc: "Choose session types and weekly slots." },
        { title: "Accept structured requests", desc: "Clients arrive pre-screened with organized documents." },
        { title: "Deliver + get paid", desc: "Feedback, milestone decisions, escrow payout." },
      ],
    },
    wedge: {
      title: "Global demand, same workflow.",
      sub: "As Mirantly expands, your specialization expands—without rebuilding your process.",
      why: ["Canada wedge → structured volume", "Reusable workflow across countries", "Reputation flywheel scales"],
      roadmap: [
        { flag: "🇨🇦", name: "Canada", status: "NOW", note: "High-volume wedge" },
        { flag: "🇬🇧", name: "UK", status: "Q2 2026", note: "Next demand" },
        { flag: "🇺🇸", name: "USA", status: "Q4 2026", note: "High-value segments" },
      ],
      calloutTitle: "💡 Reputation flywheel",
      callout: "Prepared clients → faster reviews → higher ratings → more visibility → more revenue.",
      quote: "Scale quality, not chaos.",
    },
    experts: {
      title: "Tools that make your expertise scalable",
      sub: "Templates, vault context, and structured decision points.",
      problem: ["DM chaos", "Unclear scope", "Repetitive questions"],
      gets: [
        { title: "Structured deliverables", desc: "Every request has a clear expected outcome." },
        { title: "Audit trail", desc: "Defensible decisions and record of what was reviewed." },
        { title: "Visibility engine", desc: "Ratings + specialization improve ranking over time." },
      ],
      joinSteps: ["Apply", "Verify", "Set rates", "Accept requests", "Deliver + earn"],
      cta: "Apply for verification →",
      expertQuote: "Same hours, more impact — because clients show up ready.",
      expertName: "Verified partner",
      expertRole: "Expert",
    },
    expertsCompare: {
      title: "Traditional practice vs Mirantly partner",
      left: "Traditional",
      right: "Mirantly",
      rows: [
        ["Cold acquisition + ads", "Warm leads delivered"],
        ["Messy inbox + drives", "Vault + checklist mapping"],
        ["Lots of admin", "Pre-audit + templates"],
        ["Invoice chasing", "Escrow + payout rails"],
      ],
      bottom: "Less overhead. Better delivery.",
    },
    compare: {
      title: "Three ways to grow",
      question: "If you want to scale without sacrificing quality, you need structured intake — not more noise.",
      cards: [
        { title: "Traditional consulting", promise: "High-touch delivery", reality: ["Admin heavy", "Slow loops"], who: "Established firms absorbing overhead." },
        { title: "Lead marketplaces", promise: "Get listed", reality: ["Price competition", "Unqualified volume"], who: "Volume-first operators." },
        { title: "Mirantly", promise: "Structured, software-led", reality: ["Prepared clients", "Pre-audit", "Payout rails"], who: "Quality + speed specialists." },
      ],
    },
    journey: {
      title: "Serve new regions without rebuilding.",
      body: "Same workflow; new country packs. Expand your reach with minimal friction.",
      chips: ["Regional specialization", "Portable workflow", "Partner referrals", "Performance insights"],
    },
    cta: {
      title: "Join as a verified partner",
      body: "Get clean intake, warm demand, and tools that let your expertise scale.",
      primary: "Apply for Verification →",
      secondary: "View partner model",
      badges: ["✓ License verification", "✓ Escrow payouts", "✓ Ratings", "✓ Zero ad spend"],
    },
    faq: {
      title: "Partner FAQ",
      items: [
        { q: "Do I have to accept every request?", a: "No. Accept/decline based on capacity and fit." },
        { q: "Can I set my own rates?", a: "Yes. Choose session types, prices, and availability." },
        { q: "How do payouts work?", a: "Clients pay upfront; escrow releases after completion (minus fee)." },
      ],
    },

    // Agent gets its own “Investor-style” section but not identical to client.
    investors: {
      title: "Partner economics (for experts)",
      sub: "A model designed for predictable, high-signal work — not admin chaos.",
      bullets: ["You set rates", "Lower overhead delivery", "Visibility compounds with ratings"],
      ctas: [
        { label: "Apply for verification", icon: "ArrowRight" },
        { label: "Download partner one-pager", icon: "Mail" },
      ],
      note: "This section is a placeholder for a dedicated Partner page later.",
    },

    footer: {
      title: "Built to help great experts scale.",
      quote: "We standardize intake and reduce back-and-forth — so you focus on judgment and outcomes.",
      sig: "— Mirantly",
    },
  },

  // ---------------- PARTNERS TAB COPY ----------------
  partners: {
    hero: {
      kicker: "For Partners",
      headline: "Turn immigration complexity into a guided journey your users can finish.",
      subhead:
        "Reduce drop-offs, standardize steps, and improve outcomes with Destination Packs + workflow analytics.",
      primary: "Request a Partner Demo",
      secondary: "Explore Destination Packs",
      overlays: ["✓ Co-branded", "✓ Analytics", "✓ Global-ready", "✓ Compliance-first"],
    },
    trust: { line: "Built for ecosystems: schools, employers, fintech, communities • Measurable outcomes" },
    problem: {
      title: "Users don’t fail — your journey is unstructured.",
      body:
        "Most programs lose people at the same points: unclear requirements, confusing document rules, and anxiety-driven delays. Mirantly turns complexity into structured steps your users can actually complete.",
      stats: [
        { label: "Drop-off risk", value: "High" },
        { label: "Bottlenecks", value: "Repeated" },
        { label: "Support tickets", value: "Expensive" },
        { label: "Outcomes", value: "Untracked" },
      ],
      notice: {
        title: "Common bottleneck (Example)",
        lines: [
          { left: "Step", right: "Proof of funds", tone: "warn" },
          { left: "Issue", right: "Requirements unclear", tone: "bad" },
          { left: "Result", right: "User drops off", tone: "bad" },
        ],
        caption: "Structured requirements reduce confusion and increase completion.",
      },
    },
    shift: {
      title: "The shift: from static pages → guided completion.",
      body: "A destination pack is a workflow: tasks, checklists, milestones, and measurable bottlenecks.",
      calloutTitle: "💡 Partner advantage",
      callout: "Guided steps + analytics → fewer drop-offs → better outcomes.",
    },
    benefits: {
      eyebrow: "PARTNER BENEFITS",
      title: "Ship journeys your users finish.",
      items: [
        { icon: "LayoutDashboard", title: "Destination packs", desc: "Country-specific workflows on one engine." },
        { icon: "Globe", title: "Global expansion", desc: "Launch new regions without rewriting everything." },
        { icon: "BadgeCheck", title: "Compliance-first", desc: "Structured guidance with permissioned expert layers." },
      ],
      visual: {
        title: "Cohort Snapshot (Example)",
        lines: [
          { left: "Completion", right: "+21%", tone: "good" },
          { left: "Bottleneck", right: "Funds upload", tone: "warn" },
          { left: "Fix", right: "Clearer requirements", tone: "good" },
          { left: "Outcome", right: "Reduced drop-offs", tone: "good" },
        ],
      },
    },
    solution: { title: "A journey layer you can embed.", sub: "Co-brand it. Measure it. Improve outcomes." },
    engine: {
      title: "Destination Pack architecture",
      sub: "Same engine, different rulesets.",
      cores: [
        { title: "🧱 Pack templates", desc: "Routes, checklists, milestones, and content blocks." },
        { title: "📈 Analytics", desc: "Drop-offs, cohorts, bottlenecks, and conversion." },
        { title: "🤝 Optional expert layer", desc: "Expose expert validation only when needed." },
      ],
      auditVisual: {
        title: "Analytics (Example)",
        lines: [
          { left: "Top bottleneck", right: "Funds upload", tone: "warn" },
          { left: "Fix", right: "Better checklist", tone: "good" },
          { left: "Completion", right: "+21%", tone: "good" },
        ],
      },
    },
    proof: {
      title: "Designed for measurable outcomes",
      stats: ["✓ Cohorts", "✓ Bottlenecks", "✓ Completion tracking", "✓ Global-ready packs"],
      quotes: [
        { name: "Program lead", role: "Education partner", quote: "Guided steps reduced support tickets and increased completion." },
        { name: "Employer", role: "Mobility team", quote: "We finally saw where applicants drop off and fixed it." },
        { name: "Community", role: "Diaspora org", quote: "People stopped relying on guesswork and started finishing." },
      ],
    },
    how: {
      title: "How a partner rollout works",
      sub: "Launch a pack, measure, iterate.",
      steps: [
        { title: "Define cohort", desc: "Who are we guiding and to where?" },
        { title: "Configure pack", desc: "Routes, checklists, milestones, copy blocks." },
        { title: "Launch + track", desc: "Measure drop-offs and bottlenecks." },
        { title: "Iterate", desc: "Improve completion with evidence." },
      ],
    },
    wedge: {
      title: "Global expansion without rebuilding.",
      sub: "Packs are modular. Add regions as you grow.",
      why: ["Reusable workflows", "Localized requirements", "Measurable improvement loops"],
      roadmap: [
        { flag: "🇨🇦", name: "Canada", status: "NOW", note: "Launch wedge" },
        { flag: "🇬🇧", name: "UK", status: "Q2 2026", note: "Next pack" },
        { flag: "🇺🇸", name: "USA", status: "Q4 2026", note: "Planned" },
      ],
      calloutTitle: "💡 Outcome loop",
      callout: "Measure → fix bottleneck → increase completion.",
      quote: "Mobility should be measurable, not mysterious.",
    },
    experts: {
      title: "Expert layer is optional",
      sub: "Keep self-serve by default; add experts at checkpoints.",
      problem: ["Too many support escalations", "Users need targeted validation"],
      gets: [
        { title: "Checkpoint reviews", desc: "Offer expert review only when it matters." },
        { title: "Trust layer", desc: "Verified experts and permissioned access." },
        { title: "Better completion", desc: "Reduce abandonment with targeted support." },
      ],
      joinSteps: ["Choose checkpoints", "Enable expert layer", "Track outcomes"],
      cta: "Request a partner demo →",
      expertQuote: "Optional experts improved confidence and reduced support load.",
      expertName: "Partner",
      expertRole: "Ops",
    },
    expertsCompare: {
      title: "Static info vs guided packs",
      left: "Static pages",
      right: "Mirantly packs",
      rows: [
        ["Untracked drop-offs", "Measured funnels"],
        ["Unclear requirements", "Checklist clarity"],
        ["Support-heavy", "Self-serve first"],
        ["Hard to expand", "Modular packs"],
      ],
      bottom: "Guided completion beats static information.",
    },
    compare: {
      title: "Ways partners handle mobility",
      question: "If outcomes matter, you need a guided workflow layer — not another PDF page.",
      cards: [
        { title: "Static resources", promise: "Provide information", reality: ["Drop-offs", "No measurement"], who: "Low-touch programs." },
        { title: "Support-heavy ops", promise: "Humans handle everything", reality: ["High cost", "Slow"], who: "Teams with large budgets." },
        { title: "Mirantly packs", promise: "Guided + measurable", reality: ["Completion tracking", "Lower support load"], who: "Outcome-focused partners." },
      ],
    },
    journey: {
      title: "Designed for ecosystems.",
      body: "Co-brand packs, measure completion, and expand globally.",
      chips: ["Co-branded journeys", "Cohorts", "Bottlenecks", "Completion"],
    },
    cta: {
      title: "Ready to ship guided mobility journeys?",
      body: "Let’s co-build a Destination Pack and improve outcomes for your users.",
      primary: "Request a Partner Demo →",
      secondary: "Download a one-pager",
      badges: ["✓ Co-branded", "✓ Analytics", "✓ Global-ready", "✓ Compliance-first"],
    },
    faq: {
      title: "Partner FAQ",
      items: [
        { q: "Is this API or white-label?", a: "Both are possible in a real build. This preview shows the UX + modular pack idea." },
        { q: "Can we measure outcomes?", a: "Yes — completion, bottlenecks, cohorts, conversion." },
        { q: "Can experts be optional?", a: "Yes — self-serve first, experts only at checkpoints." },
      ],
    },
    investors: {
      title: "Institutional partnerships",
      sub: "Let’s discuss rollout, analytics, and co-branded destination packs.",
      bullets: ["Co-branded journeys", "Outcome analytics", "Global expansion roadmap"],
      ctas: [
        { label: "Request a demo", icon: "ArrowRight" },
        { label: "Email partnerships@mirantly.com", icon: "Mail" },
      ],
      note: "This section can become a full Partner page later.",
    },
    footer: {
      title: "Built for partners who care about outcomes.",
      quote: "We turn complexity into guided steps your users can complete — with metrics you can improve.",
      sig: "— Mirantly",
    },
  },
};
