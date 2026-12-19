import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import ParticleCapsule from "../components/ParticleCapsule";

gsap.registerPlugin(ScrollTrigger);

const STORY_STEPS = [
  {
    id: "visit",
    code: "01",
    title: "Field Visit Voice & Chat",
    summary:
      "Speak or type call notes right outside the clinic. Your AI agent understands context, resolves Tier-A doctors, and checks visit recency automatically.",
    agentAction: "Autonomous Agent · Prioritizing Overdue Tier-A Visits",
    statusLabel: "OVERDUE TIER-A ALERT",
    statusTone: "amber",
    rows: [
      { key: "Doctor", val: "Dr. Rajesh Kulkarni · Cardiology (Indore Metro)" },
      { key: "Cadence", val: "Last visited 19 days ago · Priority follow-up queued" },
      { key: "Focus Brand", val: "Cardiovas-40 (Telmisartan 40mg)" },
    ],
  },
  {
    id: "rag",
    code: "02",
    title: "RAG Policy & Compliance Grounding",
    summary:
      "Before any sample or claim is logged, the agent consults your company SOPs and product monographs so every recommendation stays 100% compliant.",
    agentAction: "Knowledge Agent · Cross-Checking Company SOPs & Sample Caps",
    statusLabel: "VERIFIED · HIS-POL-2026",
    statusTone: "emerald",
    rows: [
      { key: "Sample Policy", val: "Max 4 free sample units per Tier-A specialist per call" },
      { key: "Compliance", val: "Batch/Lot number & expiry automatically validated" },
      { key: "Identity", val: "Hyper Info Soft Pharma AI · Zero hallucination" },
    ],
  },
  {
    id: "dcr",
    code: "03",
    title: "Auto-DCR & Follow-Up Orchestration",
    summary:
      "From one natural sentence, the agent prepares your complete Daily Call Report, deducts sample inventory, and schedules your next tour-plan visit for one-click approval.",
    agentAction: "Workflow Agent · Staging Call Report & Next Visit",
    statusLabel: "READY FOR APPROVAL",
    statusTone: "emerald",
    rows: [
      { key: "Call Report", val: "DCR-2026-1216 · Dr. Rajesh Kulkarni · 3× Cardiovas-40" },
      { key: "Batch Tracked", val: "Lot CV-884 · Exp 2027-09" },
      { key: "Next Visit", val: "Follow-up scheduled for +14 days in Indore Metro" },
    ],
  },
  {
    id: "tva",
    code: "04",
    title: "Territory Target Intelligence",
    summary:
      "The agent continuously monitors Target vs. Achievement across territories, spots gaps below threshold, and recommends high-impact doctor calls to close them.",
    agentAction: "Analytics Agent · Evaluating Monthly Territory Performance",
    statusLabel: "TVA GAP DETECTED · 78.0%",
    statusTone: "amber",
    rows: [
      { key: "Territory", val: "Indore Metro (IND-01)" },
      { key: "Achievement", val: "₹7,80,000 / ₹10,00,000 target (78.0% TVA)" },
      { key: "Recommendation", val: "22.0% gap — prioritize 3 overdue Tier-A cardiologists" },
    ],
  },
];

