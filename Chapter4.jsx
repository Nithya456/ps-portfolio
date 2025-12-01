import React from "react";

const chips = [
  "Portfolio types",
  "PEAKS",
  "Master vs Targeted",
  "Organization",
  "Assessment portfolio",
  "Reflection (WSN)",
  "Platforms",
];

const chipStyles = {
  "Portfolio types": { wrapper: "border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900 shadow-sm hover:shadow-md", dot: "bg-blue-500" },
  "PEAKS": { wrapper: "border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-900 shadow-sm hover:shadow-md", dot: "bg-purple-500" },
  "Master vs Targeted": { wrapper: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 shadow-sm hover:shadow-md", dot: "bg-emerald-500" },
  "Organization": { wrapper: "border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 text-orange-900 shadow-sm hover:shadow-md", dot: "bg-orange-500" },
  "Assessment portfolio": { wrapper: "border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-900 shadow-sm hover:shadow-md", dot: "bg-cyan-500" },
  "Reflection (WSN)": { wrapper: "border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 text-pink-900 shadow-sm hover:shadow-md", dot: "bg-pink-500" },
  "Platforms": { wrapper: "border-indigo-300 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-900 shadow-sm hover:shadow-md", dot: "bg-indigo-500" },
};

function Chip({ label }) {
  const s = chipStyles[label] || { wrapper: "border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 shadow-sm hover:shadow-md", dot: "bg-gray-400" };
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition-all duration-300 hover:scale-105 cursor-default ${s.wrapper}`}>
      <span className={`h-2.5 w-2.5 rounded-full ${s.dot} animate-pulse`} />
      {label}
    </span>
  );
}

function SectionCard({ title, tone = "emerald", icon, children }) {
  const tones = {
    emerald: { wrap: "border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 shadow-lg hover:shadow-xl", title: "text-emerald-900", accent: "bg-emerald-500" },
    cyan: { wrap: "border-cyan-300 bg-gradient-to-br from-cyan-50 via-white to-cyan-50 shadow-lg hover:shadow-xl", title: "text-cyan-900", accent: "bg-cyan-500" },
    amber: { wrap: "border-amber-300 bg-gradient-to-br from-amber-50 via-white to-amber-50 shadow-lg hover:shadow-xl", title: "text-amber-900", accent: "bg-amber-500" },
    slate: { wrap: "border-slate-300 bg-gradient-to-br from-slate-50 via-white to-slate-50 shadow-lg hover:shadow-xl", title: "text-slate-900", accent: "bg-slate-500" },
    violet: { wrap: "border-violet-300 bg-gradient-to-br from-violet-50 via-white to-violet-50 shadow-lg hover:shadow-xl", title: "text-violet-900", accent: "bg-violet-500" },
    blue: { wrap: "border-blue-300 bg-gradient-to-br from-blue-50 via-white to-blue-50 shadow-lg hover:shadow-xl", title: "text-blue-900", accent: "bg-blue-500" },
    purple: { wrap: "border-purple-300 bg-gradient-to-br from-purple-50 via-white to-purple-50 shadow-lg hover:shadow-xl", title: "text-purple-900", accent: "bg-purple-500" },
    pink: { wrap: "border-pink-300 bg-gradient-to-br from-pink-50 via-white to-pink-50 shadow-lg hover:shadow-xl", title: "text-pink-900", accent: "bg-pink-500" },
  };
  const t = tones[tone] || tones.slate;
  return (
    <div className={`rounded-2xl border-2 ${t.wrap} p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden`}>
      <div className={`absolute top-0 right-0 w-32 h-32 ${t.accent} opacity-5 rounded-full -mr-16 -mt-16`}></div>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          {icon && <span className="text-2xl">{icon}</span>}
          <h3 className={`text-xl md:text-2xl font-bold ${t.title}`}>{title}</h3>
        </div>
        <div className="text-slate-700 leading-relaxed text-sm md:text-base">{children}</div>
      </div>
    </div>
  );
}

export default function Chapter4Section() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-fuchsia-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Header */}
        <header className="mb-10 relative z-10">
          <div className="inline-block mb-3 px-4 py-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full">
            <p className="text-xs uppercase tracking-widest text-white font-bold">Chapter 04</p>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent mb-4">
            Portfolio Management
          </h1>
          <p className="mt-3 text-lg text-slate-700 max-w-3xl">
            Build a portfolio that presents the real you, organized clearly, and tailored to your goals. Showcase your journey and achievements.
          </p>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {chips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </div>
        </header>

        {/* What a portfolio is */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="cyan" title="What is a Portfolio?" icon="📁">
            <div className="p-5 bg-gradient-to-br from-cyan-100 to-blue-50 rounded-xl border-2 border-cyan-200">
              <p className="text-base leading-relaxed">It is a presentation of yourself — a place to organize who you are, what you can do, and what you have achieved. It should reflect the <span className="font-bold text-cyan-900">real you</span>.</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-3xl">✨</span>
                <p className="text-sm font-semibold text-cyan-900">Your story, your evidence, your brand</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard tone="emerald" title="Why Keep One?" icon="🎯">
            <div className="space-y-3">
              {[
                { icon: "👀", title: "Draw Attention", desc: "Add credibility with proof of your work" },
                { icon: "💡", title: "Make Visible", desc: "Show intangibles like teamwork & leadership" },
                { icon: "🚀", title: "Open Doors", desc: "Build confidence and create opportunities" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-emerald-100 bg-opacity-60 rounded-lg hover:bg-opacity-80 transition-all duration-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-bold text-emerald-900">{item.title}</p>
                    <p className="text-sm text-slate-700">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Types & PEAKS */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="amber" title="Types of Portfolios" icon="📚">
            <div className="space-y-3">
              {[
                { icon: "🎨", type: "Personal", desc: "Creative work, interests, personal style", color: "pink" },
                { icon: "💼", type: "Career/Dossier", desc: "CV, letters, achievements", color: "blue" },
                { icon: "👔", type: "Employment", desc: "Work samples, evaluations, training", color: "purple" },
                { icon: "📊", type: "Assessment", desc: "Growth over time for academic study", color: "green" }
              ].map((item, i) => (
                <div key={i} className={`flex items-start gap-3 p-4 bg-gradient-to-r from-${item.color}-100 to-${item.color}-50 rounded-xl border-2 border-${item.color}-300 hover:border-${item.color}-400 transition-all duration-300`}>
                  <span className="text-3xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-bold text-amber-900 mb-1">{item.type}</p>
                    <p className="text-sm text-slate-700">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="purple" title="PEAKS Checklist" icon="⛰️">
            <p className="mb-4 text-base font-medium">Keep PEAKS in mind when you collect and select items:</p>
            <div className="space-y-3">
              {[
                { letter: "P", word: "Personal", desc: "characteristics", color: "blue", emoji: "👤" },
                { letter: "E", word: "Experience", desc: "work & life journey", color: "green", emoji: "🎯" },
                { letter: "A", word: "Accomplishments", desc: "what you've achieved", color: "amber", emoji: "🏆" },
                { letter: "K", word: "Knowledge", desc: "what you know", color: "purple", emoji: "🧠" },
                { letter: "S", word: "Skills", desc: "what you can do", color: "pink", emoji: "⚡" }
              ].map((item, i) => (
                <div key={i} className={`flex items-center gap-4 p-4 bg-gradient-to-r from-${item.color}-100 to-white rounded-xl border-2 border-${item.color}-300`}>
                  <div className={`flex-shrink-0 w-12 h-12 bg-${item.color}-500 text-white rounded-full flex items-center justify-center font-bold text-xl`}>
                    {item.letter}
                  </div>
                  <div className="flex-grow">
                    <p className="font-bold text-purple-900">{item.word}</p>
                    <p className="text-sm text-slate-700">{item.desc}</p>
                  </div>
                  <span className="text-2xl">{item.emoji}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Master vs Targeted */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="blue" title="Master Portfolio" icon="🗃️">
            <div className="p-5 bg-gradient-to-br from-blue-100 to-cyan-50 rounded-xl border-2 border-blue-200 mb-4">
              <p className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                <span>📦</span> Your Complete Archive
              </p>
              <p className="text-sm text-slate-700">A big collection of all useful documents (PEAKS‑based)</p>
            </div>
            <div className="space-y-2">
              {[
                "Bio data & personal information",
                "People skills & collaboration examples",
                "Learning skills & academic growth",
                "Self‑management & leadership",
                "Completed tasks & projects",
                "Community service & volunteering"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                  <span className="text-blue-500 font-bold">→</span>
                  <p className="text-sm text-slate-800">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-blue-100 rounded-lg border-2 border-blue-300">
              <p className="text-sm font-semibold text-blue-900">💡 Recent documents are powerful; note missing items to add later</p>
            </div>
          </SectionCard>

          <SectionCard tone="emerald" title="Targeted Portfolio" icon="🎯">
            <div className="p-5 bg-gradient-to-br from-emerald-100 to-green-50 rounded-xl border-2 border-emerald-200 mb-4">
              <p className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                <span>🔍</span> Customized for Each Role
              </p>
              <p className="text-sm text-slate-700">Select only items that prove you have the required PEAKS</p>
            </div>
            <div className="space-y-4">
              {[
                { num: "1", icon: "📝", title: "Describe", desc: "Understand the opportunity realistically" },
                { num: "2", icon: "🔎", title: "Identify", desc: "What PEAKS does the interviewer want?" },
                { num: "3", icon: "✅", title: "Select", desc: "Choose items that prove those specific PEAKS" }
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-emerald-100 to-green-50 rounded-lg border-2 border-emerald-200">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold">
                    {step.num}
                  </div>
                  <div>
                    <p className="font-bold text-emerald-900 flex items-center gap-2">
                      <span>{step.icon}</span> {step.title}
                    </p>
                    <p className="text-sm text-slate-700">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Organizing & After */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="violet" title="Organizing Your Portfolio" icon="📋">
            <div className="space-y-3">
              {[
                { icon: "📄", title: "Cover Page", desc: "Name, date, professional photo, address" },
                { icon: "📑", title: "Table of Contents", desc: "Clear divisions and navigation" },
                { icon: "✨", title: "Keep it Professional", desc: "Neat, precise, and polished" },
                { icon: "🎨", title: "Decorate Last", desc: "Only after content is organized" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-violet-100 bg-opacity-60 rounded-lg hover:bg-opacity-80 transition-all duration-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-bold text-violet-900">{item.title}</p>
                    <p className="text-sm text-slate-700">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="pink" title="After You Build It" icon="🔄">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-pink-100 to-rose-50 rounded-xl border-2 border-pink-300">
                <p className="font-bold text-pink-900 mb-2 flex items-center gap-2">
                  <span>🔍</span> Reflect & Review
                </p>
                <p className="text-sm text-slate-700">Look back: what improved? What's missing?</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-purple-100 to-pink-50 rounded-xl border-2 border-purple-300">
                <p className="font-bold text-purple-900 mb-2 flex items-center gap-2">
                  <span>🔄</span> Keep Updated
                </p>
                <p className="text-sm text-slate-700">Update regularly; maintain your carrying case/binder if physical</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-blue-100 to-purple-50 rounded-xl border-2 border-blue-300">
                <p className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                  <span>📊</span> Share Criteria
                </p>
                <p className="text-sm text-slate-700">When used for assessment, share evaluation criteria</p>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Assessment portfolio */}
        <SectionCard tone="amber" title="Assessment Portfolio" icon="📊">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="font-bold text-amber-900 mb-3 flex items-center gap-2 text-lg">
                <span>🎯</span> Purpose
              </p>
              <div className="space-y-2">
                {[
                  "Shows real performance & progress",
                  "Demonstrates responsibility",
                  "Supports reflective learning",
                  "Enables creative expression",
                  "Clear evidence for collaboration"
                ].map((purpose, i) => (
                  <div key={i} className="flex items-start gap-2 p-2 bg-amber-50 rounded">
                    <span className="text-amber-600 font-bold">✓</span>
                    <p className="text-sm text-slate-800">{purpose}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="font-bold text-green-900 mb-3 flex items-center gap-2 text-lg">
                <span>✨</span> Advantages
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Progress tracking", "Different learning styles", "Motivation", "Meta-cognition", "Individual differences", "Clear communication"].map((adv, i) => (
                  <span key={i} className="px-3 py-1.5 bg-green-100 text-green-900 rounded-full text-xs font-semibold border-2 border-green-300">
                    {adv}
                  </span>
                ))}
              </div>
              <div className="p-3 bg-orange-100 rounded-lg border-2 border-orange-300">
                <p className="font-bold text-orange-900 mb-1 flex items-center gap-2">
                  <span>⚠️</span> Challenges
                </p>
                <p className="text-sm text-slate-700">Time-consuming; requires high student involvement</p>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Reflection model */}
        <SectionCard tone="cyan" title="Reflection Model – What? So What? Now What?" icon="💭">
          <p className="mb-5 text-lg font-medium">A simple framework for meaningful reflection:</p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-6 bg-gradient-to-br from-blue-100 to-cyan-50 rounded-2xl border-2 border-blue-300 hover:border-blue-400 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  1
                </div>
                <h4 className="font-bold text-blue-900 text-xl">What?</h4>
              </div>
              <p className="text-sm text-slate-700 mb-2 font-semibold">The Facts</p>
              <p className="text-sm text-slate-600">What happened? Describe the event or experience objectively.</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-100 to-pink-50 rounded-2xl border-2 border-purple-300 hover:border-purple-400 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  2
                </div>
                <h4 className="font-bold text-purple-900 text-xl">So What?</h4>
              </div>
              <p className="text-sm text-slate-700 mb-2 font-semibold">The Meaning</p>
              <p className="text-sm text-slate-600">What was learned? What feelings emerged? Why does it matter?</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-100 to-emerald-50 rounded-2xl border-2 border-green-300 hover:border-green-400 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  3
                </div>
                <h4 className="font-bold text-green-900 text-xl">Now What?</h4>
              </div>
              <p className="text-sm text-slate-700 mb-2 font-semibold">The Action</p>
              <p className="text-sm text-slate-600">Apply lessons learned. Plan your next steps forward.</p>
            </div>
          </div>
        </SectionCard>

        {/* Platforms */}
        <SectionCard tone="slate" title="Digital Portfolio Platforms" icon="💻">
          <p className="mb-5 text-base font-medium">Pick one format and keep it updated:</p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
              <p className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                <span>💼</span> Professional
              </p>
              <div className="space-y-2">
                {["LinkedIn", "GitHub Pages", "WordPress", "Google Sites"].map((platform, i) => (
                  <div key={i} className="px-3 py-2 bg-white rounded border-2 border-blue-200 text-sm font-medium text-slate-800">
                    {platform}
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
              <p className="font-bold text-purple-900 mb-3 flex items-center gap-2">
                <span>🎨</span> Creative
              </p>
              <div className="space-y-2">
                {["Behance", "Adobe Portfolio", "Wix", "Squarespace"].map((platform, i) => (
                  <div key={i} className="px-3 py-2 bg-white rounded border-2 border-purple-200 text-sm font-medium text-slate-800">
                    {platform}
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
              <p className="font-bold text-green-900 mb-3 flex items-center gap-2">
                <span>📝</span> Simple
              </p>
              <div className="space-y-2">
                {["Personal Blog", "Website", "PowerPoint", "PDF Document"].map((platform, i) => (
                  <div key={i} className="px-3 py-2 bg-white rounded border-2 border-green-200 text-sm font-medium text-slate-800">
                    {platform}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Self‑Reflection */}
        <SectionCard tone="emerald" title="My Self‑Reflection" icon="💭">
          <div className="p-6 bg-white bg-opacity-80 rounded-xl border-2 border-emerald-200">
            <p className="text-base leading-relaxed">Building my portfolio helps me see my growth and strengths. I will keep a master archive and create a targeted version for each job. Using the What–So what–Now what model, I will update items after each project and write a short reflection. My next actions: add recent projects, map each to PEAKS, and prepare a clean cover page and contents.</p>
          </div>
        </SectionCard>

        {/* Portfolio Checklist */}
        <div className="mt-8 p-6 bg-gradient-to-br from-violet-100 via-purple-100 to-fuchsia-100 rounded-2xl border-2 border-violet-300 shadow-lg relative z-10">
          <h3 className="text-2xl font-bold text-violet-900 mb-4 flex items-center gap-2">
            <span>✅</span> Portfolio Success Checklist
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-violet-900 mb-2">📦 Collect</p>
              <p className="text-sm text-slate-700">Gather all PEAKS items</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-purple-900 mb-2">🎯 Select</p>
              <p className="text-sm text-slate-700">Choose relevant pieces</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-fuchsia-900 mb-2">📋 Organize</p>
              <p className="text-sm text-slate-700">Structure clearly</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-pink-900 mb-2">💭 Reflect</p>
              <p className="text-sm text-slate-700">Use What-So-Now model</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}