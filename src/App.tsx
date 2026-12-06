
import { useState } from 'react'
import CodingQuiz from "./CodingQuiz";
import VivaGenerator from './VivaGenerator'
import Leaderboard from "./Leaderboard";
import LearnProgramming from './LearnProgramming'
import CodeEditor from './CodeEditor'
import ResumeBuilder from './ResumeBuilder'
import SettingsPage from './Settings'
import ProgressTracker from './ProgressTracker'
import CodeExplainer from './CodeExplainer'
import CodingChatbot from './CodingChatbot'
import BugDetector from './BugDetector'
import CodeOptimizer from './CodeOptimizer'
import ProjectGenerator from './ProjectGenerator'
import InterviewPrep from './InterviewPrep'

import {
  LayoutDashboard, Code2, BrainCircuit, Trophy,
  BookOpen, Settings, Search, Bell, ChevronRight,FileUser ,
  Terminal, Zap, Target, Clock, ArrowUpRight,FolderCode ,  MessageCircle,
  Menu, X, Sparkles, Bug
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Code Editor', icon: Code2 },
  { name: 'AI Resume Builder', icon: FileUser },
  { name: 'AI Viva Generator', icon: BrainCircuit },
  { name: 'Coding Quiz', icon: Target },
  { name: 'Learn Programming', icon: BookOpen },
  { name: 'Leaderboard', icon: Trophy },
  { name: 'Progress Tracker', icon: Target },
  { name: 'AI Coding Chatbot', icon: MessageCircle },
  { name: 'AI Project Generator', icon: FolderCode },
  { name: 'AI Interview Prep', icon: Target },
{ name: 'AI Code Explainer', icon: BrainCircuit },
{ name: 'AI Code Optimizer', icon: Zap },
{ name: 'AI Bug Detector', icon: Bug },
]

