"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Gamepad2, Trophy, Zap, Award, RotateCcw, 
  ArrowLeft, Code2, Database, Rocket, GraduationCap, 
  Sparkles, ChevronRight, Check, X, FileText, Mail
} from "lucide-react";
import Link from "next/link";

export default function DeveloperQuestGame() {
  const [xp, setXp] = useState(500);
  const [completedQuests, setCompletedQuests] = useState([]);
  const [activeQuest, setActiveQuest] = useState(1);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showToast, setShowToast] = useState(null);

  const quests = [
    {
      id: 1,
      level: "Level 1",
      title: "The Wireframe & UX Discovery",
      icon: <Sparkles className="text-[#4361ee]" size={18} />,
      points: 300,
      description: "A client needs an e-commerce dashboard. What is the optimal UX design strategy?",
      options: [
        { id: "A", text: "Start writing backend SQL code immediately without wireframes.", correct: false, note: "Risks major scope rework without aligned requirements." },
        { id: "B", text: "Prototype wireframes and design tokens in Figma, validating user flows first.", correct: true, note: "Correct! That's Joshua's exact Figma-to-code design engineering methodology." },
        { id: "C", text: "Copy an unverified template without responsive viewport testing.", correct: false, note: "Causes mobile layout breaks and inconsistent styling." },
      ]
    },
    {
      id: 2,
      level: "Level 2",
      title: "React & Modern Frontend Architecture",
      icon: <Code2 className="text-[#4361ee]" size={18} />,
      points: 400,
      description: "How does Joshua deliver lightning-fast page transitions and optimal bundle sizes in React & Next.js App Router?",
      options: [
        { id: "A", text: "By using server components by default, client components at leaf nodes, and optimized Tailwind CSS.", correct: true, note: "Spot on! Minimizes the JavaScript payload sent to the client browser." },
        { id: "B", text: "By importing 50 different heavyweight external CSS frameworks simultaneously.", correct: false, note: "Bloats bundle size and degrades initial load time." },
        { id: "C", text: "By disabling client-side routing completely.", correct: false, note: "Loses single-page application fluidity." },
      ]
    },
    {
      id: 3,
      level: "Level 3",
      title: "Database Indexing & Query Optimization",
      icon: <Database className="text-[#4361ee]" size={18} />,
      points: 400,
      description: "A high-traffic query on a 500k-row table is taking 450ms. How do we optimize it?",
      options: [
        { id: "A", text: "Restart the database server every 10 minutes.", correct: false, note: "Causes frequent downtime and connection drops." },
        { id: "B", text: "Add a composite B-Tree Index on the queried foreign keys and filter columns.", correct: true, note: "Excellent! Query execution drops from 450ms to under 5ms." },
        { id: "C", text: "Fetch all 500k rows to the frontend and filter using JavaScript.", correct: false, note: "Exhausts client browser memory and crashes the tab." },
      ]
    },
    {
      id: 4,
      level: "Level 4",
      title: "Production Launchpad",
      icon: <Rocket className="text-[#2f5df5]" size={18} />,
      points: 500,
      description: "You are preparing to deploy full-stack applications. What verification steps ensure zero downtime?",
      options: [
        { id: "A", text: "Run linting, verify the production build, and deploy cleanly.", correct: true, note: "Verified! Every build ships linted and tested." },
        { id: "B", text: "Push untested code straight to production on Friday night.", correct: false, note: "Classic pitfall leading to broken builds." },
      ]
    },
    {
      id: 5,
      level: "Boss Level",
      title: "Ready to Build Together",
      icon: <GraduationCap className="text-[#2f5df5]" size={18} />,
      points: 600,
      description: "UMN B.IT graduate (GPA 3.59) currently shipping software at PT. Eagle Indo Pharma. Ready to collaborate?",
      options: [
        { id: "A", text: "Yes! Solid full-stack experience, clean UI craft, and production habits.", correct: true, note: "Quest Complete!" },
      ]
    }
  ];

  const triggerReward = (questId, points, title) => {
    if (!completedQuests.includes(questId)) {
      setCompletedQuests((prev) => [...prev, questId]);
      setXp((prev) => prev + points);
      setShowToast(`+${points} XP: Unlocked "${title}"!`);
      setTimeout(() => setShowToast(null), 3000);
    }
  };

  const handleSelectOption = (quest, opt) => {
    setSelectedAnswers((prev) => ({ ...prev, [quest.id]: opt.id }));
    if (opt.correct) {
      triggerReward(quest.id, quest.points, quest.title);
    }
  };

  const resetGame = () => {
    setXp(500);
    setCompletedQuests([]);
    setSelectedAnswers({});
    setActiveQuest(1);
    setShowToast("Quest reset to Level 1.");
    setTimeout(() => setShowToast(null), 2500);
  };

  const currentLevelLabel = xp >= 2400 
    ? "Senior Full Stack Architect" 
    : xp >= 1700 
    ? "Production Lead Engineer" 
    : xp >= 1100 
    ? "Full Stack Specialist" 
    : "Junior Software Engineer";

  return (
    <div className="w-full bg-[#f6f4ee] text-[#141c2f] py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden border-y border-[#e5e1d5]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-[#2f5df5]/[0.06] rounded-full blur-[100px] pointer-events-none" />

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-[#141c2f] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2"
          >
            <Zap size={15} className="text-[#fbbf24]" />
            <span>{showToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex items-center justify-between gap-3 mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141c2f] hover:text-[#2f5df5] bg-white px-3.5 py-2 rounded-full border border-[#dfdbd0] transition-colors"
          >
            <ArrowLeft size={14} /> Back to Studio
          </Link>

          <button
            onClick={resetGame}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526076] hover:text-[#141c2f] bg-white px-3.5 py-2 rounded-full border border-[#dfdbd0] transition-colors cursor-pointer"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>

        {/* Player HUD */}
        <div className="bg-white border border-[#e3dfd4] rounded-3xl p-5 sm:p-7 shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#ece8dc]">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#2f5df5] flex items-center justify-center text-white shrink-0">
                <Gamepad2 size={24} />
              </div>
              <div>
                <span className="text-[11px] font-bold text-[#2f5df5] uppercase tracking-wider">Player 1</span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#141c2f]">Joshua Hotama</h3>
                <p className="text-[#526076] text-xs font-medium">{currentLevelLabel}</p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <div className="inline-flex items-center gap-1.5 text-[#141c2f] font-mono font-bold text-lg sm:text-2xl">
                <Zap size={18} className="text-[#e5930b]" /> {xp.toLocaleString()}{" "}
                <span className="text-xs text-[#647187] font-sans">/ 2,700 XP</span>
              </div>
              <p className="text-[11px] text-[#647187] mt-0.5">
                Cleared: {completedQuests.length} of {quests.length}
              </p>
            </div>
          </div>

          <div className="pt-4">
            <div className="w-full h-2.5 bg-[#efece3] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "18%" }}
                animate={{ width: `${Math.min(100, (xp / 2700) * 100)}%` }}
                transition={{ duration: 0.4 }}
                className="h-full bg-[#2f5df5] rounded-full"
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-[#647187] mt-2 font-mono">
              <span>UMN B.IT</span>
              <span>18 Shipped Projects</span>
              <span>GPA 3.59</span>
            </div>
          </div>
        </div>

        {/* Quest Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
          {quests.map((q) => {
            const isDone = completedQuests.includes(q.id);
            const isCurrent = activeQuest === q.id;
            return (
              <button
                key={q.id}
                onClick={() => setActiveQuest(q.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border cursor-pointer ${
                  isCurrent
                    ? "bg-[#141c2f] text-white border-[#141c2f]"
                    : isDone
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-white text-[#526076] border-[#e2dfd5] hover:text-[#141c2f]"
                }`}
              >
                {isDone ? <Check size={14} className="text-emerald-600" /> : q.icon}
                <span>{q.level}</span>
              </button>
            );
          })}
        </div>

        {/* Active Mission */}
        {quests
          .filter((q) => q.id === activeQuest)
          .map((quest) => {
            const isCompleted = completedQuests.includes(quest.id);
            const chosen = selectedAnswers[quest.id];

            return (
              <motion.div
                key={quest.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="bg-white border border-[#e3dfd4] rounded-3xl p-5 sm:p-8 shadow-sm mb-6"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="text-[11px] font-bold text-[#2f5df5] uppercase tracking-wider">
                      {quest.level}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#141c2f] mt-1">
                      {quest.title}
                    </h2>
                  </div>
                  <span className="text-xs font-mono font-bold bg-[#eff3ff] text-[#2f5df5] px-3 py-1 rounded-full shrink-0">
                    +{quest.points} XP
                  </span>
                </div>

                <p className="text-[#425066] text-xs sm:text-sm leading-relaxed mb-6">
                  {quest.description}
                </p>

                <div className="space-y-3">
                  {quest.options.map((opt) => {
                    const isSelected = chosen === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption(quest, opt)}
                        className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border text-xs sm:text-sm transition-all flex items-start gap-3 cursor-pointer ${
                          isSelected && opt.correct
                            ? "bg-emerald-50 border-emerald-400 text-[#141c2f]"
                            : isSelected && !opt.correct
                            ? "bg-rose-50 border-rose-300 text-[#141c2f]"
                            : "bg-[#f9f8f4] hover:bg-[#eff3ff] border-[#e6e2d6] text-[#141c2f]"
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                            isSelected && opt.correct
                              ? "bg-emerald-500 text-white"
                              : isSelected && !opt.correct
                              ? "bg-rose-500 text-white"
                              : "bg-white border border-[#dfdbd0] text-[#526076]"
                          }`}
                        >
                          {isSelected && opt.correct ? (
                            <Check size={14} />
                          ) : isSelected && !opt.correct ? (
                            <X size={14} />
                          ) : (
                            opt.id
                          )}
                        </span>
                        <div className="flex-1">
                          <p className="font-semibold leading-snug">{opt.text}</p>
                          {isSelected && (
                            <p
                              className={`text-[11px] mt-1 font-semibold ${
                                opt.correct ? "text-emerald-700" : "text-rose-600"
                              }`}
                            >
                              {opt.note}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {isCompleted && activeQuest < quests.length && (
                  <div className="mt-6 pt-5 border-t border-[#ece8dc] flex justify-end">
                    <button
                      onClick={() => setActiveQuest((prev) => prev + 1)}
                      className="bg-[#2f5df5] hover:bg-[#2249cc] text-white text-xs font-bold px-4 py-2.5 rounded-full flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Next: {quests[activeQuest].level}</span>
                      <ChevronRight size={15} />
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}

        {/* Badges */}
        <div className="bg-white border border-[#e3dfd4] rounded-3xl p-5 sm:p-7 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-[#647187] uppercase tracking-wider mb-4">
            <Trophy size={15} className="text-[#e5930b]" /> Badges
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 1, icon: Sparkles, title: "Figma Prototyper", sub: "Level 1" },
              { id: 2, icon: Code2, title: "React Architect", sub: "Level 2" },
              { id: 3, icon: Database, title: "SQL Optimizer", sub: "Level 3" },
              { id: 5, icon: GraduationCap, title: "UMN '25", sub: "Boss Level" },
            ].map(({ id, icon: Icon, title, sub }) => {
              const unlocked = completedQuests.includes(id);
              return (
                <div
                  key={id}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    unlocked
                      ? "bg-[#eff3ff] border-[#c8d8fc] text-[#141c2f]"
                      : "bg-[#f9f8f4] border-[#ece8dc] text-[#9aa5b8]"
                  }`}
                >
                  <Icon
                    size={20}
                    className={`mb-1.5 ${unlocked ? "text-[#2f5df5]" : "text-[#c3cbd9]"}`}
                  />
                  <p className="text-xs font-bold">{title}</p>
                  <p className="text-[10px] opacity-75">{sub}</p>
                </div>
              );
            })}
          </div>

          {completedQuests.length === quests.length && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-6 rounded-2xl bg-[#f3f6ff] border border-[#d6e0fb] text-center"
            >
              <div className="w-11 h-11 bg-[#2f5df5] rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Award size={22} className="text-white" />
              </div>
              <h4 className="text-lg font-extrabold text-[#141c2f]">Quest Completed!</h4>
              <p className="text-xs text-[#526076] max-w-md mx-auto mt-1 mb-4">
                Thanks for playing through Joshua&apos;s workflow.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                <a
                  href="/assets/cv/CV_Joshua.pdf"
                  download="CV_Joshua_Hotama.pdf"
                  className="bg-[#2f5df5] text-white text-xs font-bold px-4 py-2.5 rounded-full hover:bg-[#2249cc] inline-flex items-center gap-1.5"
                >
                  <FileText size={14} /> Download CV
                </a>
                <Link
                  href="/#contact"
                  className="bg-white text-[#141c2f] border border-[#dfdbd0] text-xs font-bold px-4 py-2.5 rounded-full hover:bg-[#f6f4ee] inline-flex items-center gap-1.5"
                >
                  <Mail size={14} /> Contact
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
