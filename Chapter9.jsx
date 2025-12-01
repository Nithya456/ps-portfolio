import React from "react";

const chips = [
  "Why table manners",
  "Place settings",
  "Bread & drinks",
  "Napkins & soup",
  "Cutlery styles",
  "Do & Don't at table",
  "Thank-you notes",
  "Self-reflection",
];

const chipStyles = {
  "Why table manners": { wrapper: "border-rose-300 bg-gradient-to-br from-rose-50 to-rose-100 text-rose-900 shadow-sm hover:shadow-md", dot: "bg-rose-500" },
  "Place settings": { wrapper: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 shadow-sm hover:shadow-md", dot: "bg-emerald-500" },
  "Bread & drinks": { wrapper: "border-amber-300 bg-gradient-to-br from-amber-50 to-amber-100 text-amber-900 shadow-sm hover:shadow-md", dot: "bg-amber-500" },
  "Napkins & soup": { wrapper: "border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-900 shadow-sm hover:shadow-md", dot: "bg-cyan-500" },
  "Cutlery styles": { wrapper: "border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-900 shadow-sm hover:shadow-md", dot: "bg-purple-500" },
  "Do & Don't at table": { wrapper: "border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900 shadow-sm hover:shadow-md", dot: "bg-blue-500" },
  "Thank-you notes": { wrapper: "border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 text-pink-900 shadow-sm hover:shadow-md", dot: "bg-pink-500" },
  "Self-reflection": { wrapper: "border-violet-300 bg-gradient-to-br from-violet-50 to-violet-100 text-violet-900 shadow-sm hover:shadow-md", dot: "bg-violet-500" },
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

export default function Chapter9Section() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-amber-50 to-emerald-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Header */}
        <header className="mb-10 relative z-10">
          <div className="inline-block mb-3 px-4 py-1 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full">
            <p className="text-xs uppercase tracking-widest text-white font-bold">Chapter 09</p>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-rose-600 via-amber-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Dining Etiquette & Table Manners
          </h1>
          <p className="mt-3 text-lg text-slate-700 max-w-3xl">
            This lesson showed why table manners are important and how to behave politely during a meal – from place settings and napkins to using cutlery, passing food and ending the meal.
          </p>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {chips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </div>
        </header>

        {/* Why etiquette matters */}
        <SectionCard tone="rose" title="Why table manners matter" icon="🍽️">
          <div className="space-y-4">
            <p className="text-base">
              Eating together is more than just filling our stomach. It is a social ritual where we share food, show respect and make others comfortable. People notice how we behave at the table and often judge our professionalism and upbringing from it.
            </p>
            <div className="grid md:grid-cols-3 gap-3">
              {[
                { icon: "🤝", text: "Show respect", color: "rose" },
                { icon: "💼", text: "Professional image", color: "amber" },
                { icon: "✨", text: "Make others comfortable", color: "emerald" }
              ].map((item, i) => (
                <div key={i} className={`p-4 bg-gradient-to-br from-${item.color}-100 to-${item.color}-50 rounded-lg border-2 border-${item.color}-300 text-center`}>
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-sm font-semibold text-slate-800">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* Place setting & where to start */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard tone="emerald" title="Place settings – where do I begin?" icon="🍴">
            <div className="space-y-3">
              {[
                { icon: "🔄", text: "Modern place setting uses many plates, glasses and utensils" },
                { icon: "👉", text: "General rule: start from the outside and work in for each course" },
                { icon: "🥗", text: "The salad fork is usually the outer fork on the left (in US style) because salad often comes first" },
                { icon: "🎨", text: "A charger or place plate is mainly decorative and protects the tablecloth from food drops" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-gradient-to-r from-emerald-100 to-teal-50 rounded-lg border-2 border-emerald-300">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="amber" title="Bread & drinks – easy memory trick" icon="🥖">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-blue-100 to-cyan-50 rounded-xl border-2 border-blue-300">
                <p className="font-bold text-blue-900 mb-2 text-lg">👋 The b-d Trick</p>
                <p className="text-sm text-slate-700">Make a lowercase <span className="font-semibold">"b"</span> with your left hand and a <span className="font-semibold">"d"</span> with your right hand using thumb and index finger.</p>
                <div className="mt-3 flex justify-around">
                  <div className="text-center">
                    <div className="text-3xl mb-1">👈</div>
                    <p className="font-bold text-blue-900">b = bread</p>
                    <p className="text-xs text-slate-600">left side</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-1">👉</div>
                    <p className="font-bold text-blue-900">d = drink</p>
                    <p className="text-xs text-slate-600">right side</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                {[
                  { icon: "🍞", text: "Break bread or rolls into small pieces and butter only the piece you are eating" },
                  { icon: "🧂", text: "Salt and pepper are 'a couple' – always pass them together, held at the base of the shakers" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-lg border-2 border-amber-300">
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    <p className="text-sm text-slate-700">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Napkins & soup */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard tone="cyan" title="Napkin rules" icon="🧻">
            <div className="space-y-3">
              {[
                { icon: "⏰", text: "After sitting, wait for the host to place their napkin, then place yours on your lap (folded, not crumpled)" },
                { icon: "📍", text: "In informal meals, put your napkin neatly to the left of your plate when you leave the table; in formal settings, place it on your chair" },
                { icon: "🚫", text: "Never use the napkin as a tissue or hide food in it" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-cyan-100 to-blue-50 rounded-lg border-2 border-cyan-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="blue" title="Soup and small rules" icon="🥣">
            <div className="space-y-3">
              {[
                { icon: "🥄", text: "Ladle soup away from you with small, quiet movements" },
                { icon: "☕", text: "Only drink soup from the cup if it is served in a small cup and only clear broth is left" },
                { icon: "📍", text: "When finished, place the spoon on the plate under the bowl, not inside the empty bowl" },
                { icon: "🍋", text: "Lemon in tea: use one hand to squeeze and the other hand to shield so juice does not spray others" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-100 to-cyan-50 rounded-lg border-2 border-blue-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Cutlery styles */}
        <SectionCard tone="purple" title="Holding and using cutlery" icon="🍴">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-5 bg-gradient-to-r from-purple-100 to-pink-50 rounded-xl border-2 border-purple-300">
                <h4 className="font-bold mb-3 text-purple-900 text-lg flex items-center gap-2">
                  <span>✋</span> Two grips
                </h4>
                <div className="space-y-3">
                  <div className="p-3 bg-white rounded-lg">
                    <p className="font-semibold text-purple-900 mb-1">🔪 Scalpel method</p>
                    <p className="text-sm text-slate-700">Hold the knife/fork like a surgeon's scalpel, tines facing down</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="font-semibold text-purple-900 mb-1">✏️ Pencil method</p>
                    <p className="text-sm text-slate-700">Like holding a pencil, resting between fingers</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-gradient-to-r from-pink-100 to-rose-50 rounded-xl border-2 border-pink-300">
                <h4 className="font-bold mb-3 text-pink-900 text-lg flex items-center gap-2">
                  <span>🌍</span> Two dining styles
                </h4>
                <div className="space-y-3">
                  <div className="p-3 bg-white rounded-lg">
                    <p className="font-semibold text-pink-900 mb-1">🇪🇺 Continental / European</p>
                    <p className="text-sm text-slate-700">Cut food and keep fork in left, knife in right; eat with fork tines down</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="font-semibold text-pink-900 mb-1">🇺🇸 American style</p>
                    <p className="text-sm text-slate-700">Cut food, place knife down, switch fork to right hand and eat with tines up</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Do / Don't – quiz highlights */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard tone="emerald" title="Good practice at the table" icon="✅">
            <div className="space-y-3">
              {[
                { icon: "👉", text: "Pass food, condiments, salt and pepper to the right (unless the person asking is on your left)" },
                { icon: "🔍", text: "If you find hair or a foreign object in your food, quietly inform the server and request a new plate" },
                { icon: "💬", text: "If service is poor, speak to the manager rather than scolding the server" },
                { icon: "🤧", text: "If you burp or sneeze, do it as quietly as possible, cover your mouth and turn slightly away" },
                { icon: "👀", text: "If someone else makes a mistake, ignore it instead of correcting them in front of others" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-emerald-100 to-teal-50 rounded-lg border-2 border-emerald-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="orange" title="Things to avoid" icon="🚫">
            <div className="space-y-3">
              {[
                { icon: "🔪", text: "Do not put used knives back on the tablecloth – rest them on the plate" },
                { icon: "🦷", text: "Do not pick your teeth at the table or ask for a toothpick in front of everyone; go to the restroom" },
                { icon: "🍴", text: "Do not crawl under the table to collect dropped cutlery; ask the server for a clean one" },
                { icon: "🪑", text: "Do not rearrange place cards – the host has planned the seating" },
                { icon: "⏰", text: "Do not leave early when you finish eating; wait until the host ends the meal" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-orange-100 to-amber-50 rounded-lg border-2 border-orange-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Finished / resting signals + thank you notes */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard tone="violet" title="Cutlery signals" icon="📍">
            <div className="space-y-4">
              <div className="p-5 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-xl border-2 border-amber-300">
                <p className="font-bold text-amber-900 mb-2 flex items-center gap-2">
                  <span>⏸️</span> Not finished (Resting)
                </p>
                <div className="space-y-2 text-sm text-slate-700">
                  <p><span className="font-semibold">European:</span> Utensils slightly crossed, fork tines down, handles on opposite sides</p>
                  <p><span className="font-semibold">American:</span> Knife and fork form a small "V", handles on the same side</p>
                </div>
              </div>
              <div className="p-5 bg-gradient-to-r from-emerald-100 to-teal-50 rounded-xl border-2 border-emerald-300">
                <p className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                  <span>✅</span> Finished
                </p>
                <p className="text-sm text-slate-700">Place knife and fork parallel at the "4:25" position on the plate, blade facing inward. This signals the server to clear.</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard tone="pink" title="Thank-you notes" icon="💌">
            <div className="space-y-4">
              <p className="text-base">
                A short handwritten thank-you note is powerful. It should be used when someone spends real time or effort on us (for example, hosting a formal dinner or helping with an event).
              </p>
              <div className="space-y-3">
                {[
                  { icon: "👋", text: "Include a greeting and clear thanks" },
                  { icon: "✨", text: "Mention something specific you enjoyed at the meal" },
                  { icon: "⏰", text: "Send it as soon as possible – but better late than never" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-pink-100 to-rose-50 rounded-lg border-2 border-pink-300">
                    <span className="text-2xl flex-shrink-0">{item.icon}</span>
                    <p className="text-sm text-slate-700">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Quick Reference Icons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8 relative z-10">
          {[
            { icon: "🍽️", title: "Respect", desc: "Show courtesy", color: "rose" },
            { icon: "🍴", title: "Outside-In", desc: "Use utensils", color: "emerald" },
            { icon: "🧻", title: "Napkin", desc: "On lap first", color: "cyan" },
            { icon: "💌", title: "Thank You", desc: "Write notes", color: "pink" }
          ].map((item, i) => (
            <div key={i} className={`p-6 bg-gradient-to-br from-${item.color}-100 to-${item.color}-50 rounded-2xl border-2 border-${item.color}-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center`}>
              <div className="text-4xl mb-2">{item.icon}</div>
              <div className={`text-lg font-bold text-${item.color}-900 mb-1`}>{item.title}</div>
              <div className="text-sm text-slate-700">{item.desc}</div>
            </div>
          ))}
        </div>

        {/* Self-reflection */}
        <SectionCard tone="emerald" title="My Self-Reflection (Chapter 09)" icon="💭">
          <div className="p-6 bg-white bg-opacity-80 rounded-xl border-2 border-emerald-200">
            <p className="text-base leading-relaxed">
              Before this lesson I only knew basic table manners. Now I understand how small things like where I place my napkin, how I pass the salt and how I hold my cutlery can affect the way others see me. I also realised that good etiquette is mainly about making others comfortable, not about showing off rules. In future formal dinners or company events I will feel more confident using the correct utensils, napkin rules and "finished" signals. I also plan to write short thank-you notes after important invitations to show appreciation and professionalism.
            </p>
          </div>
        </SectionCard>

        {/* Dining Excellence Framework */}
        <div className="mt-8 p-6 bg-gradient-to-br from-rose-100 via-amber-100 to-emerald-100 rounded-2xl border-2 border-rose-300 shadow-lg relative z-10">
          <h3 className="text-2xl font-bold text-rose-900 mb-4 flex items-center gap-2">
            <span>🍽️</span> Dining Excellence
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-rose-900 mb-2">🎯 Prepare</p>
              <p className="text-sm text-slate-700">Know the rules</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-amber-900 mb-2">🍴 Execute</p>
              <p className="text-sm text-slate-700">Follow etiquette</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-emerald-900 mb-2">🤝 Connect</p>
              <p className="text-sm text-slate-700">Build relationships</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-pink-900 mb-2">💌 Appreciate</p>
              <p className="text-sm text-slate-700">Say thank you</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}