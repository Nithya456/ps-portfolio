import React from "react";

const chips = [
  "Meeting types",
  "Terminology",
  "Preparation checklist",
  "Agenda & roles",
  "Facilitation",
  "Participation",
  "Challenges",
  "Evaluation",
];

const chipStyles = {
  "Meeting types": { wrapper: "border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900 shadow-sm hover:shadow-md", dot: "bg-blue-500" },
  "Terminology": { wrapper: "border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-900 shadow-sm hover:shadow-md", dot: "bg-purple-500" },
  "Preparation checklist": { wrapper: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 shadow-sm hover:shadow-md", dot: "bg-emerald-500" },
  "Agenda & roles": { wrapper: "border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 text-orange-900 shadow-sm hover:shadow-md", dot: "bg-orange-500" },
  "Facilitation": { wrapper: "border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-900 shadow-sm hover:shadow-md", dot: "bg-cyan-500" },
  "Participation": { wrapper: "border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 text-pink-900 shadow-sm hover:shadow-md", dot: "bg-pink-500" },
  "Challenges": { wrapper: "border-amber-300 bg-gradient-to-br from-amber-50 to-amber-100 text-amber-900 shadow-sm hover:shadow-md", dot: "bg-amber-500" },
  "Evaluation": { wrapper: "border-indigo-300 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-900 shadow-sm hover:shadow-md", dot: "bg-indigo-500" },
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

export default function Chapter5Section() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Header */}
        <header className="mb-10 relative z-10">
          <div className="inline-block mb-3 px-4 py-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full">
            <p className="text-xs uppercase tracking-widest text-white font-bold">Chapter 05</p>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Meetings & Speaking Skills
          </h1>
          <p className="mt-3 text-lg text-slate-700 max-w-3xl">
            Plan, run, and participate in meetings with clear language, well-defined roles, and focused agendas that drive results.
          </p>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {chips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </div>
        </header>

        {/* Terminology + Types */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="cyan" title="Meeting Terminology" icon="📚">
            <div className="space-y-3">
              {[
                { term: "Agenda", def: "List of topics and timing", icon: "📋", color: "blue" },
                { term: "Minutes", def: "Written record of decisions and actions", icon: "📝", color: "purple" },
                { term: "Action Item", def: "Task with owner and due date", icon: "✅", color: "green" },
                { term: "Quorum", def: "Minimum people needed to make decisions", icon: "👥", color: "cyan" }
              ].map((item, i) => (
                <div key={i} className={`flex items-start gap-3 p-4 bg-gradient-to-r from-${item.color}-100 to-${item.color}-50 rounded-lg border-2 border-${item.color}-300 hover:border-${item.color}-400 transition-all duration-300`}>
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-bold text-cyan-900">{item.term}</p>
                    <p className="text-sm text-slate-700">{item.def}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="emerald" title="Types of Meetings" icon="🎯">
            <div className="space-y-3">
              {[
                { type: "Stand-up / Progress Update", icon: "🏃", desc: "Quick status checks", color: "blue" },
                { type: "Planning / Strategy", icon: "🗺️", desc: "Future direction & goals", color: "purple" },
                { type: "Problem-solving / Retrospective", icon: "🔍", desc: "Address issues & improve", color: "amber" },
                { type: "Training / Briefing", icon: "📖", desc: "Share knowledge & skills", color: "green" }
              ].map((item, i) => (
                <div key={i} className={`flex items-start gap-3 p-4 bg-gradient-to-r from-${item.color}-100 to-${item.color}-50 rounded-xl border-2 border-${item.color}-300 hover:scale-105 transition-all duration-300`}>
                  <span className="text-3xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-bold text-emerald-900">{item.type}</p>
                    <p className="text-xs text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Preparation */}
        <SectionCard tone="amber" title="Meeting Preparation Checklist" icon="✅">
          <p className="mb-5 text-lg font-medium">Before scheduling any meeting, consider these essential elements:</p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: "🎯", title: "Purpose & Outcome", desc: "Decision? Info? Brainstorm? Be clear about the goal" },
              { icon: "👥", title: "Attendees", desc: "Who needs to be there? Stakeholders and key roles" },
              { icon: "📅", title: "Logistics", desc: "Date, time, location/online link, facilities needed" },
              { icon: "⏱️", title: "Format & Length", desc: "Formal or informal? How much time is needed?" },
              { icon: "📄", title: "Documents", desc: "Invitation, agenda, previous minutes, working docs" },
              { icon: "⚠️", title: "Risk Planning", desc: "What could go wrong? How to prevent issues?" }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-xl border-2 border-amber-300">
                <span className="text-3xl flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="font-bold text-amber-900 mb-1">{item.title}</p>
                  <p className="text-sm text-slate-700">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Roles & Agenda */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="Common Meeting Roles" tone="purple" icon="👔">
            <div className="space-y-3">
              {[
                { role: "Chair/Facilitator", icon: "🎤", desc: "Keeps focus, manages time, invites voices", color: "blue" },
                { role: "Secretary/Minute-taker", icon: "✍️", desc: "Records decisions and actions", color: "purple" },
                { role: "Timekeeper", icon: "⏰", desc: "Tracks timings on the agenda", color: "amber" },
                { role: "Participants", icon: "💬", desc: "Contribute ideas, stay on topic, own actions", color: "green" },
                { role: "Observer (optional)", icon: "👁️", desc: "Gives feedback on process", color: "cyan" }
              ].map((item, i) => (
                <div key={i} className={`p-4 bg-gradient-to-r from-${item.color}-100 to-white rounded-xl border-2 border-${item.color}-300`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{item.icon}</span>
                    <p className="font-bold text-purple-900">{item.role}</p>
                  </div>
                  <p className="text-sm text-slate-700 ml-11">{item.desc}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Sample Agenda: Project Progress" tone="emerald" icon="📋">
            <p className="mb-4 text-sm font-medium text-emerald-900">Total Duration: 30 minutes</p>
            <div className="space-y-2">
              {[
                { num: "1", item: "Welcome & objectives", time: "2 min", color: "blue" },
                { num: "2", item: "Since last meeting: actions closed/open", time: "5 min", color: "purple" },
                { num: "3", item: "Team updates: Dev · QA · Design", time: "10 min", color: "cyan" },
                { num: "4", item: "Risks & blockers", time: "5 min", color: "amber" },
                { num: "5", item: "Decisions & new actions", time: "5 min", color: "green" },
                { num: "6", item: "Next steps & date", time: "3 min", color: "pink" }
              ].map((item, i) => (
                <div key={i} className={`flex items-center justify-between p-3 bg-gradient-to-r from-${item.color}-100 to-${item.color}-50 rounded-lg border-2 border-${item.color}-300`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 bg-${item.color}-500 text-white rounded-full flex items-center justify-center font-bold text-sm`}>
                      {item.num}
                    </div>
                    <p className="font-medium text-slate-800 text-sm">{item.item}</p>
                  </div>
                  <span className={`px-3 py-1 bg-${item.color}-200 text-${item.color}-900 rounded-full text-xs font-semibold`}>
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Facilitation & Participation */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="Facilitation – Keep People Engaged" tone="violet" icon="🎭">
            <div className="space-y-4">
              {[
                { icon: "🎯", title: "Set Clear Objectives", desc: "Define timeboxes and park off-topic items for later" },
                { icon: "🗣️", title: "Invite Participation", desc: "Encourage quieter members and rotate who speaks" },
                { icon: "📝", title: "Summarize Often", desc: "Confirm decisions and action owners regularly" }
              ].map((tip, i) => (
                <div key={i} className="p-5 bg-gradient-to-br from-violet-100 to-purple-50 rounded-xl border-2 border-violet-300">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl">{tip.icon}</span>
                    <h4 className="font-bold text-violet-900">{tip.title}</h4>
                  </div>
                  <p className="text-sm text-slate-700">{tip.desc}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Speaking Skills in Meetings" tone="emerald" icon="💬">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-blue-100 to-cyan-50 rounded-xl border-2 border-blue-300">
                <p className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <span>🗨️</span> Be Clear & Concise
                </p>
                <div className="space-y-2">
                  <div className="p-2 bg-white rounded border-2 border-blue-200">
                    <p className="text-sm font-medium text-blue-900">"Could I add something here?"</p>
                  </div>
                  <div className="p-2 bg-white rounded border-2 border-blue-200">
                    <p className="text-sm font-medium text-blue-900">"I agree because..."</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-gradient-to-r from-green-100 to-emerald-50 rounded-xl border-2 border-green-300">
                <p className="font-bold text-green-900 mb-2 flex items-center gap-2">
                  <span>👂</span> Active Listening
                </p>
                <ul className="space-y-1 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">→</span>
                    <span>Pay attention fully</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">→</span>
                    <span>Paraphrase to confirm</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">→</span>
                    <span>Ask clarifying questions</span>
                  </li>
                </ul>
              </div>
              <div className="p-4 bg-gradient-to-r from-purple-100 to-pink-50 rounded-xl border-2 border-purple-300">
                <p className="font-bold text-purple-900 mb-2 flex items-center gap-2">
                  <span>🤝</span> Professional Tone
                </p>
                <p className="text-sm text-slate-700">Use neutral, professional language and avoid interrupting others</p>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Challenges & fixes */}
        <SectionCard tone="cyan" title="Common Challenges → Solutions" icon="🔧">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { 
                challenge: "Low Participation", 
                icon: "🤐", 
                solution: "Round-robin sharing; direct gentle invites",
                color: "blue"
              },
              { 
                challenge: "Time Overruns", 
                icon: "⏰", 
                solution: "Strict timekeeper; parking lot for later",
                color: "amber"
              },
              { 
                challenge: "Off-Topic Debates", 
                icon: "💬", 
                solution: "Restate objective; summarize and move on",
                color: "purple"
              }
            ].map((item, i) => (
              <div key={i} className={`p-5 bg-gradient-to-br from-${item.color}-100 to-${item.color}-50 rounded-2xl border-2 border-${item.color}-300 hover:scale-105 transition-all duration-300`}>
                <div className="text-center mb-4">
                  <span className="text-4xl">{item.icon}</span>
                </div>
                <p className={`font-bold text-${item.color}-900 mb-3 text-center`}>{item.challenge}</p>
                <div className={`p-3 bg-white rounded-lg border-2 border-${item.color}-200`}>
                  <p className="text-sm text-slate-700 text-center font-medium">{item.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Evaluation */}
        <SectionCard tone="blue" title="Evaluate the Meeting" icon="📊">
          <p className="mb-5 text-base font-medium">Use this simple form after each meeting:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="p-4 bg-gradient-to-r from-blue-100 to-cyan-50 rounded-xl border-2 border-blue-300">
                <p className="font-bold text-blue-900 mb-2">📊 Objectives Met?</p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div key={n} className="w-10 h-10 bg-white border-2 border-blue-300 rounded-lg flex items-center justify-center font-bold text-blue-900">
                      {n}
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-4 bg-gradient-to-r from-green-100 to-emerald-50 rounded-xl border-2 border-green-300">
                <p className="font-bold text-green-900 mb-2">🗣️ Everyone Had Chance to Speak?</p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold">Yes</button>
                  <button className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold">No</button>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-gradient-to-r from-purple-100 to-pink-50 rounded-xl border-2 border-purple-300">
                <p className="font-bold text-purple-900 mb-2">✅ Next Steps & Owners Clear?</p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold">Yes</button>
                  <button className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold">No</button>
                </div>
              </div>
              <div className="p-4 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-xl border-2 border-amber-300">
                <p className="font-bold text-amber-900 mb-2">💡 What to Improve Next Time?</p>
                <textarea 
                  placeholder="Write your suggestions..."
                  className="w-full h-16 px-3 py-2 rounded-lg border-2 border-amber-200 text-sm resize-none"
                />
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Group activities */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="Group Activity – Roles & Agenda" tone="orange" icon="👥">
            <div className="space-y-4">
              {[
                { num: "1", task: "List 3–4 meeting types and 2 objectives for each", icon: "📝" },
                { num: "2", task: "Pick roles for your group and write responsibilities", icon: "👔" },
                { num: "3", task: "Create a 6-item agenda for a progress meeting", icon: "📋" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-orange-100 to-amber-50 rounded-xl border-2 border-orange-300">
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                    {item.num}
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-medium text-slate-800">{item.task}</p>
                  </div>
                  <span className="text-xl">{item.icon}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Activity – Facilitation & Challenges" tone="amber" icon="🎯">
            <div className="space-y-4">
              {[
                { num: "1", task: "Write 3 strategies to increase participation", icon: "🗣️" },
                { num: "2", task: "Explain why time management matters; give an example", icon: "⏰" },
                { num: "3", task: "List 3 common challenges and give a fix for each", icon: "🔧" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-xl border-2 border-amber-300">
                  <div className="flex-shrink-0 w-10 h-10 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold">
                    {item.num}
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-medium text-slate-800">{item.task}</p>
                  </div>
                  <span className="text-xl">{item.icon}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Self‑Reflection */}
        <SectionCard tone="emerald" title="My Self‑Reflection" icon="💭">
          <div className="p-6 bg-white bg-opacity-80 rounded-xl border-2 border-emerald-200">
            <p className="text-base leading-relaxed">I practiced how to plan a meeting and speak clearly. Next time I will prepare a short agenda, invite quieter members, and end with actions and owners. I will also use a quick evaluation form to improve our meetings.</p>
          </div>
        </SectionCard>

        {/* Meeting Success Framework */}
        <div className="mt-8 p-6 bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 rounded-2xl border-2 border-emerald-300 shadow-lg relative z-10">
          <h3 className="text-2xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
            <span>✨</span> Meeting Success Framework
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-emerald-900 mb-2">📋 Before</p>
              <p className="text-sm text-slate-700">Plan & prepare</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-teal-900 mb-2">🎯 Start</p>
              <p className="text-sm text-slate-700">Clear objectives</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-cyan-900 mb-2">💬 During</p>
              <p className="text-sm text-slate-700">Engage everyone</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-blue-900 mb-2">✅ After</p>
              <p className="text-sm text-slate-700">Follow up & evaluate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}