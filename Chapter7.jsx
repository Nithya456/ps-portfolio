import React, { useState } from "react";

// ---- import your photos (put the files in src/assets/) ----
// rename paths if your folder differs
import F1 from "../../assets/F1.jpeg";
import F2 from "../../assets/F2.jpeg";
import F3 from "../../assets/F3.jpeg";
import F4 from "../../assets/F4.jpeg";

const photos = [
  { src: F1, alt: "front banner" },
  { src: F2, alt: "Team pic" },
  { src: F3, alt: "Food preparation" },
  { src: F4, alt: "Children eating" },
];

const chips = ["Event planning", "Charity", "Roles"];

const chipStyles = {
  "Event planning": { wrapper: "border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900 shadow-sm hover:shadow-md", dot: "bg-blue-500" },
  "Charity": { wrapper: "border-rose-300 bg-gradient-to-br from-rose-50 to-rose-100 text-rose-900 shadow-sm hover:shadow-md", dot: "bg-rose-500" },
  "Roles": { wrapper: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 shadow-sm hover:shadow-md", dot: "bg-emerald-500" },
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

export default function Chapter7Section() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openLightbox = (i) => { setIndex(i); setOpen(true); };
  const prev = () => setIndex((i) => (i - 1 + photos.length) % photos.length);
  const next = () => setIndex((i) => (i + 1) % photos.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Header */}
        <header className="mb-10 relative z-10">
          <div className="inline-block mb-3 px-4 py-1 bg-gradient-to-r from-rose-500 to-emerald-500 rounded-full">
            <p className="text-xs uppercase tracking-widest text-white font-bold">Chapter 07</p>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-rose-600 via-pink-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Evening Tea Donation Project
          </h1>
          <p className="mt-3 text-lg text-slate-700 max-w-3xl">
            Our team of nine participants prepared a charity mission to support Sri Jinananda Children's Home, located at Sri Sugatha Viharaya, No. 1, Dharmarama Road, Colombo.
          </p>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {chips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </div>
        </header>

        {/* Key details */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="cyan" title="Objectives" icon="🎯">
            <ul className="space-y-3">
              {[
                "Identifying the real needs of the Children's home and planning a suitable donation activity",
                "Collecting funds and purchasing food items according to the number of children and staff",
                "Successfully conducting the evening tea program as a group"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 p-3 bg-gradient-to-r from-cyan-100 to-blue-50 rounded-lg border-2 border-cyan-300">
                  <span className="text-cyan-600 flex-shrink-0 font-bold">•</span>
                  <span className="text-sm text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard tone="emerald" title="Planning and Preparation" icon="📋">
            <ul className="space-y-3">
              {[
                "Before proceeding, our team contacted the administration of Sri Jinanda Children's Home to discuss their needs and confirm a suitable date and time for our visits",
                "The management was very supportive and informed us that they would appreciate an evening tea session for the children",
                "We planned for 75 servings in total (65 children + 10 staff members) to ensure everyone received refreshments",
                "Our group also divided responsibilities among members for purchasing, packing, transportation, and serving. This helped ensure smooth coordination and time management"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 p-3 bg-gradient-to-r from-emerald-100 to-teal-50 rounded-lg border-2 border-emerald-300">
                  <span className="text-emerald-600 flex-shrink-0 font-bold">•</span>
                  <span className="text-sm text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>

        {/* Gallery */}
        <SectionCard tone="violet" title="Photo Gallery" icon="📸">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {photos.map((p, i) => (
              <button
                key={i}
                className="group relative rounded-xl overflow-hidden border-2 border-violet-300 bg-violet-100 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
                onClick={() => openLightbox(i)}
                aria-label={`Open image ${i + 1}`}
              >
                <img src={p.src} alt={p.alt} className="h-48 md:h-56 w-full object-cover" />
                <span className="absolute inset-0 hidden group-hover:flex items-center justify-center bg-black/40 text-white text-sm font-semibold">
                  <span className="flex items-center gap-2">
                    <span>🔍</span>
                    Click to view
                  </span>
                </span>
              </button>
            ))}
          </div>
        </SectionCard>

        {/* Simple lightbox */}
        {open && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4">
            <button 
              className="absolute top-6 right-6 w-12 h-12 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center text-white text-3xl font-bold transition-all duration-300" 
              onClick={() => setOpen(false)} 
              aria-label="Close"
            >
              ×
            </button>
            <button 
              className="absolute left-6 md:left-10 w-12 h-12 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center text-white text-3xl font-bold transition-all duration-300" 
              onClick={prev} 
              aria-label="Previous"
            >
              ‹
            </button>
            <img src={photos[index].src} alt={photos[index].alt} className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-2xl" />
            <button 
              className="absolute right-6 md:right-10 w-12 h-12 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center text-white text-3xl font-bold transition-all duration-300" 
              onClick={next} 
              aria-label="Next"
            >
              ›
            </button>
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full">
              <p className="text-white text-sm font-medium">{index + 1} / {photos.length}</p>
            </div>
          </div>
        )}

        {/* Quick results */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard title="What went well" tone="emerald" icon="✅">
            <ul className="space-y-3">
              {[
                { icon: "📊", text: "Strong planning and organization with advance coordination, clear role division, and buffer quantities ensured smooth execution" },
                { icon: "💰", text: "Complete financial transparency maintained through equal contributions, detailed budgeting, and official receipts from all vendors" },
                { icon: "🤝", text: "Team demonstrated excellent solidarity when one ill member still contributed financially and remaining eight successfully delivered the event" }
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-emerald-100 to-teal-50 rounded-lg border-2 border-emerald-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <span className="text-sm text-slate-700">{item.text}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="What to improve next time" tone="amber" icon="💡">
            <ul className="space-y-3">
              {[
                { icon: "⏰", text: "Schedule with more buffer time and consider weekend dates to better accommodate members' class and work commitments" },
                { icon: "📝", text: "Collect specific feedback and testimonials from staff and children to measure impact beyond observing smiles and appreciation" },
                { icon: "🏥", text: "Establish clear health protocols and food safety procedures before events to handle illness situations and ensure safe transportation" }
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-lg border-2 border-amber-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <span className="text-sm text-slate-700">{item.text}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8 relative z-10">
          {[
            { icon: "👥", number: "9", label: "Team Members", color: "blue" },
            { icon: "🍵", number: "75", label: "Servings", color: "rose" },
            { icon: "👶", number: "65", label: "Children", color: "emerald" },
            { icon: "❤️", number: "100%", label: "Success", color: "purple" }
          ].map((stat, i) => (
            <div key={i} className={`p-6 bg-gradient-to-br from-${stat.color}-100 to-${stat.color}-50 rounded-2xl border-2 border-${stat.color}-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center`}>
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className={`text-3xl font-bold text-${stat.color}-900 mb-1`}>{stat.number}</div>
              <div className="text-sm text-slate-700 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Self‑Reflection */}
        <SectionCard tone="emerald" title="My Self‑Reflection (Chapter 07)" icon="💭">
          <div className="p-6 bg-white bg-opacity-80 rounded-xl border-2 border-emerald-200">
            <p className="text-base leading-relaxed">
              This charity project taught me that meaningful community service requires more than good intentions—it demands careful planning, teamwork, and accountability. Seeing the genuine joy on the children's faces at Sri Jinananda Children's Home reminded me how small collective efforts can create significant impact. While we successfully navigated challenges like scheduling conflicts and a team member's illness, I learned the importance of better time management and seeking deeper, sustained engagement with communities rather than one-time donations. This experience reinforced that social responsibility is not just an academic exercise but a lifelong practice of empathy and action that helps develop essential professional skills while making a real difference in others' lives.
            </p>
          </div>
        </SectionCard>

        {/* Project Success Framework */}
        <div className="mt-8 p-6 bg-gradient-to-br from-rose-100 via-pink-100 to-emerald-100 rounded-2xl border-2 border-rose-300 shadow-lg relative z-10">
          <h3 className="text-2xl font-bold text-rose-900 mb-4 flex items-center gap-2">
            <span>❤️</span> Charity Project Impact
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-blue-900 mb-2">🎯 Plan</p>
              <p className="text-sm text-slate-700">Identify needs</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-purple-900 mb-2">🤝 Coordinate</p>
              <p className="text-sm text-slate-700">Organize team</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-rose-900 mb-2">❤️ Execute</p>
              <p className="text-sm text-slate-700">Deliver with care</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-emerald-900 mb-2">✨ Reflect</p>
              <p className="text-sm text-slate-700">Learn & improve</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}