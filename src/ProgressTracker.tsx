
import { useState } from 'react'
import {
  Trophy, Target, Clock, BookOpen,
  TrendingUp, CheckCircle2, Flame, Award
} from 'lucide-react'

const weeklyData = [
  { day: 'Mon', value: 45 },
  { day: 'Tue', value: 70 },
  { day: 'Wed', value: 55 },
  { day: 'Thu', value: 90 },
  { day: 'Fri', value: 65 },
  { day: 'Sat', value: 80 },
  { day: 'Sun', value: 35 },
]

function ProgressTracker() {
  const [goals, setGoals] = useState([
    { title: 'Solve 5 coding problems', done: true },
    { title: 'Complete 2 programming lessons', done: false },
    { title: 'Practice one coding quiz', done: false },
    { title: 'Practice AI Viva questions', done: true },
  ])

  const completedGoals = goals.filter(goal => goal.done).length

  const stats = [
    { title: 'Quizzes Completed', value: '12', change: '+3 this week', icon: Trophy },
    { title: 'Average Score', value: '86%', change: 'Great performance', icon: Target },
    { title: 'Lessons Completed', value: '18', change: '+5 this week', icon: BookOpen },
    { title: 'Learning Hours', value: '42.5h', change: '+6.5h this week', icon: Clock },
  ]

  const courses = [
    { name: 'Python Programming', progress: 75, color: 'bg-blue-500' },
    { name: 'Java Programming', progress: 60, color: 'bg-orange-500' },
    { name: 'C Programming', progress: 45, color: 'bg-violet-500' },
    { name: 'C++ Programming', progress: 30, color: 'bg-cyan-500' },
  ]

  return (
    <div className="max-w-[1500px] mx-auto">

      <div className="mb-8">
        <p className="text-violet-400 text-sm mb-3">YOUR PERFORMANCE</p>
        <h1 className="text-3xl font-bold mb-2">Progress Tracker</h1>
        <p className="text-gray-400 text-sm">
          Track your learning journey and celebrate your achievements.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div key={stat.title} className="bg-[#101625] border border-white/10 rounded-2xl p-5">
              <div className="flex justify-between items-center mb-5">
                <p className="text-sm text-gray-400">{stat.title}</p>
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                  <Icon size={20} />
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-2">{stat.value}</h2>
              <p className="text-xs text-emerald-400">{stat.change}</p>
            </div>
          )
        })}
      </div>

      {/* Weekly Chart */}
      <div className="bg-[#101625] border border-white/10 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-7">
          <TrendingUp className="text-violet-400" />
          <div>
            <h2 className="font-bold text-lg">Weekly Activity</h2>
            <p className="text-xs text-gray-500">Sample learning activity</p>
          </div>
        </div>

        <div className="flex items-end justify-between gap-3 h-48">
          {weeklyData.map((item) => (
            <div key={item.day} className="flex-1 flex flex-col items-center gap-3 h-full justify-end">
              <span className="text-xs text-gray-400">{item.value}%</span>
              <div className="w-full max-w-12 bg-[#080b14] rounded-t-lg overflow-hidden flex items-end h-36">
                <div
                  className="w-full bg-gradient-to-t from-violet-600 to-blue-400 rounded-t-lg"
                  style={{ height: `${item.value}%` }}
                />
              </div>
              <span className="text-xs text-gray-500">{item.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Course Progress */}
      <div className="bg-[#101625] border border-white/10 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="text-violet-400" />
          <h2 className="font-bold text-lg">Course Progress</h2>
        </div>

        <div className="space-y-6">
          {courses.map(course => (
            <div key={course.name}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">{course.name}</span>
                <span className="text-gray-400">{course.progress}%</span>
              </div>
              <div className="h-2 bg-[#080b14] rounded-full overflow-hidden">
                <div
                  className={`h-full ${course.color} rounded-full`}
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Goals */}
      <div className="bg-[#101625] border border-white/10 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <Target className="text-violet-400" />
            <h2 className="font-bold text-lg">Daily Goals</h2>
          </div>
          <span className="text-xs text-violet-300">
            {completedGoals}/{goals.length} completed
          </span>
        </div>

        <div className="h-2 bg-[#080b14] rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-violet-500 rounded-full transition-all"
            style={{ width: `${completedGoals / goals.length * 100}%` }}
          />
        </div>

        <div className="space-y-4">
          {goals.map((goal, index) => (
            <button
              key={goal.title}
              onClick={() => setGoals(prev => prev.map((item, i) =>
                i === index ? { ...item, done: !item.done } : item
              ))}
              className="w-full flex items-center gap-3 text-left"
            >
              <CheckCircle2
                size={21}
                className={goal.done ? 'text-emerald-400' : 'text-gray-600'}
              />
              <span className={`text-sm ${goal.done ? 'text-gray-500 line-through' : 'text-gray-200'}`}>
                {goal.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Achievement */}
      <div className="bg-gradient-to-br from-violet-600/20 to-blue-600/10 border border-violet-500/20 rounded-2xl p-6 flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-300">
          <Award size={30} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold">Keep Learning!</h3>
          <p className="text-sm text-gray-400 mt-1">
            Every line of code takes you one step closer to your goals.
          </p>
        </div>
        <Flame className="text-orange-400" size={28} />
      </div>

    </div>
  )
}

export default ProgressTracker
