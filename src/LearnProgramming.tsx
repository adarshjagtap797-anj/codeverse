
import { useState } from 'react'
import {
  Code2, BookOpen, ChevronRight, Clock,
  CheckCircle2, Play, Search, Sparkles
} from 'lucide-react'

const courses = [
  {
    name: 'Python',
    level: 'Beginner',
    lessons: 12,
    time: '4 hours',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    topics: ['Introduction to Python', 'Variables & Data Types', 'Operators', 'If-Else Statements', 'Loops', 'Functions', 'Lists & Tuples', 'Dictionaries']
  },
  {
    name: 'Java',
    level: 'Beginner',
    lessons: 10,
    time: '5 hours',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    topics: ['Introduction to Java', 'Variables & Data Types', 'Operators', 'Conditional Statements', 'Loops', 'Arrays', 'Classes & Objects', 'Inheritance']
  },
  {
    name: 'C Programming',
    level: 'Beginner',
    lessons: 10,
    time: '4 hours',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    topics: ['Introduction to C', 'Variables & Data Types', 'Operators', 'If-Else', 'Loops', 'Arrays', 'Functions', 'Pointers']
  },
  {
    name: 'C++',
    level: 'Beginner',
    lessons: 10,
    time: '5 hours',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    topics: ['Introduction to C++', 'Variables', 'Operators', 'Loops', 'Functions', 'Arrays', 'OOP Concepts', 'Inheritance']
  }
]

function LearnProgramming() {
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null)
  const [search, setSearch] = useState('')
  const [completed, setCompleted] = useState<string[]>([])

  const course = selectedCourse !== null ? courses[selectedCourse] : null

  return (
    <div className="max-w-[1500px] mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-violet-400 text-sm mb-3">
          <Sparkles size={16} /> YOUR LEARNING JOURNEY
        </div>
        <h1 className="text-3xl font-bold mb-2">Learn Programming</h1>
        <p className="text-gray-400 text-sm">
          Choose a language, explore topics and build your coding skills.
        </p>
      </div>

      <div className="relative mb-7">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search programming languages..."
          className="w-full bg-[#101625] border border-white/10 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-violet-500 text-sm"
        />
      </div>

      {course ? (
        <div>
          <button
            onClick={() => setSelectedCourse(null)}
            className="text-violet-400 text-sm mb-6 hover:text-violet-300"
          >
            ← Back to courses
          </button>

          <div className="bg-[#101625] border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-14 h-14 rounded-xl ${course.bg} flex items-center justify-center`}>
                <Code2 size={28} className={course.color} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{course.name}</h2>
                <p className="text-sm text-gray-400">{course.level} • {course.lessons} lessons</p>
              </div>
            </div>

            <p className="text-gray-400 text-sm">
              Complete the lessons one by one and track your learning progress.
            </p>
          </div>

          <h3 className="font-bold text-lg mb-4">Course Topics</h3>

          <div className="space-y-3">
            {course.topics.map((topic, index) => {
              const key = `${course.name}-${topic}`
              const done = completed.includes(key)

              return (
                <button
                  key={topic}
                  onClick={() => setCompleted(prev =>
                    done ? prev.filter(item => item !== key) : [...prev, key]
                  )}
                  className="w-full flex items-center gap-4 bg-[#101625] border border-white/10 hover:border-violet-500/40 rounded-xl p-4 text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-violet-500/10 text-violet-400 flex items-center justify-center">
                    {done ? <CheckCircle2 size={20} /> : <BookOpen size={20} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{index + 1}. {topic}</p>
                    <p className="text-xs text-gray-500 mt-1">Beginner lesson</p>
                  </div>
                  {done ? (
                    <span className="text-xs text-emerald-400">Completed</span>
                  ) : (
                    <ChevronRight size={18} className="text-gray-500" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {courses
              .map((item, index) => ({ ...item, index }))
              .filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
              .map(item => (
                <div
                  key={item.name}
                  className="bg-[#101625] border border-white/10 rounded-2xl p-5 hover:border-violet-500/40 transition"
                >
                  <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-5`}>
                    <Code2 size={25} className={item.color} />
                  </div>

                  <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                  <p className="text-xs text-gray-500 mb-5">{item.level} Level</p>

                  <div className="flex items-center justify-between text-xs text-gray-400 mb-5">
                    <span className="flex items-center gap-1"><BookOpen size={14} /> {item.lessons} Lessons</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {item.time}</span>
                  </div>

                  <button
                    onClick={() => setSelectedCourse(item.index)}
                    className="w-full bg-violet-600 hover:bg-violet-500 rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <Play size={15} /> Start Learning
                  </button>
                </div>
              ))}
          </div>

          {courses.filter(item => item.name.toLowerCase().includes(search.toLowerCase())).length === 0 && (
            <p className="text-gray-500 text-center py-10">No courses found.</p>
          )}
        </>
      )}
    </div>
  )
}

export default LearnProgramming