function PublicLandingPage() {
  const [capsuleReveal, setCapsuleReveal] = useState(0);
  const [heroScrollProgress, setHeroScrollProgress] = useState(0);
  const [backdropOpacity, setBackdropOpacity] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const heroRef = useRef(null);
  const workflowSectionRef = useRef(null);
  const storyContainerRef = useRef(null);
  const pinnedViewportRef = useRef(null);
  const stepRefs = useRef([]);

  useEffect(() => {
    document.documentElement.classList.add("dark");

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Hero scroll disintegration
    const heroTrigger = ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        setHeroScrollProgress(Math.min(1, self.progress * 1.6));
      },
    });

    // Scroll-revealed pharma backdrop (0 during hero -> 0.60 once scrolled past capsule)
    const backdropTrigger = ScrollTrigger.create({
      trigger: workflowSectionRef.current,
      start: "top 85%",
      end: "top 30%",
      scrub: true,
      onUpdate: (self) => {
        setBackdropOpacity(Number((self.progress * 0.6).toFixed(3)));
      },
    });

    // Pin right-hand viewport across 4-step scroll story on desktop
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (!storyContainerRef.current || !pinnedViewportRef.current) return;
      ScrollTrigger.create({
        trigger: storyContainerRef.current,
        start: "top 110px",
        end: "bottom bottom-=120px",
        pin: pinnedViewportRef.current,
        pinSpacing: false,
      });
    });

    // Track active step
    const stepTriggers = stepRefs.current.map((el, idx) => {
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActiveStep(idx),
        onEnterBack: () => setActiveStep(idx),
      });
    });

    return () => {
      heroTrigger.kill();
      backdropTrigger.kill();
      stepTriggers.forEach((t) => t?.kill());
      mm.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const jumpToStep = (idx) => {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const currentStep = STORY_STEPS[activeStep];
  const headingOpacity = Math.min(1, Math.max(0, (capsuleReveal - 0.12) / 0.65));

  return (
    <div className="min-h-screen bg-[#090A0D] text-[#F4F4F5] selection:bg-[#10B981]/25 selection:text-[#F4F4F5]">
      {/* Minimal Hairline Header */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#090A0D]/85 border-b border-[rgba(255,255,255,0.07)]">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3.5">
          <div
            style={{ opacity: headingOpacity }}
            className="flex items-center gap-2.5 shrink-0 transition-opacity duration-300"
          >
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span className="text-sm font-semibold tracking-[-0.02em] text-[#F4F4F5] whitespace-nowrap">
              AI Pharma CRM
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#A1A1AA]">
            <a href="#workflow" className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap">
              Workflow
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/login"
              className="px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
            >
              Sign In
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-3.5 py-1.5 text-xs font-semibold text-[#090A0D] hover:bg-[#34D399] transition-colors whitespace-nowrap"
            >
              Launch Workspace <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero: Full-Viewport 3D Two-Tone Particle Capsule */}
      <section
        ref={heroRef}
        className="relative flex h-screen w-full items-center justify-center overflow-hidden border-b border-[rgba(255,255,255,0.07)] px-6"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(16, 185, 129, 0.06) 0%, rgba(9, 10, 13, 0.96) 58%, #090A0D 100%)",
        }}
      >
        <ParticleCapsule
          scrollProgress={heroScrollProgress}
          onRevealProgress={setCapsuleReveal}
        />

        {/* Revealed Heading + Launch CTA */}
        <div
          style={{
            opacity: headingOpacity,
            transform: `translateY(${(1 - headingOpacity) * 14}px)`,
          }}
          className="relative z-10 flex flex-col items-center text-center pointer-events-none select-none transition-transform duration-150"
        >
          <span className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#10B981] tabular-nums">
            CLINICAL INTELLIGENCE
          </span>
          <h1 className="text-5xl sm:text-7xl font-semibold tracking-[-0.04em] leading-[1.03] text-[#F4F4F5]">
            AI PHARMA CRM
          </h1>
          <p className="mt-4 max-w-lg text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Agent-driven field reporting, Schedule &amp; RAG verification, and live territory TVA in one clinical workspace.
          </p>
          <div className="mt-8 flex items-center gap-3 pointer-events-auto">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-md bg-[#10B981] px-5 py-2.5 text-xs font-semibold text-[#090A0D] hover:bg-[#34D399] transition-colors"
            >
              Launch Workspace <ArrowRight size={14} />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-md border border-[rgba(255,255,255,0.12)] bg-[#111318] px-5 py-2.5 text-xs font-medium text-[#F4F4F5] hover:bg-[#181B22] transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Bottom Architectural Telemetry Bar */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 z-20 border-t border-[rgba(255,255,255,0.07)] bg-[#090A0D]/70">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3 font-mono text-[10px] text-[#A1A1AA] tabular-nums">
            <span>
              {capsuleReveal < 0.2
                ? "HOVER CAPSULE TO PART · SCROLL TO INSPECT PIPELINE ↓"
                : "SCROLL TO INSPECT PIPELINE ↓"}
            </span>
            <span className="hidden sm:inline">
              IND-01 · 48,500 PARTICLES ·{" "}
              <span className="text-[#10B981]">
                {capsuleReveal > 0.25 ? "DISINTEGRATING" : "ASSEMBLED"}
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Sticky Split-Screen 4-Step Scroll Story */}
      <section
        id="workflow"
        ref={workflowSectionRef}
        className="relative overflow-hidden border-b border-[rgba(255,255,255,0.07)]"
      >
        {/* Scroll-Revealed Grayscale Pharma Network Backdrop + Vignette + 1px Grid */}
        <div
          aria-hidden="true"
          style={{ opacity: backdropOpacity }}
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        >
          <img
            src="/images/pharma-network-bg.jpg"
            alt=""
            className="h-full w-full object-cover grayscale contrast-125"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, #090A0D 0%, rgba(9,10,13,0.45) 22%, rgba(9,10,13,0.45) 78%, #090A0D 100%), radial-gradient(circle at 70% 45%, rgba(16,185,129,0.14) 0%, rgba(9,10,13,0.75) 70%)",
            }}
          />
        </div>

        {/* Faint 1px Architectural Grid Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F4F4F5]">
                Four steps from clinic visit to territory sync.
              </h2>
              <p className="mt-2.5 max-w-xl text-sm text-[#A1A1AA]">
                Scroll or click any step along the path to see how your autonomous agent handles the entire field workflow.
              </p>
            </div>

            {/* Clickable Step Path */}
            <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums">
              {STORY_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  className={`px-2.5 py-1 rounded border transition-colors ${
                    activeStep === idx
                      ? "border-[#10B981] bg-[#181B22] text-[#10B981]"
                      : "border-[rgba(255,255,255,0.07)] bg-[#111318] text-[#A1A1AA] hover:text-[#F4F4F5]"
                  }`}
                >
                  {s.code}
                </button>
              ))}
            </div>
          </div>

          <div ref={storyContainerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Narrative Column */}
            <div className="lg:col-span-5 space-y-24 pb-12">
              {STORY_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={step.id}
                    ref={(el) => (stepRefs.current[idx] = el)}
                    onClick={() => jumpToStep(idx)}
                    className={`cursor-pointer pl-5 border-l transition-opacity duration-200 ${
                      isActive
                        ? "border-[#10B981] opacity-100"
                        : "border-[rgba(255,255,255,0.07)] opacity-45 hover:opacity-80"
                    }`}
                  >
                    <span className="font-mono text-xs text-[#10B981] tabular-nums">
                      {step.code}
                    </span>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                      {step.summary}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right Pinned Morphing Viewport */}
            <div className="lg:col-span-7 relative">
              <div
                ref={pinnedViewportRef}
                className="relative rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0D0F13]/65 backdrop-blur-md p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
              >
                <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                <div key={currentStep.id} className="transition-all duration-300">
                  {/* Editorial Header (no sparkles, no pill boxes) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[rgba(255,255,255,0.07)]">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                        {currentStep.code}
                      </span>
                      <h4 className="text-base font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                        {currentStep.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-wide">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          currentStep.statusTone === "amber"
                            ? "bg-[#F59E0B]"
                            : "bg-[#10B981]"
                        }`}
                      />
                      <span
                        className={
                          currentStep.statusTone === "amber"
                            ? "text-[#F59E0B]"
                            : "text-[#10B981]"
                        }
                      >
                        {currentStep.statusLabel}
                      </span>
                    </div>
                  </div>

                  {/* Quiet Agent Action Line (no inner box) */}
                  <p className="py-4 text-xs font-medium text-[#A1A1AA] border-b border-[rgba(255,255,255,0.07)]">
                    {currentStep.agentAction}
                  </p>

                  {/* Flat Hairline Ledger (no nested card) */}
                  <dl className="divide-y divide-[rgba(255,255,255,0.07)]">
                    {currentStep.rows.map((row) => (
                      <div
                        key={row.key}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 py-3.5 text-xs"
                      >
                        <dt className="font-mono text-[#A1A1AA]">{row.key}</dt>
                        <dd className="text-[#F4F4F5] font-medium sm:text-right">
                          {row.val}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="mx-auto max-w-7xl px-6 py-8 text-center">
        <p className="font-mono text-[11px] text-[#A1A1AA]">
          Built by Harshit Agr for HyperInfosoft ©
        </p>
      </footer>
    </div>
  );
}

export default PublicLandingPage;
