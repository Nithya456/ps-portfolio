import React from "react";

const chips = [
  "Job search",
  "Company research",
  "Interview basics",
  "Non‑verbal",
  "Active listening",
  "6/7 Cs",
  "STAR answers",
  "Mock interview",
];

const chipStyles = {
  "Job search": { wrapper: "border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900 shadow-sm hover:shadow-md", dot: "bg-blue-500" },
  "Company research": { wrapper: "border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-900 shadow-sm hover:shadow-md", dot: "bg-purple-500" },
  "Interview basics": { wrapper: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 shadow-sm hover:shadow-md", dot: "bg-emerald-500" },
  "Non‑verbal": { wrapper: "border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 text-orange-900 shadow-sm hover:shadow-md", dot: "bg-orange-500" },
  "Active listening": { wrapper: "border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-900 shadow-sm hover:shadow-md", dot: "bg-cyan-500" },
  "6/7 Cs": { wrapper: "border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 text-pink-900 shadow-sm hover:shadow-md", dot: "bg-pink-500" },
  "STAR answers": { wrapper: "border-amber-300 bg-gradient-to-br from-amber-50 to-amber-100 text-amber-900 shadow-sm hover:shadow-md", dot: "bg-amber-500" },
  "Mock interview": { wrapper: "border-indigo-300 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-900 shadow-sm hover:shadow-md", dot: "bg-indigo-500" },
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
    blue: { wrap: "border-blue-300 bg-gradient-to-br from-blue-50 via-white to-blue-50 shadow-lg hover:shadow-xl", title: "text-blue-900", accent: "bg-blue-500" },
    purple: { wrap: "border-purple-300 bg-gradient-to-br from-purple-50 via-white to-purple-50 shadow-lg hover:shadow-xl", title: "text-purple-900", accent: "bg-purple-500" },
    orange: { wrap: "border-orange-300 bg-gradient-to-br from-orange-50 via-white to-orange-50 shadow-lg hover:shadow-xl", title: "text-orange-900", accent: "bg-orange-500" },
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

export default function Chapter3Section() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Header */}
        <header className="mb-10 relative z-10">
          <div className="inline-block mb-3 px-4 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full">
            <p className="text-xs uppercase tracking-widest text-white font-bold">Chapter 03</p>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Job Hunting & Interview Skills
          </h1>
          <p className="mt-3 text-lg text-slate-700 max-w-3xl">
            Find roles that fit you, research companies deeply, and face interviews with confident communication and compelling examples.
          </p>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {chips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </div>
        </header>

        {/* Job hunting basics */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="cyan" title="Job Search Strategy" icon="🔍">
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-white bg-opacity-60 rounded-lg">
                <span className="text-2xl">🌐</span>
                <div>
                  <p className="font-bold text-cyan-900 mb-1">Multiple Sources</p>
                  <p className="text-sm">Company sites, LinkedIn, job boards, referrals, career fairs</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white bg-opacity-60 rounded-lg">
                <span className="text-2xl">📊</span>
                <div>
                  <p className="font-bold text-cyan-900 mb-1">Track Applications</p>
                  <p className="text-sm">Role, company, link, deadline, status</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white bg-opacity-60 rounded-lg">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="font-bold text-cyan-900 mb-1">Tailor Your CV</p>
                  <p className="text-sm">Use keywords from job post naturally</p>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard tone="emerald" title="Company Research" icon="🔬">
            <div className="space-y-3">
              {[
                { icon: "🏢", title: "Products & Services", desc: "What they make, who they serve" },
                { icon: "🎯", title: "Mission & Culture", desc: "Values, work environment, team dynamics" },
                { icon: "📰", title: "Recent News", desc: "Latest developments, achievements, changes" },
                { icon: "💻", title: "Tech Stack", desc: "Tools, technologies, methodologies (IT roles)" },
                { icon: "🤝", title: "Clients & Markets", desc: "Who they work with, market position" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-emerald-100 bg-opacity-60 rounded-lg hover:bg-opacity-80 transition-all duration-300">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-bold text-emerald-900 text-sm">{item.title}</p>
                    <p className="text-xs text-slate-700">{item.desc}</p>
                  </div>
                </div>
              ))}
              <div className="mt-4 p-3 bg-gradient-to-r from-emerald-100 to-green-100 rounded-lg border-2 border-emerald-300">
                <p className="text-sm font-semibold text-emerald-900">💡 Prepare 1–2 questions that show this research!</p>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Interview basics */}
        <SectionCard tone="amber" title="Job Interview Basics" icon="💼">
          <p className="mb-5 text-lg font-medium">An interview is a two‑way conversation to check fit. You show evidence of skills; they show the role and environment.</p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-5 bg-gradient-to-br from-amber-100 to-yellow-50 rounded-xl border-2 border-amber-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-3xl">🎯</span>
                <h4 className="font-bold text-amber-900">Your Message</h4>
              </div>
              <p className="text-sm text-slate-700">What you want them to remember about you</p>
            </div>
            <div className="p-5 bg-gradient-to-br from-orange-100 to-amber-50 rounded-xl border-2 border-orange-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-3xl">⚖️</span>
                <h4 className="font-bold text-orange-900">Handle Weaknesses</h4>
              </div>
              <p className="text-sm text-slate-700">Honest, brief examples + how you improved</p>
            </div>
            <div className="p-5 bg-gradient-to-br from-yellow-100 to-amber-50 rounded-xl border-2 border-yellow-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-3xl">⭐</span>
                <h4 className="font-bold text-yellow-900">STAR Method</h4>
              </div>
              <p className="text-sm text-slate-700">Situation, Task, Action, Result</p>
            </div>
          </div>
        </SectionCard>

        {/* Communication focus */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="Communication Mastery" tone="emerald" icon="💬">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border-2 border-emerald-200">
                <p className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                  <span>👁️</span> Non-verbal Cues
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Smile", "Eye contact", "Open posture", "Steady pace", "Confident handshake"].map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full text-xs font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
                <p className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                  <span>👂</span> Active Listening
                </p>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li>→ Pay full attention</li>
                  <li>→ Show you're listening (nods, "I see")</li>
                  <li>→ Clarify if needed</li>
                  <li>→ Avoid rushing to judge</li>
                  <li>→ Respond appropriately</li>
                </ul>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="The 6/7 Cs Framework" tone="purple" icon="🎨">
            <div className="space-y-3">
              {[
                { c: "Clear & Concise", icon: "💎", desc: "Get to the point efficiently", color: "blue" },
                { c: "Correct & Complete", icon: "✓", desc: "Facts + all needed details", color: "green" },
                { c: "Concrete", icon: "📊", desc: "Examples, outcomes, numbers", color: "amber" },
                { c: "Courteous & Confident", icon: "😊", desc: "Polite tone, positive attitude", color: "purple" }
              ].map((item, i) => (
                <div key={i} className={`flex items-start gap-3 p-4 bg-gradient-to-r from-${item.color}-50 to-white rounded-lg border-2 border-${item.color}-300`}>
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="font-bold text-purple-900">{item.c}</p>
                    <p className="text-sm text-slate-700">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Successful candidates */}
        <SectionCard tone="cyan" title="What Successful Candidates Do" icon="🌟">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: "🎯", title: "Be Specific", points: ["Use company name naturally", "Reference the exact position", "Show you know their work"] },
              { icon: "🔍", title: "Show Research", points: ["Demonstrate knowledge", "Accept topic shifts", "Use relevant jargon appropriately"] },
              { icon: "💪", title: "Strong Answers", points: ["Provide specifics", "Support claims with evidence", "Ask thoughtful questions"] }
            ].map((section, i) => (
              <div key={i} className="p-5 bg-gradient-to-br from-cyan-100 to-blue-50 rounded-xl border-2 border-cyan-300">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-3xl">{section.icon}</span>
                  <h4 className="font-bold text-cyan-900">{section.title}</h4>
                </div>
                <ul className="space-y-1">
                  {section.points.map((point, j) => (
                    <li key={j} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-cyan-500 font-bold">→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Sample Q&A */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="Common Interview Questions" tone="amber" icon="❓">
            <p className="mb-4 text-sm font-medium">Prepare these with the STAR method:</p>
            <div className="space-y-2">
              {[
                "Tell me about yourself",
                "Describe a challenge and how you handled it",
                "Tell me about a time you worked in a team conflict",
                "A mistake you made and what you learned",
                "Why this company? Why this role?"
              ].map((q, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-lg border-2 border-amber-200 hover:border-amber-400 transition-all duration-300">
                  <span className="text-amber-600 font-bold">{i + 1}.</span>
                  <p className="text-sm font-medium text-slate-800">{q}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Example STAR Answer" tone="emerald" icon="⭐">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-blue-100 to-cyan-50 rounded-xl border-2 border-blue-300">
                <p className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                  <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">S</span>
                  Situation & Task
                </p>
                <p className="text-sm text-slate-700">Project was behind; client deadline 5PM; lead unavailable</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-green-100 to-emerald-50 rounded-xl border-2 border-green-300">
                <p className="font-bold text-green-900 mb-2 flex items-center gap-2">
                  <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">A</span>
                  Action
                </p>
                <p className="text-sm text-slate-700">Coordinated 4 teammates by strengths, focused on key tasks, kept client updated</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-purple-100 to-pink-50 rounded-xl border-2 border-purple-300">
                <p className="font-bold text-purple-900 mb-2 flex items-center gap-2">
                  <span className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">R</span>
                  Result
                </p>
                <p className="text-sm text-slate-700">Delivered on time; later trusted to lead more projects. Shows leadership & time management</p>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Practical checklist */}
        <div className="grid md:grid-cols-3 gap-6 my-8 relative z-10">
          <SectionCard title="What to Wear & Take" tone="blue" icon="👔">
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="font-semibold text-blue-900 text-sm mb-1">👗 Attire</p>
                <p className="text-xs text-slate-700">Neat, simple, role‑appropriate</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="font-semibold text-blue-900 text-sm mb-1">📁 Documents</p>
                <p className="text-xs text-slate-700">CV copies, portfolio, notebook, pen, ID</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="font-semibold text-blue-900 text-sm mb-1">⏰ Timing</p>
                <p className="text-xs text-slate-700">Plan travel; arrive 10–15 mins early</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Language Support" tone="orange" icon="💬">
            <div className="space-y-2 text-sm">
              <div className="p-2 bg-orange-50 rounded">
                <p className="font-semibold text-orange-900">Strengths:</p>
                <p className="text-xs">"I'm good at… / My main strength is…"</p>
              </div>
              <div className="p-2 bg-orange-50 rounded">
                <p className="font-semibold text-orange-900">Education:</p>
                <p className="text-xs">"I have completed… / I recently graduated…"</p>
              </div>
              <div className="p-2 bg-orange-50 rounded">
                <p className="font-semibold text-orange-900">Experience:</p>
                <p className="text-xs">"From 2023–2024 I worked as… / I volunteered as…"</p>
              </div>
              <div className="p-2 bg-orange-50 rounded">
                <p className="font-semibold text-orange-900">Goals:</p>
                <p className="text-xs">"I'm looking to further my skills in…"</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Your Questions to Ask" tone="purple" icon="❔">
            <div className="space-y-2">
              {[
                "Team's current priorities and tech/tools",
                "What does success in 90 days look like?",
                "Growth, mentoring, and feedback cadence"
              ].map((q, i) => (
                <div key={i} className="p-3 bg-purple-50 rounded-lg border-2 border-purple-200">
                  <p className="text-sm text-slate-800 flex items-start gap-2">
                    <span className="text-purple-600 font-bold">→</span>
                    {q}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Activities */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="Activity – Mock Interview" tone="cyan" icon="🎭">
            <div className="space-y-4">
              <div className="p-4 bg-cyan-50 rounded-xl border-2 border-cyan-200">
                <p className="font-bold text-cyan-900 mb-2">📋 Setup</p>
                <p className="text-sm text-slate-700">Use your own CV; rotate roles: interviewer / interviewee / observer</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
                <p className="font-bold text-blue-900 mb-2">⭐ Rating (1-5)</p>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>→ Non‑verbal: eye contact, posture, tone</li>
                  <li>→ Verbal: clarity, examples, flow</li>
                </ul>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
                <p className="font-bold text-purple-900 mb-2">✍️ Feedback</p>
                <p className="text-sm text-slate-700">Write 2 strengths and 2 improvements</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Activity – Question Lists" tone="amber" icon="📝">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-xl border-2 border-amber-300">
                <p className="font-bold text-amber-900 mb-3 flex items-center gap-2">
                  <span>1️⃣</span> Questions They'll Ask You
                </p>
                <textarea 
                  placeholder="List possible interviewer questions..."
                  className="w-full h-20 px-3 py-2 rounded-lg border-2 border-amber-200 text-sm resize-none"
                />
              </div>
              <div className="p-4 bg-gradient-to-r from-green-100 to-emerald-50 rounded-xl border-2 border-green-300">
                <p className="font-bold text-green-900 mb-3 flex items-center gap-2">
                  <span>2️⃣</span> Questions You'll Ask Them
                </p>
                <textarea 
                  placeholder="List your questions for the interviewer..."
                  className="w-full h-20 px-3 py-2 rounded-lg border-2 border-green-200 text-sm resize-none"
                />
              </div>
              <div className="p-3 bg-blue-50 rounded-lg border-2 border-blue-200">
                <p className="text-sm font-semibold text-blue-900">⏱️ Practice speaking answers aloud with a timer (1–2 mins each)</p>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Self‑Reflection */}
        <SectionCard tone="emerald" title="My Self‑Reflection" icon="💭">
          <div className="p-6 bg-white bg-opacity-80 rounded-xl border-2 border-emerald-200">
            <p className="text-base leading-relaxed">I learned how to prepare focused answers with STAR and how non‑verbal cues affect first impressions. I will research each company, prepare 3 example stories, and practice active listening. In the next mock interview, I will slow down, keep eye contact, and ask 2 thoughtful questions at the end.</p>
          </div>
        </SectionCard>

        {/* Interview Success Framework */}
        <div className="mt-8 p-6 bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 rounded-2xl border-2 border-cyan-300 shadow-lg relative z-10">
          <h3 className="text-2xl font-bold text-cyan-900 mb-4 flex items-center gap-2">
            <span>🎯</span> Interview Success Framework
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-cyan-900 mb-2">Before 📚</p>
              <p className="text-sm text-slate-700">Research + STAR prep</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-blue-900 mb-2">Arrive 👔</p>
              <p className="text-sm text-slate-700">10-15 mins early</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-purple-900 mb-2">During 💬</p>
              <p className="text-sm text-slate-700">Listen + engage</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-pink-900 mb-2">After ✉️</p>
              <p className="text-sm text-slate-700">Thank you note</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}