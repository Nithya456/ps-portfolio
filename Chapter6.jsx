import React from "react";

const chips = [
  "External vs Internal",
  "Executive summary",
  "Problem → Objectives",
  "Methods & timeline",
  "Activity & Resource plan",
  "Budget & M&E",
  "Evaluation report",
  "Lessons & Next steps",
];

const chipStyles = {
  "External vs Internal": { wrapper: "border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900 shadow-sm hover:shadow-md", dot: "bg-blue-500" },
  "Executive summary": { wrapper: "border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-900 shadow-sm hover:shadow-md", dot: "bg-purple-500" },
  "Problem → Objectives": { wrapper: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 shadow-sm hover:shadow-md", dot: "bg-emerald-500" },
  "Methods & timeline": { wrapper: "border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 text-orange-900 shadow-sm hover:shadow-md", dot: "bg-orange-500" },
  "Activity & Resource plan": { wrapper: "border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-900 shadow-sm hover:shadow-md", dot: "bg-cyan-500" },
  "Budget & M&E": { wrapper: "border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 text-pink-900 shadow-sm hover:shadow-md", dot: "bg-pink-500" },
  "Evaluation report": { wrapper: "border-amber-300 bg-gradient-to-br from-amber-50 to-amber-100 text-amber-900 shadow-sm hover:shadow-md", dot: "bg-amber-500" },
  "Lessons & Next steps": { wrapper: "border-indigo-300 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-900 shadow-sm hover:shadow-md", dot: "bg-indigo-500" },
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
    rose: { wrap: "border-rose-300 bg-gradient-to-br from-rose-50 via-white to-rose-50 shadow-lg hover:shadow-xl", title: "text-rose-900", accent: "bg-rose-500" },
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

export default function Chapter6Section() {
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
            <p className="text-xs uppercase tracking-widest text-white font-bold">Chapter 06</p>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Project Proposal Writing & Evaluation
          </h1>
          <p className="mt-3 text-lg text-slate-700 max-w-3xl">
            Write a clear proposal (problem → objectives → activities → budget → results) and evaluate your project after it ends.
          </p>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {chips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </div>
        </header>

        {/* What is a project & proposal */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="cyan" title="What is a project?" icon="🎯">
            <p>A project is a set of activities with a goal, a timeline, a team, and resources. It moves through a cycle: <span className="font-semibold">idea → design → finance → implement → evaluate</span>.</p>
          </SectionCard>
          <SectionCard tone="emerald" title="What is a proposal?" icon="📝">
            <p>The proposal is the written plan of the project. It explains the problem, your solution, who benefits, the work plan, team, budget, and how you will measure success.</p>
          </SectionCard>
        </div>

        {/* Types of proposals */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="amber" title="External vs Internal proposals" icon="🔄">
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-100 to-blue-50 rounded-lg border-2 border-blue-300">
                <span className="text-2xl flex-shrink-0">📤</span>
                <div>
                  <p className="font-bold text-amber-900">External</p>
                  <p className="text-sm text-slate-700">Bids for contracts/grants. Usual parts: Executive summary, Management, Financials.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-100 to-green-50 rounded-lg border-2 border-green-300">
                <span className="text-2xl flex-shrink-0">📥</span>
                <div>
                  <p className="font-bold text-amber-900">Internal</p>
                  <p className="text-sm text-slate-700">Convince your organisation to accept an idea. Focus on audience, visuals, and the 4Qs: What's the problem? Solution? Can/Should we implement?</p>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard tone="violet" title="Before writing (prep)" icon="🔍">
            <div className="space-y-2">
              {[
                "Talk to beneficiaries; review past proposals/evaluations",
                "Check data; consult experts; run a quick survey/focus group",
                "Define indicators (what will prove success?)"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-3 bg-gradient-to-r from-violet-100 to-purple-50 rounded-lg border-2 border-violet-300">
                  <span className="text-violet-500 flex-shrink-0">✦</span>
                  <p className="text-sm text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Proposal structure */}
        <SectionCard tone="emerald" title="Proposal structure (simple template)" icon="📋">
          <div className="space-y-3">
            {[
              { num: "1", title: "Title & Abstract", desc: "problem, objectives, activities, budget snapshot" },
              { num: "2", title: "Context & Justification", desc: "data and why it matters" },
              { num: "3", title: "Problem → Objectives", desc: "goal (one), objectives (measurable), target group" },
              { num: "4", title: "Methods & Activities", desc: "what you will do" },
              { num: "5", title: "Implementation plan", desc: "timeline, responsibilities, milestones" },
              { num: "6", title: "Resource plan & Budget", desc: "direct vs operational costs; income if any" },
              { num: "7", title: "Management & Team", desc: "roles, partners, capacity" },
              { num: "8", title: "Monitoring & Evaluation (M&E)", desc: "indicators, data, reporting" },
              { num: "9", title: "Annexes", desc: "CVs, data tables, charts, forms" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-emerald-100 to-teal-50 rounded-xl border-2 border-emerald-300">
                <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {item.num}
                </div>
                <div>
                  <span className="font-bold text-emerald-900">{item.title}</span>
                  <span className="text-slate-600"> – {item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Activity & Resource plan */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard tone="cyan" title="Activity plan (mini table)" icon="📅">
            <div className="overflow-x-auto rounded-xl border-2 border-cyan-200 shadow-md">
              <table className="w-full text-left text-sm">
                <thead className="bg-gradient-to-r from-cyan-100 to-blue-100">
                  <tr>
                    <th className="p-3 font-bold text-cyan-900">Activity</th>
                    <th className="p-3 font-bold text-cyan-900">Start</th>
                    <th className="p-3 font-bold text-cyan-900">End</th>
                    <th className="p-3 font-bold text-cyan-900">Owner</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="border-t border-cyan-100 hover:bg-cyan-50 transition-colors">
                    <td className="p-3">Needs assessment & data</td>
                    <td className="p-3">Week 1</td>
                    <td className="p-3">Week 2</td>
                    <td className="p-3 font-medium">Coordinator</td>
                  </tr>
                  <tr className="border-t border-cyan-100 hover:bg-cyan-50 transition-colors">
                    <td className="p-3">Design solution & partners</td>
                    <td className="p-3">Week 2</td>
                    <td className="p-3">Week 3</td>
                    <td className="p-3 font-medium">Team</td>
                  </tr>
                  <tr className="border-t border-cyan-100 hover:bg-cyan-50 transition-colors">
                    <td className="p-3">Implementation sprint 1</td>
                    <td className="p-3">Week 4</td>
                    <td className="p-3">Week 6</td>
                    <td className="p-3 font-medium">Leads</td>
                  </tr>
                  <tr className="border-t border-cyan-100 hover:bg-cyan-50 transition-colors">
                    <td className="p-3">Monitoring & mid review</td>
                    <td className="p-3">Week 6</td>
                    <td className="p-3">Week 6</td>
                    <td className="p-3 font-medium">M&E</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 flex items-center gap-2 text-cyan-700">
              <span>💡</span>
              <span>Tip: A Gantt chart can show overlaps and dependencies.</span>
            </p>
          </SectionCard>

          <SectionCard tone="amber" title="Resource plan (cost sketch)" icon="💰">
            <div className="overflow-x-auto rounded-xl border-2 border-amber-200 shadow-md">
              <table className="w-full text-left text-sm">
                <thead className="bg-gradient-to-r from-amber-100 to-orange-100">
                  <tr>
                    <th className="p-3 font-bold text-amber-900">Item</th>
                    <th className="p-3 font-bold text-amber-900">Unit</th>
                    <th className="p-3 font-bold text-amber-900">Qty</th>
                    <th className="p-3 font-bold text-amber-900">Unit cost</th>
                    <th className="p-3 font-bold text-amber-900">Total</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="border-t border-amber-100 hover:bg-amber-50 transition-colors">
                    <td className="p-3">Venue / Logistics</td>
                    <td className="p-3">day</td>
                    <td className="p-3">1</td>
                    <td className="p-3">—</td>
                    <td className="p-3">—</td>
                  </tr>
                  <tr className="border-t border-amber-100 hover:bg-amber-50 transition-colors">
                    <td className="p-3">Materials / Printing</td>
                    <td className="p-3">lot</td>
                    <td className="p-3">1</td>
                    <td className="p-3">—</td>
                    <td className="p-3">—</td>
                  </tr>
                  <tr className="border-t border-amber-100 hover:bg-amber-50 transition-colors">
                    <td className="p-3">Team time (allowances)</td>
                    <td className="p-3">hours</td>
                    <td className="p-3">—</td>
                    <td className="p-3">—</td>
                    <td className="p-3">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 flex items-center gap-2 text-amber-700">
              <span>📌</span>
              <span>Include both direct costs (linked to activities) and operational costs (overheads).</span>
            </p>
          </SectionCard>
        </div>

        {/* Indicators & M&E */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="Indicators (make them specific)" tone="violet" icon="🎯">
            <div className="space-y-3">
              <p className="font-semibold text-violet-900">Quality, Target group, Place, Quantity, Time:</p>
              {[
                { icon: "📊", label: "Quality", desc: "what changes" },
                { icon: "👥", label: "Target group", desc: "who" },
                { icon: "📍", label: "Place", desc: "where" },
                { icon: "🔢", label: "Quantity", desc: "how much" },
                { icon: "⏰", label: "Time", desc: "by when" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gradient-to-r from-violet-100 to-purple-50 rounded-lg border-2 border-violet-300">
                  <span className="text-xl">{item.icon}</span>
                  <p className="text-sm"><span className="font-bold text-violet-900">{item.label}</span> – {item.desc}</p>
                </div>
              ))}
              <div className="mt-3 p-3 bg-violet-100 rounded-lg border-2 border-violet-200">
                <p className="text-xs font-medium text-violet-800">Example: "Ticket sales reach 500 by 18 Oct; satisfaction score ≥ 4/5."</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Monitoring & reporting" tone="rose" icon="📊">
            <div className="space-y-2">
              {[
                { icon: "📈", text: "Track progress vs. timeline and budget monthly" },
                { icon: "📋", text: "Collect data: counts, surveys, photos, receipts" },
                { icon: "📝", text: "Report schedule: mid‑term review, final report, annexes" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-rose-100 to-pink-50 rounded-lg border-2 border-rose-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Evaluation report */}
        <SectionCard tone="cyan" title="Evaluation report (Food‑fest style)" icon="📈">
          <div className="space-y-3">
            {[
              { title: "Executive summary", desc: "objectives, results, key takeaways" },
              { title: "Objectives & goals", desc: "what you aimed to achieve" },
              { title: "Planning process", desc: "roles, timeline, prep" },
              { title: "Execution", desc: "what happened, challenges" },
              { title: "Budget", desc: "estimated vs actual, revenue, profit/loss" },
              { title: "Lessons learned", desc: "what to change next time" },
              { title: "Recommendations", desc: "practical improvements" },
              { title: "Conclusion", desc: "overall success and impact" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-cyan-100 to-blue-50 rounded-xl border-2 border-cyan-300">
                <div className="flex-shrink-0 w-8 h-8 bg-cyan-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </div>
                <div>
                  <span className="font-bold text-cyan-900">{item.title}</span>
                  <span className="text-slate-600"> – {item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Mini templates */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="One‑page proposal (mini)" tone="slate" icon="⚡">
            <p className="mb-3 font-semibold text-slate-800">Copy this structure for small projects:</p>
            <div className="space-y-2">
              {[
                "Title & 3‑line abstract",
                "Problem & target group",
                "Objectives (2–3, measurable)",
                "Activities & timeline (table)",
                "Budget (summary)",
                "Indicators & risks"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-3 bg-gradient-to-r from-slate-100 to-gray-50 rounded-lg border-2 border-slate-300">
                  <span className="text-slate-500 flex-shrink-0">▸</span>
                  <p className="text-sm text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Budget totals (quick)" tone="orange" icon="💵">
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gradient-to-r from-orange-100 to-amber-50 rounded-lg border-2 border-orange-300">
                <span className="font-semibold text-orange-900">Total expenses:</span>
                <span className="font-mono">______</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gradient-to-r from-orange-100 to-amber-50 rounded-lg border-2 border-orange-300">
                <span className="font-semibold text-orange-900">Total revenue/income:</span>
                <span className="font-mono">______</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gradient-to-r from-orange-200 to-amber-200 rounded-lg border-2 border-orange-400">
                <span className="font-bold text-orange-900">Profit/Loss:</span>
                <span className="font-mono font-bold">revenue − expenses = ______</span>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Self‑Reflection */}
        <SectionCard tone="emerald" title="My Self‑Reflection (Chapter 06)" icon="💭">
          <div className="p-6 bg-white bg-opacity-80 rounded-xl border-2 border-emerald-200">
            <p className="text-base leading-relaxed">I learned to connect problem → objectives → activities → budget, and to measure results with clear indicators. For the next project, I will write a one‑page proposal first, build an activity/resource plan, and keep all receipts and survey data for a strong evaluation report. I will compare estimated vs actual budget and list 3 lessons learned with actions for improvement.</p>
          </div>
        </SectionCard>

        {/* Success Framework */}
        <div className="mt-8 p-6 bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 rounded-2xl border-2 border-emerald-300 shadow-lg relative z-10">
          <h3 className="text-2xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
            <span>🚀</span> Project Success Framework
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-emerald-900 mb-2">📋 Plan</p>
              <p className="text-sm text-slate-700">Strong proposal</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-teal-900 mb-2">🎯 Execute</p>
              <p className="text-sm text-slate-700">Track activities</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-cyan-900 mb-2">📊 Monitor</p>
              <p className="text-sm text-slate-700">Check indicators</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-blue-900 mb-2">✅ Evaluate</p>
              <p className="text-sm text-slate-700">Learn & improve</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}