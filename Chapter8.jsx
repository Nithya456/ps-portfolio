import React from "react";

const chips = [
  "Emotions",
  "Brain & EQ vs IQ",
  "Hard-wired vs learned",
  "Understanding emotions",
  "Managing emotions",
  "Health & decisions",
  "Self-reflection",
];

const chipStyles = {
  "Emotions": { wrapper: "border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 text-pink-900 shadow-sm hover:shadow-md", dot: "bg-pink-500" },
  "Brain & EQ vs IQ": { wrapper: "border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-900 shadow-sm hover:shadow-md", dot: "bg-purple-500" },
  "Hard-wired vs learned": { wrapper: "border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900 shadow-sm hover:shadow-md", dot: "bg-blue-500" },
  "Understanding emotions": { wrapper: "border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-900 shadow-sm hover:shadow-md", dot: "bg-cyan-500" },
  "Managing emotions": { wrapper: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 shadow-sm hover:shadow-md", dot: "bg-emerald-500" },
  "Health & decisions": { wrapper: "border-amber-300 bg-gradient-to-br from-amber-50 to-amber-100 text-amber-900 shadow-sm hover:shadow-md", dot: "bg-amber-500" },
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

export default function Chapter8Section() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Header */}
        <header className="mb-10 relative z-10">
          <div className="inline-block mb-3 px-4 py-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full">
            <p className="text-xs uppercase tracking-widest text-white font-bold">Chapter 08</p>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Emotional Intelligence (EI)
          </h1>
          <p className="mt-3 text-lg text-slate-700 max-w-3xl">
            This lesson explained what emotions are, how the brain handles them, and how emotional intelligence helps us in study, work and daily life.
          </p>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {chips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </div>
        </header>

        {/* Emotions basics */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="cyan" title="What are emotions?" icon="💭">
            <p className="mb-4">
              An emotion is a complex psychological state. It includes how we feel, what happens in our body and how we behave.
            </p>
            <div className="space-y-3">
              {[
                { icon: "🎭", title: "Feeling / subjective experience", desc: "the inside feeling (sad, happy, angry, afraid)" },
                { icon: "❤️", title: "Physiological response", desc: "body reactions such as heartbeat, sweating, tight muscles" },
                { icon: "🗣️", title: "Behavioural / social response", desc: "facial expressions, voice, posture, actions" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-cyan-100 to-blue-50 rounded-lg border-2 border-cyan-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-bold text-cyan-900 mb-1">{item.title}</p>
                    <p className="text-sm text-slate-700">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="emerald" title="Hard-wired vs taught emotions" icon="🧬">
            <p className="mb-4 text-sm">
              Some emotions are inborn. Others we learn from family, culture and experience.
            </p>
            <div className="space-y-3">
              <div className="p-4 bg-gradient-to-r from-blue-100 to-cyan-50 rounded-lg border-2 border-blue-300">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">⚡</span>
                  <p className="font-bold text-blue-900">Hard-wired</p>
                </div>
                <p className="text-sm text-slate-700">Sadness, joy, disgust, anger, surprise, fear</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-emerald-100 to-teal-50 rounded-lg border-2 border-emerald-300">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">🌱</span>
                  <p className="font-bold text-emerald-900">Taught / social</p>
                </div>
                <p className="text-sm text-slate-700">Humility, forgiveness, empathy, optimism, compassion, shame, pride, gratitude</p>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Brain & EQ vs IQ */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <SectionCard tone="amber" title="The emotional brain" icon="🧠">
            <div className="space-y-3">
              {[
                { icon: "⚡", title: "Limbic system & amygdala", desc: "Emotion centre, fast 'fight or flight' reactions" },
                { icon: "👔", title: "Prefrontal cortex", desc: "The 'CEO' of the brain – planning, judgement, self-control" },
                { icon: "🎢", title: "Teenage brain", desc: "Often reacts more from the amygdala, so moods and behaviour can swing quickly" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-amber-100 to-yellow-50 rounded-lg border-2 border-amber-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-bold text-amber-900 mb-1">{item.title}</p>
                    <p className="text-sm text-slate-700">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="purple" title="EQ vs IQ" icon="🎯">
            <div className="space-y-3">
              <div className="p-5 bg-gradient-to-r from-blue-100 to-cyan-50 rounded-xl border-2 border-blue-300">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">📚</span>
                  <p className="font-bold text-blue-900 text-lg">IQ</p>
                </div>
                <p className="text-sm text-slate-700">Thinking skills, logic, problem solving. Helps us learn content.</p>
              </div>
              <div className="p-5 bg-gradient-to-r from-purple-100 to-pink-50 rounded-xl border-2 border-purple-300">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">❤️</span>
                  <p className="font-bold text-purple-900 text-lg">EQ / EI</p>
                </div>
                <p className="text-sm text-slate-700">Ability to recognise and manage emotions in ourselves and others to reach good outcomes.</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-emerald-100 to-teal-50 rounded-lg border-2 border-emerald-300">
                <p className="text-sm text-slate-700">💡 <span className="font-semibold">Key insight:</span> IQ helps us enter a field; EI helps us grow, lead and work with people. EI can be improved through practice at any age.</p>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* EI abilities */}
        <SectionCard tone="pink" title="Four main abilities of Emotional Intelligence" icon="🎨">
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { num: "1", icon: "👁️", title: "Perceiving emotions", desc: "Notice feelings in self and others (faces, tone, body language)", color: "blue" },
              { num: "2", icon: "💡", title: "Using emotions", desc: "Use feelings to focus, be creative and solve problems (e.g. mild stress can push us to act)", color: "purple" },
              { num: "3", icon: "🧩", title: "Understanding emotions", desc: "Know what triggers feelings, how they can mix and change over time", color: "cyan" },
              { num: "4", icon: "🎭", title: "Managing emotions", desc: "Stay open to feelings but respond in a wise, controlled way", color: "emerald" }
            ].map((item, i) => (
              <div key={i} className={`p-5 bg-gradient-to-br from-${item.color}-100 to-${item.color}-50 rounded-xl border-2 border-${item.color}-300`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 bg-${item.color}-500 text-white rounded-full flex items-center justify-center font-bold`}>
                    {item.num}
                  </div>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <p className="font-bold text-slate-900 mb-2">{item.title}</p>
                <p className="text-sm text-slate-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Emotions, health & decisions */}
        <div className="grid md:grid-cols-2 gap-6 my-8 relative z-10">
          <SectionCard tone="rose" title="Emotions, health and others" icon="❤️">
            <div className="space-y-3">
              {[
                { icon: "⚠️", text: "Long-term negative states (chronic anger, fear, stress) can harm the heart and immune system" },
                { icon: "✨", text: "Positive emotions support better health and stronger relationships" },
                { icon: "🔄", text: "Emotions are contagious – our mood can spread to people around us (emotional contagion)" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-rose-100 to-pink-50 rounded-lg border-2 border-rose-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard tone="orange" title="Gut feelings & decision making" icon="🤔">
            <p className="mb-4 text-sm">
              The brain does a lot of work unconsciously before we "decide". A gut feeling is often the result of these quick emotional calculations.
            </p>
            <div className="space-y-3">
              {[
                { icon: "⚡", text: "The brain quickly checks rewards, risks and past experiences" },
                { icon: "🎯", text: "Emotions give each option a value (good / bad / dangerous / exciting) and guide our choice" },
                { icon: "⚖️", text: "Wise decisions blend emotion and thinking – not emotion alone and not logic alone" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gradient-to-r from-orange-100 to-amber-50 rounded-lg border-2 border-orange-300">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <p className="text-sm text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Managing emotions in daily life */}
        <SectionCard tone="violet" title="Managing strong emotions – simple steps" icon="🛠️">
          <div className="space-y-3">
            {[
              { num: "1", icon: "⏸️", title: "Pause", desc: "Notice the feeling; name it (e.g. 'I feel angry and embarrassed')" },
              { num: "2", icon: "🌬️", title: "Breathe & ground", desc: "Slow breathing, short break, drink water" },
              { num: "3", icon: "💭", title: "Think", desc: "Ask: what triggered this? what is the real problem? what outcome do I want?" },
              { num: "4", icon: "💬", title: "Choose a response", desc: "Speak calmly, ask for time, or use 'I' statements instead of blaming" },
              { num: "5", icon: "📝", title: "Reflect later", desc: "What did I learn? what can I do differently next time?" }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-5 bg-gradient-to-r from-violet-100 to-purple-50 rounded-xl border-2 border-violet-300">
                <div className="flex-shrink-0 w-10 h-10 bg-violet-500 text-white rounded-full flex items-center justify-center font-bold">
                  {item.num}
                </div>
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="font-bold text-violet-900 mb-1">{item.title}</p>
                  <p className="text-sm text-slate-700">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* EI at uni / work */}
        <SectionCard tone="blue" title="Why EI matters for students and work" icon="🎓">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: "🤝", title: "Teamwork", desc: "Collaboration, conflict handling, customer service", color: "blue" },
              { icon: "👔", title: "Leadership", desc: "Understanding people, motivating them, staying calm under pressure", color: "purple" },
              { icon: "💪", title: "Stress Management", desc: "Handle exams, deadlines, internships, new environments", color: "emerald" }
            ].map((item, i) => (
              <div key={i} className={`p-5 bg-gradient-to-br from-${item.color}-100 to-${item.color}-50 rounded-xl border-2 border-${item.color}-300 hover:scale-105 transition-all duration-300 text-center`}>
                <div className="text-4xl mb-3">{item.icon}</div>
                <p className="font-bold text-slate-900 mb-2">{item.title}</p>
                <p className="text-sm text-slate-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Self-reflection */}
        <SectionCard tone="emerald" title="My Self-Reflection (Chapter 08)" icon="💭">
          <div className="p-6 bg-white bg-opacity-80 rounded-xl border-2 border-emerald-200">
            <p className="text-base leading-relaxed">
              This session helped me understand that emotions are not random; they follow patterns in the brain and body. I realised that sometimes I react from emotion first and think later, especially when I am stressed or feel criticised. From now on, I want to pause, name my feelings and respond more calmly. I also plan to practise empathy by asking myself how the other person might feel before I speak. Building emotional intelligence will help me work better in teams, handle pressure during exams and be more prepared for future workplace situations.
            </p>
          </div>
        </SectionCard>

        {/* EI Success Framework */}
        <div className="mt-8 p-6 bg-gradient-to-br from-pink-100 via-purple-100 to-cyan-100 rounded-2xl border-2 border-pink-300 shadow-lg relative z-10">
          <h3 className="text-2xl font-bold text-pink-900 mb-4 flex items-center gap-2">
            <span>❤️</span> Emotional Intelligence Journey
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-pink-900 mb-2">👁️ Perceive</p>
              <p className="text-sm text-slate-700">Recognize feelings</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-purple-900 mb-2">🧩 Understand</p>
              <p className="text-sm text-slate-700">Know triggers</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-cyan-900 mb-2">🎭 Manage</p>
              <p className="text-sm text-slate-700">Respond wisely</p>
            </div>
            <div className="p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              <p className="font-bold text-emerald-900 mb-2">✨ Grow</p>
              <p className="text-sm text-slate-700">Practice daily</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}