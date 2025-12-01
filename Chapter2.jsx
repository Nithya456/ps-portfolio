import React from "react";

const chips = [
  "CV purpose",
  "Resume vs CV",
  "Structure",
  "ATS keywords",
  "Tailoring",
  "Achievements",
  "Cover letter",
  "Do & Don't",
];

const chipStyles = {
  "CV purpose": { wrapper: "border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900 shadow-sm hover:shadow-md", dot: "bg-blue-500" },
  "Resume vs CV": { wrapper: "border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-900 shadow-sm hover:shadow-md", dot: "bg-purple-500" },
  "Structure": { wrapper: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 shadow-sm hover:shadow-md", dot: "bg-emerald-500" },
  "ATS keywords": { wrapper: "border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 text-orange-900 shadow-sm hover:shadow-md", dot: "bg-orange-500" },
  "Tailoring": { wrapper: "border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-900 shadow-sm hover:shadow-md", dot: "bg-cyan-500" },
  "Achievements": { wrapper: "border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 text-pink-900 shadow-sm hover:shadow-md", dot: "bg-pink-500" },
  "Cover letter": { wrapper: "border-indigo-300 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-900 shadow-sm hover:shadow-md", dot: "bg-indigo-500" },
  "Do & Don't": { wrapper: "border-rose-300 bg-gradient-to-br from-rose-50 to-rose-100 text-rose-900 shadow-sm hover:shadow-md", dot: "bg-rose-500" },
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

export default function Chapter2Section() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Header */}
        <header className="mb-10 relative z-10">
          <div className="inline-block mb-3 px-4 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full">
            <p className="text-xs uppercase tracking-widest text-white font-bold">Chapter 02</p>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            CV & Cover Letter Writing
          </h1>
          <p className="mt-3 text-lg text-slate-700 max-w-3xl">
            Master the art of creating compelling CVs and cover letters that get you noticed by recruiters and pass through ATS systems.
          </p>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {chips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </div>
        </header>

        {/* CV Overview */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="cyan" title="What is a CV?" icon="📄">
            <div className="space-y-4">
              <p className="text-base">A CV (Curriculum Vitae) is a formal 1–2 page document showing education, experience, skills, and achievements. It helps recruiters see your fit quickly.</p>
              <div className="p-4 bg-cyan-100 bg-opacity-60 rounded-xl">
                <p className="font-semibold text-cyan-900 mb-2">📋 Resume vs CV</p>
                <p className="text-sm">A resume is usually shorter and more condensed; some countries use the terms differently.</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard tone="emerald" title="Purpose of a CV" icon="🎯">
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-white bg-opacity-60 rounded-lg">
                <span className="text-2xl">✨</span>
                <div>
                  <p className="font-bold text-emerald-900">First Impression</p>
                  <p className="text-sm">Clear, error‑free writing makes you stand out</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-white bg-opacity-60 rounded-lg">
                <span className="text-2xl">📊</span>
                <div>
                  <p className="font-bold text-emerald-900">Prove Impact</p>
                  <p className="text-sm">Show outcomes with numbers and metrics</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-white bg-opacity-60 rounded-lg">
                <span className="text-2xl">🤖</span>
                <div>
                  <p className="font-bold text-emerald-900">Pass ATS</p>
                  <p className="text-sm">Use keywords from job descriptions</p>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* CV Structure */}
        <SectionCard tone="amber" title="CV Structure" icon="🏗️">
          <p className="mb-5 text-lg font-medium">Follow this common order for maximum impact:</p>
          <div className="space-y-4">
            {[
              { num: "1", icon: "👤", title: "Header", desc: "Name, phone, email, city; optional LinkedIn/GitHub/portfolio" },
              { num: "2", icon: "💡", title: "Profile / Summary", desc: "2–3 lines on strengths and goals tailored to the role" },
              { num: "3", icon: "💼", title: "Experience", desc: "Reverse‑chronological. Title · Company · Dates · Impact bullets" },
              { num: "4", icon: "🎓", title: "Education", desc: "Degree, institute, year, key coursework (optional)" },
              { num: "5", icon: "⚡", title: "Skills", desc: "Technical + soft skills; be honest on levels" },
              { num: "6", icon: "🚀", title: "Projects / Achievements", desc: "Brief bullets with outcomes/metrics" },
              { num: "7", icon: "✨", title: "Extras", desc: "Certifications, extracurriculars, languages, referees (optional/on request)" }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-gradient-to-r from-amber-50 to-white rounded-xl border-2 border-amber-200 hover:border-amber-400 transition-all duration-300">
                <div className="flex-shrink-0 w-10 h-10 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold">
                  {item.num}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{item.icon}</span>
                    <p className="font-bold text-amber-900">{item.title}</p>
                  </div>
                  <p className="text-sm text-slate-700">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Dos & Don'ts */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="CV – Do This ✅" tone="emerald" icon="✓">
            <div className="space-y-3">
              {[
                { icon: "💪", text: "Use action verbs + metrics (e.g., \"Improved load time by 35%\")" },
                { icon: "🎨", text: "Keep layout clean, consistent fonts, adequate white space" },
                { icon: "🎯", text: "Tailor for each job; mirror keywords naturally" },
                { icon: "📏", text: "Limit to 1–2 pages; prioritize relevance" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-emerald-100 bg-opacity-60 rounded-lg hover:bg-opacity-80 transition-all duration-300">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="CV – Avoid ❌" tone="rose" icon="✕">
            <div className="space-y-3">
              {[
                { icon: "❌", text: "Spelling/grammar errors, long paragraphs, tiny fonts" },
                { icon: "🚫", text: "Irrelevant personal data (NIC, marital status, photo) unless asked" },
                { icon: "⚠️", text: "Responsibilities without results; vague claims without proof" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-rose-100 bg-opacity-60 rounded-lg hover:bg-opacity-80 transition-all duration-300">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Cover Letter */}
        <SectionCard tone="blue" title="Cover Letter: Purpose & Structure" icon="✉️">
          <p className="mb-5 text-lg font-medium">A cover letter introduces your CV and shows why you fit this specific role. Keep to one page.</p>
          <div className="space-y-4">
            {[
              { num: "1", color: "blue", title: "Header", desc: "Your details + date + employer details" },
              { num: "2", color: "purple", title: "Opening", desc: "Role you're applying for + where you saw it + a focused hook" },
              { num: "3", color: "pink", title: "Fit Paragraph", desc: "1–2 achievements that match the job's needs" },
              { num: "4", color: "indigo", title: "Why Them", desc: "Show research; align with their goals/products" },
              { num: "5", color: "violet", title: "Close", desc: "Call‑to‑action, availability, polite sign‑off" }
            ].map((item, i) => (
              <div key={i} className={`flex items-start gap-4 p-4 bg-gradient-to-r from-${item.color}-50 to-white rounded-xl border-2 border-${item.color}-300 hover:border-${item.color}-400 transition-all duration-300`}>
                <div className={`flex-shrink-0 w-10 h-10 bg-${item.color}-500 text-white rounded-full flex items-center justify-center font-bold`}>
                  {item.num}
                </div>
                <div>
                  <p className={`font-bold text-${item.color}-900 mb-1`}>{item.title}</p>
                  <p className="text-sm text-slate-700">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Examples */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="Impact Bullet Examples" tone="amber" icon="💥">
            <div className="space-y-3">
              {[
                "Developed React feature that reduced user drop‑off by 18%",
                "Automated test suite with Selenium; cut manual QA time by 40%",
                "Led 4‑member team to deliver e‑commerce MVP in 3 weeks"
              ].map((example, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-lg border-2 border-amber-300">
                  <span className="text-amber-600 font-bold text-lg">→</span>
                  <p className="text-sm font-medium text-slate-800">{example}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Keywords (ATS) – Frontend Example" tone="emerald" icon="🔑">
            <p className="mb-4 text-sm font-medium">Use these keywords naturally in your CV:</p>
            <div className="flex flex-wrap gap-2">
              {["React", "JavaScript", "TypeScript", "Tailwind CSS", "REST/JSON", "Git", "CI/CD", "Jest", "Accessibility", "Responsive design", "API integration"].map((keyword, i) => (
                <span key={i} className="px-3 py-1.5 bg-emerald-100 text-emerald-900 rounded-lg text-xs font-semibold border-2 border-emerald-300">
                  {keyword}
                </span>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Activities */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="Activity – Career Ambitions" tone="purple" icon="🎯">
            <p className="mb-4 font-medium">Write 3 roles you like and 3 you don't, and explain briefly why.</p>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-300">
                <p className="font-bold text-green-900 mb-2">✓ I like to be:</p>
                <div className="space-y-2">
                  <input type="text" placeholder="Role 1..." className="w-full px-3 py-2 rounded border-2 border-green-200 text-sm" />
                  <input type="text" placeholder="Role 2..." className="w-full px-3 py-2 rounded border-2 border-green-200 text-sm" />
                  <input type="text" placeholder="Role 3..." className="w-full px-3 py-2 rounded border-2 border-green-200 text-sm" />
                </div>
              </div>
              <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg border-2 border-red-300">
                <p className="font-bold text-red-900 mb-2">✕ I don't like to be:</p>
                <div className="space-y-2">
                  <input type="text" placeholder="Role 1..." className="w-full px-3 py-2 rounded border-2 border-red-200 text-sm" />
                  <input type="text" placeholder="Role 2..." className="w-full px-3 py-2 rounded border-2 border-red-200 text-sm" />
                  <input type="text" placeholder="Role 3..." className="w-full px-3 py-2 rounded border-2 border-red-200 text-sm" />
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Activity – Cover Letter Practice" tone="cyan" icon="✍️">
            <p className="mb-4 font-medium">Practice with key vocabulary:</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {["advertised", "candidate", "contribute", "apply", "enclosed", "opportunity"].map((word, i) => (
                <span key={i} className="px-3 py-1.5 bg-cyan-100 text-cyan-900 rounded-full text-sm font-semibold">
                  {word}
                </span>
              ))}
            </div>
            <div className="p-4 bg-cyan-50 rounded-lg border-2 border-cyan-200">
              <p className="text-sm text-slate-700 mb-2">💡 <span className="font-semibold">Tip:</span> Complete the gap-fill exercise from your class handout to practice using these words in context.</p>
            </div>
          </SectionCard>
        </div>

        {/* Self‑Reflection */}
        <SectionCard tone="emerald" title="My Self‑Reflection" icon="💭">
          <div className="p-6 bg-white bg-opacity-80 rounded-xl border-2 border-emerald-200">
            <p className="text-base leading-relaxed">Now I understand how to present my skills clearly and prove impact with numbers. I will tailor my CV for each job and keep a simple design. For cover letters, I will mention the role, show 1–2 strong matches, and explain why I want that company. My next step is to update my CV with recent projects and ask a friend to review it.</p>
          </div>
        </SectionCard>

        {/* Quick Reference Card */}
        <div className="mt-8 p-6 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 rounded-2xl border-2 border-indigo-300 shadow-lg relative z-10">
          <h3 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <span>⚡</span> Quick Reference
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-indigo-900 mb-2">📝 CV Length</p>
              <p className="text-sm text-slate-700">1–2 pages maximum</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-purple-900 mb-2">✉️ Cover Letter</p>
              <p className="text-sm text-slate-700">One page only</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="font-bold text-pink-900 mb-2">🎯 Tailor Each Time</p>
              <p className="text-sm text-slate-700">Match job keywords</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}