import React from "react";

const chips = [
  "Professional skills",
  "Employability",
  "Communication",
  "Teamwork",
  "Problem‑solving",
  "Adaptability",
  "Time management",
  "Leadership",
  "Values",
  "Beliefs",
  "Attitudes",
  "Character",
  "Johari Window",
];

const chipStyles = {
  "Professional skills": { wrapper: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 shadow-sm hover:shadow-md", dot: "bg-emerald-500" },
  Employability: { wrapper: "border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-900 shadow-sm hover:shadow-md", dot: "bg-cyan-500" },
  Communication: { wrapper: "border-amber-300 bg-gradient-to-br from-amber-50 to-amber-100 text-amber-900 shadow-sm hover:shadow-md", dot: "bg-amber-500" },
  Teamwork: { wrapper: "border-indigo-300 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-900 shadow-sm hover:shadow-md", dot: "bg-indigo-500" },
  "Problem‑solving": { wrapper: "border-rose-300 bg-gradient-to-br from-rose-50 to-rose-100 text-rose-900 shadow-sm hover:shadow-md", dot: "bg-rose-500" },
  Adaptability: { wrapper: "border-violet-300 bg-gradient-to-br from-violet-50 to-violet-100 text-violet-900 shadow-sm hover:shadow-md", dot: "bg-violet-500" },
  "Time management": { wrapper: "border-sky-300 bg-gradient-to-br from-sky-50 to-sky-100 text-sky-900 shadow-sm hover:shadow-md", dot: "bg-sky-500" },
  Leadership: { wrapper: "border-teal-300 bg-gradient-to-br from-teal-50 to-teal-100 text-teal-900 shadow-sm hover:shadow-md", dot: "bg-teal-500" },
  Values: { wrapper: "border-fuchsia-300 bg-gradient-to-br from-fuchsia-50 to-fuchsia-100 text-fuchsia-900 shadow-sm hover:shadow-md", dot: "bg-fuchsia-500" },
  Beliefs: { wrapper: "border-lime-300 bg-gradient-to-br from-lime-50 to-lime-100 text-lime-900 shadow-sm hover:shadow-md", dot: "bg-lime-500" },
  Attitudes: { wrapper: "border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 text-pink-900 shadow-sm hover:shadow-md", dot: "bg-pink-500" },
  Character: { wrapper: "border-slate-300 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 shadow-sm hover:shadow-md", dot: "bg-slate-500" },
  "Johari Window": { wrapper: "border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 text-orange-900 shadow-sm hover:shadow-md", dot: "bg-orange-500" },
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

function SectionCard({ tone = "emerald", title, icon, children }) {
  const tones = {
    emerald: { wrap: "border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 shadow-lg hover:shadow-xl", title: "text-emerald-900", accent: "bg-emerald-500" },
    cyan: { wrap: "border-cyan-300 bg-gradient-to-br from-cyan-50 via-white to-cyan-50 shadow-lg hover:shadow-xl", title: "text-cyan-900", accent: "bg-cyan-500" },
    amber: { wrap: "border-amber-300 bg-gradient-to-br from-amber-50 via-white to-amber-50 shadow-lg hover:shadow-xl", title: "text-amber-900", accent: "bg-amber-500" },
    violet: { wrap: "border-violet-300 bg-gradient-to-br from-violet-50 via-white to-violet-50 shadow-lg hover:shadow-xl", title: "text-violet-900", accent: "bg-violet-500" },
    slate: { wrap: "border-slate-300 bg-gradient-to-br from-slate-50 via-white to-slate-50 shadow-lg hover:shadow-xl", title: "text-slate-900", accent: "bg-slate-500" },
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

export default function Chapter1Section() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Header */}
        <header className="mb-10 relative z-10">
          <div className="inline-block mb-3 px-4 py-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full">
            <p className="text-xs uppercase tracking-widest text-white font-bold">Chapter 01</p>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Introduction to Professional Skills
          </h1>
          <p className="mt-3 text-lg text-slate-700 max-w-3xl">
            Discover the essential skills that transform good professionals into exceptional ones. Learn, reflect, and grow.
          </p>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {chips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </div>
        </header>

        {/* Assessment Weights */}
        <div className="grid md:grid-cols-3 gap-6 mb-8 relative z-10">
          <SectionCard tone="amber" title="Assessment" icon="📋">
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-white bg-opacity-60 rounded-lg">
                <span className="text-2xl">📝</span>
                <div>
                  <p className="font-bold text-amber-900">Assignment 1 (30%)</p>
                  <p className="text-sm">CV, Cover Letter, Mock Interview</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-white bg-opacity-60 rounded-lg">
                <span className="text-2xl">👥</span>
                <div>
                  <p className="font-bold text-amber-900">Assignment 2 (20%)</p>
                  <p className="text-sm">Group project & Report</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-white bg-opacity-60 rounded-lg">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="font-bold text-amber-900">Assignment 3 (50%)</p>
                  <p className="text-sm">Self‑Reflective Portfolio & Presentation</p>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t-2 border-amber-200">
              <p className="text-sm font-medium">✓ Attendance: Compulsory</p>
              <p className="text-sm font-medium">🔑 Enrolment key: PS25M#</p>
            </div>
          </SectionCard>

          <SectionCard tone="cyan" title="Employability Skills" icon="💼">
            <p className="mb-4 font-medium">Non‑technical, people‑focused skills that help us succeed at work. They are <span className="font-bold text-cyan-900">transferable</span> across roles and industries.</p>
            <div className="space-y-2">
              {["Communication", "Teamwork & collaboration", "Problem‑solving & critical thinking", "Adaptability & flexibility", "Time management", "Leadership"].map((skill, i) => (
                <div key={i} className="flex items-center gap-2 p-2 bg-white bg-opacity-60 rounded-lg">
                  <span className="text-cyan-500 font-bold">→</span>
                  <span className="text-sm font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="emerald" title="Workplace Skills" icon="🎓">
            <div className="space-y-4">
              <div className="p-4 bg-white bg-opacity-60 rounded-xl">
                <p className="font-bold text-emerald-900 mb-1">⚙️ Technical skills</p>
                <p className="text-sm">Job‑specific tools & methods</p>
              </div>
              <div className="p-4 bg-white bg-opacity-60 rounded-xl">
                <p className="font-bold text-emerald-900 mb-1">🤝 Soft skills</p>
                <p className="text-sm">Communication, teamwork, ethics</p>
              </div>
              <div className="p-4 bg-white bg-opacity-60 rounded-xl">
                <p className="font-bold text-emerald-900 mb-1">🔄 Transferable skills</p>
                <p className="text-sm">Useful anywhere (problem‑solving)</p>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Values Section */}
        <div className="space-y-6 mb-8 relative z-10">
          <SectionCard title="Values, Beliefs, Attitudes, and Character" icon="🌟">
            <p className="mb-6 text-lg font-medium">These explain <em>why</em> we act the way we do at work.</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-5 bg-gradient-to-br from-blue-50 to-white rounded-xl border-2 border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-3xl">💎</span>
                  <h4 className="font-bold text-xl text-blue-900">Values</h4>
                </div>
                <p className="mb-3 text-slate-700">Core principles that guide choices. They act like a moral compass.</p>
                <div className="flex flex-wrap gap-2">
                  {["Honesty", "Integrity", "Respect", "Responsibility", "Compassion", "Fairness", "Courage", "Excellence"].map((v, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-xs font-semibold">{v}</span>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-gradient-to-br from-purple-50 to-white rounded-xl border-2 border-purple-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-3xl">🧠</span>
                  <h4 className="font-bold text-xl text-purple-900">Beliefs</h4>
                </div>
                <p className="mb-3 text-slate-700">What we think is true about ourselves and the world.</p>
                <div className="flex flex-wrap gap-2">
                  {["Self‑efficacy", "Growth mindset", "Optimism", "Locus of control", "Self‑worth"].map((b, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-100 text-purple-900 rounded-full text-xs font-semibold">{b}</span>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-gradient-to-br from-pink-50 to-white rounded-xl border-2 border-pink-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-3xl">😊</span>
                  <h4 className="font-bold text-xl text-pink-900">Attitudes</h4>
                </div>
                <p className="mb-3 text-slate-700">Positive or negative leanings that shape our behaviour.</p>
                <div className="flex flex-wrap gap-2">
                  {["Positive attitude", "Open‑mindedness", "Tolerance", "Confidence", "Empathy"].map((a, i) => (
                    <span key={i} className="px-3 py-1 bg-pink-100 text-pink-900 rounded-full text-xs font-semibold">{a}</span>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-gradient-to-br from-green-50 to-white rounded-xl border-2 border-green-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-3xl">⭐</span>
                  <h4 className="font-bold text-xl text-green-900">Character</h4>
                </div>
                <p className="mb-3 text-slate-700">Consistent moral and ethical behaviour over time.</p>
                <div className="flex flex-wrap gap-2">
                  {["Trustworthiness", "Respectfulness", "Responsibility", "Caring", "Citizenship", "Fairness", "Courage"].map((c, i) => (
                    <span key={i} className="px-3 py-1 bg-green-100 text-green-900 rounded-full text-xs font-semibold">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard tone="violet" title="Johari Window (1955)" icon="🪟">
            <p className="mb-5 text-lg font-medium">A simple model to understand self‑awareness in relationships.</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-gradient-to-br from-green-100 to-green-50 rounded-xl border-2 border-green-300">
                <p className="font-bold text-green-900 text-lg mb-2">✅ Open</p>
                <p className="text-sm text-green-800">Known to self & others</p>
              </div>
              <div className="p-5 bg-gradient-to-br from-yellow-100 to-yellow-50 rounded-xl border-2 border-yellow-300">
                <p className="font-bold text-yellow-900 text-lg mb-2">👁️ Blind</p>
                <p className="text-sm text-yellow-800">Others see, I don't</p>
              </div>
              <div className="p-5 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl border-2 border-blue-300">
                <p className="font-bold text-blue-900 text-lg mb-2">🔒 Hidden</p>
                <p className="text-sm text-blue-800">I know, others don't</p>
              </div>
              <div className="p-5 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl border-2 border-gray-300">
                <p className="font-bold text-gray-900 text-lg mb-2">❓ Unknown</p>
                <p className="text-sm text-gray-800">No one knows yet</p>
              </div>
            </div>
            <div className="mt-5 p-4 bg-violet-100 rounded-xl">
              <p className="font-bold text-violet-900">🎯 Goal: Grow the Open area by sharing and seeking feedback!</p>
            </div>
          </SectionCard>

          <SectionCard tone="slate" title="Tips to Develop Professional Skills" icon="🚀">
            <div className="space-y-4">
              {[
                { icon: "📚", title: "Continuous learning", desc: "Short courses, workshops, reading" },
                { icon: "🎯", title: "Practice", desc: "Apply skills in projects, clubs, part‑time work" },
                { icon: "💬", title: "Feedback", desc: "Ask mentors/peers; act on suggestions" },
                { icon: "⚡", title: "Embrace challenges", desc: "Try new tasks; reflect after" }
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-white bg-opacity-80 rounded-xl border-2 border-slate-200 hover:border-slate-400 transition-all duration-300">
                  <span className="text-3xl">{tip.icon}</span>
                  <div>
                    <p className="font-bold text-slate-900 mb-1">{tip.title}</p>
                    <p className="text-sm text-slate-700">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Self‑Reflection */}
        <SectionCard tone="emerald" title="My Self‑Reflection" icon="💭">
          <div className="p-5 bg-white bg-opacity-80 rounded-xl border-2 border-emerald-200">
            <p className="text-base leading-relaxed">I learned that professional skills are as important as technical knowledge. Good communication, teamwork, and time management make study and project work smoother. I also noticed some blind spots about my attitude under pressure. My next steps are: practice clear writing, join more group tasks to build collaboration, and ask for feedback to improve my open area in the Johari Window.</p>
          </div>
        </SectionCard>

        {/* References */}
        <div className="mt-10 p-6 bg-white bg-opacity-80 rounded-2xl border-2 border-slate-300 shadow-lg relative z-10">
          <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span>📖</span> References
          </h3>
          <div className="space-y-2">
            {[
              "Peterson & Seligman (2004) — Character Strengths and Virtues.",
              "Rokeach (1973) — The Nature of Human Values.",
              "Schwartz (1992) — Universals in Values (AESP, Vol. 25).",
              "Ajzen & Fishbein (1980) — Attitudes & Behaviour.",
              "Eagly & Chaiken (1993) — The Psychology of Attitudes."
            ].map((ref, i) => (
              <div key={i} className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors duration-200">
                <span className="text-slate-400 font-mono text-sm mt-0.5">[{i + 1}]</span>
                <p className="text-slate-700 text-sm">{ref}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}