function App() {
  const [active, setActive] = useState('Dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  const stats = [
    { title: 'Problems Solved', value: '128', change: '+12 this week', icon: Code2 },
    { title: 'Viva Questions', value: '245', change: '+35 this week', icon: BrainCircuit },
    { title: 'Quiz Score', value: '86%', change: '+8% this month', icon: Target },
    { title: 'Learning Hours', value: '42.5h', change: '+5.2h this week', icon: Clock },
  ]

  const activities = [
    { title: 'Java Fundamentals Quiz', category: 'Programming', time: '2 hours ago', score: '92%' },
    { title: 'Python Viva Practice', category: 'AI Viva', time: 'Yesterday', score: '88%' },
    { title: 'Array Problems', category: 'DSA Practice', time: '2 days ago', score: '100%' },
  ]

  return (
    <div className="min-h-screen bg-[#080b14] text-white flex">

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#0d1220] border-r border-white/[0.07] p-5 flex flex-col transition-transform duration-300 ${
        menuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>

        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Code2 size={23} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide">CodeVerse</h1>
              <p className="text-[10px] text-gray-500 tracking-[3px]">
                CODE • LEARN • GROW
              </p>
            </div>
          </div>

          <button className="lg:hidden" onClick={() => setMenuOpen(false)}>
            <X />
          </button>
        </div>

        <p className="text-[10px] font-bold text-gray-500 tracking-[2px] mb-4">
          WORKSPACE
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const selected = active === item.name

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name)
                  setMenuOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                  selected
                    ? 'bg-violet-500/15 text-violet-300 border border-violet-500/20'
                    : 'text-gray-400 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <Icon size={19} />
                <span>{item.name}</span>

                {selected && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-400" />
                )}
              </button>
            )
          })}
        </nav>

        <div className="mt-auto">
          <div className="rounded-2xl p-4 bg-gradient-to-br from-violet-600/20 to-blue-600/10 border border-violet-500/20 mb-5">
            <Sparkles className="text-violet-400 mb-3" size={22} />

            <h3 className="font-semibold text-sm mb-1">
              Level Up Your Skills
            </h3>

            <p className="text-xs text-gray-400 mb-3">
              Practice daily and become a better developer.
            </p>

            <button
              onClick={() => setActive('Coding Quiz')}
              className="text-xs text-violet-300 font-semibold flex items-center gap-1"
            >
              Start learning <ChevronRight size={14} />
            </button>
          </div>

          <button
            onClick={() => setActive('Settings')}
            className="flex items-center gap-3 text-gray-400 hover:text-white text-sm p-3"
          >
            <Settings size={18} /> Settings
          </button>

          <div className="border-t border-white/[0.07] pt-4 mt-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center font-bold">
              A
            </div>

            <div>
              <p className="text-sm font-semibold">Student</p>
              <p className="text-xs text-gray-500">Free Account</p>
            </div>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        <header className="h-20 border-b border-white/[0.07] flex items-center justify-between px-5 md:px-9 sticky top-0 bg-[#080b14]/90 backdrop-blur-xl z-30">

          <div className="flex items-center gap-3">
            <button
              className="lg:hidden text-gray-400"
              onClick={() => setMenuOpen(true)}
            >
              <Menu />
            </button>

            <p className="text-sm text-gray-500">
              Workspace / <span className="text-violet-300">{active}</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-[#121827] border border-white/[0.07] rounded-xl px-3 py-2 w-56">
              <Search size={16} className="text-gray-500" />
              <input
                placeholder="Search anything..."
                className="bg-transparent outline-none text-xs w-full text-white placeholder:text-gray-500"
              />
            </div>

            <button className="relative text-gray-400 hover:text-white">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-violet-500 rounded-full" />
            </button>

            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center font-bold text-sm">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
{active === 'AI Viva Generator' ? (

  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <VivaGenerator />
  </div>

) : active === 'Coding Quiz' ? (

  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <CodingQuiz />
  </div>
  ) : active === 'Code Editor' ? (

  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <CodeEditor />
  </div>
  ) : active === 'AI Coding Chatbot' ? (
  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <CodingChatbot />
  </div>
) : active === 'Learn Programming' ? (

  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <LearnProgramming />
  </div>
  ) : active === 'AI Interview Prep' ? (
  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <InterviewPrep />
  </div>
) : active === 'Leaderboard' ? (

  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <Leaderboard />
  </div>
  ) : active === 'Progress Tracker' ? (

  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <ProgressTracker />
  </div>
  ) : active === 'AI Resume Builder' ? (
  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <ResumeBuilder />
  </div>
) : active === 'AI Code Explainer' ? (

  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <CodeExplainer />
  </div>
) : active === 'AI Project Generator' ? (
  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <ProjectGenerator />
  </div>
) : active === 'AI Bug Detector' ? (

  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <BugDetector />
  </div>
) : active === 'AI Code Optimizer' ? (
  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
    <CodeOptimizer />
  </div>
) : active === 'Settings' ? (
  <div className="p-5 md:p-9 max-w-[1500px] mx-auto">
 <SettingsPage />
  </div>
) : (

          <div className="p-5 md:p-9 max-w-[1500px] mx-auto">

            {/* Welcome Section */}
            <section className="mb-9">
              <p className="text-violet-400 text-sm font-medium mb-2">
                THURSDAY, DECEMBER 03, 2026
              </p>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Welcome back,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
                  Developer!
                </span>
              </h2>

              <p className="text-gray-400 mt-3 text-sm">
                Ready to write some code and improve your skills today?
              </p>
            </section>

            {/* Statistics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
              {stats.map((stat) => {
                const Icon = stat.icon

                return (
                  <div
                    key={stat.title}
                    className="bg-[#101625] border border-white/[0.07] rounded-2xl p-5 hover:border-violet-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <p className="text-gray-400 text-sm">{stat.title}</p>

                      <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                    </div>

                    <h3 className="text-3xl font-bold mb-2">
                      {stat.value}
                    </h3>

                    <p className="text-xs text-emerald-400">
                      {stat.change}
                    </p>
                  </div>
                )
              })}
            </section>

            {/* AI Viva Banner */}
            <section className="relative overflow-hidden rounded-3xl p-7 md:p-9 mb-8 bg-gradient-to-br from-[#27134f] via-[#171a3d] to-[#101c35] border border-violet-500/20">

              <div className="absolute -right-20 -top-32 w-80 h-80 rounded-full bg-violet-500/20 blur-[90px]" />
              <div className="absolute right-20 bottom-[-100px] w-64 h-64 rounded-full bg-blue-500/20 blur-[80px]" />

              <div className="relative z-10 max-w-xl">
                <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5 text-xs text-violet-200 mb-5">
                  <Sparkles size={14} /> AI POWERED LEARNING
                </div>

                <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-3">
                  Turn Your Code Into Viva Questions.
                </h2>

                <p className="text-sm text-gray-300 leading-6 mb-6">
                  Paste your code and let AI generate personalized viva questions, answers and explanations.
                </p>

                <button
                  onClick={() => setActive('AI Viva Generator')}
                  className="bg-white text-[#17152d] font-bold text-sm rounded-xl px-5 py-3 flex items-center gap-2 hover:bg-violet-100 transition"
                >
                  Generate Viva Questions <ArrowUpRight size={17} />
                </button>
              </div>

              <div className="hidden md:flex absolute right-12 top-1/2 -translate-y-1/2 w-44 h-44 rounded-full border border-violet-300/20 items-center justify-center">
                <div className="w-32 h-32 rounded-full border border-violet-300/30 flex items-center justify-center bg-violet-400/10">
                  <BrainCircuit size={65} className="text-violet-300" />
                </div>
              </div>
            </section>

            {/* Quick Actions */}
            <section className="mb-9">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold">Quick Actions</h2>
                <span className="text-xs text-gray-500">
                  Choose your next activity
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    title: 'Write Code',
                    desc: 'Open your online IDE',
                    icon: Terminal,
                    color: 'text-blue-400',
                    action: 'Code Editor'
                  },
                  {
                    title: 'AI Viva Practice',
                    desc: 'Generate questions from code',
                    icon: BrainCircuit,
                    color: 'text-violet-400',
                    action: 'AI Viva Generator'
                  },
                  {
                    title: 'Take a Quiz',
                    desc: 'Test your programming skills',
                    icon: Zap,
                    color: 'text-amber-400',
                    action: 'Coding Quiz'
                  },
                ].map((item) => {
                  const Icon = item.icon

                  return (
                    <button
                      key={item.title}
                      onClick={() => setActive(item.action)}
                      className="text-left bg-[#101625] border border-white/[0.07] rounded-2xl p-5 hover:-translate-y-1 hover:border-violet-500/30 transition-all group"
                    >
                      <Icon className={`${item.color} mb-5`} size={26} />

                      <h3 className="font-semibold mb-1">
                        {item.title}
                      </h3>

                      <p className="text-xs text-gray-500">
                        {item.desc}
                      </p>

                      <div className="flex justify-end mt-3 text-gray-500 group-hover:text-violet-400">
                        <ArrowUpRight size={18} />
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Recent Activity */}
            <section className="bg-[#101625] border border-white/[0.07] rounded-2xl p-5 md:p-6">

              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="font-bold text-lg">Recent Activity</h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Your latest learning sessions
                  </p>
                </div>

                <button className="text-xs text-violet-400 hover:text-violet-300">
                  View all
                </button>
              </div>

              <div className="space-y-5">
                {activities.map((activity) => (
                  <div
                    key={activity.title}
                    className="flex items-center gap-3 border-b border-white/[0.05] pb-4 last:border-0 last:pb-0"
                  >
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                      <Code2 size={19} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium">
                        {activity.title}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        {activity.category} • {activity.time}
                      </p>
                    </div>

                    <span className="text-sm font-bold text-emerald-400">
                      {activity.score}
                    </span>

                    <ChevronRight size={17} className="text-gray-600" />
                  </div>
                ))}
              </div>
            </section>

            {/* Footer */}
            <footer className="text-center text-xs text-gray-600 py-8">
              © 2026 CodeVerse. Built for the next generation of developers.
            </footer>

          </div>
        )}

      </main>
    </div>
  )
}

export default App
