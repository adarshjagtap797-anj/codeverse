
import { Trophy, Medal, Crown, Target } from "lucide-react";

const students = [
  { name: "Alex Morgan", points: 2450, quizzes: 45 },
  { name: "Sarah Wilson", points: 2200, quizzes: 39 },
  { name: "John Smith", points: 1950, quizzes: 35 },
  { name: "Student", points: 1800, quizzes: 32 },
  { name: "David Lee", points: 1650, quizzes: 29 },
  { name: "Emma Brown", points: 1500, quizzes: 25 },
  { name: "Ryan Davis", points: 1350, quizzes: 22 },
  { name: "Olivia Martin", points: 1200, quizzes: 20 },
  { name: "Noah Wilson", points: 1100, quizzes: 18 },
  { name: "Sophia Taylor", points: 950, quizzes: 15 },
];

export default function Leaderboard() {
  return (
    <div className="min-h-screen bg-[#080b14] text-white p-5 md:p-9">
      <div className="max-w-5xl mx-auto">

        <p className="text-violet-400 text-sm font-semibold mb-2">
          CODEVERSE / COMMUNITY
        </p>

        <h1 className="text-3xl font-bold">Leaderboard</h1>
        <p className="text-gray-400 mt-2 mb-8">
          See how you rank among other developers.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-[#111827] border border-gray-800 p-5 rounded-2xl">
            <Trophy className="text-yellow-400 mb-3" />
            <p className="text-gray-400 text-sm">Top Performer</p>
            <h2 className="text-xl font-bold mt-1">Alex Morgan</h2>
          </div>

          <div className="bg-[#111827] border border-gray-800 p-5 rounded-2xl">
            <Target className="text-violet-400 mb-3" />
            <p className="text-gray-400 text-sm">Total Participants</p>
            <h2 className="text-2xl font-bold mt-1">250+</h2>
          </div>

          <div className="bg-[#111827] border border-gray-800 p-5 rounded-2xl">
            <Medal className="text-emerald-400 mb-3" />
            <p className="text-gray-400 text-sm">Your Current Rank</p>
            <h2 className="text-2xl font-bold mt-1">#4</h2>
          </div>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5 md:p-7">
          <div className="flex items-center gap-3 mb-6">
            <Crown className="text-yellow-400" size={25} />
            <h2 className="text-xl font-bold">Top 10 Developers</h2>
          </div>

          <div className="grid grid-cols-12 text-xs text-gray-500 border-b border-gray-800 pb-4 mb-3">
            <span className="col-span-2">RANK</span>
            <span className="col-span-6">STUDENT</span>
            <span className="col-span-2 text-center">QUIZZES</span>
            <span className="col-span-2 text-right">POINTS</span>
          </div>

          <div className="space-y-3">
            {students.map((student, index) => (
              <div
                key={student.name}
                className={`grid grid-cols-12 items-center p-3 rounded-xl ${
                  student.name === "Student"
                    ? "bg-violet-500/10 border border-violet-500/30"
                    : "bg-[#0b1220]"
                }`}
              >
                <div className="col-span-2 font-bold">
                  {index === 0 ? "🥇" :
                   index === 1 ? "🥈" :
                   index === 2 ? "🥉" : `#${index + 1}`}
                </div>

                <div className="col-span-6 flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-300 text-xs font-bold">
                    {student.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium truncate">
                    {student.name}
                  </span>
                </div>

                <span className="col-span-2 text-center text-gray-400 text-sm">
                  {student.quizzes}
                </span>

                <span className="col-span-2 text-right text-violet-300 font-bold text-sm">
                  {student.points}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">
          Demo leaderboard • Sample student data
        </p>
      </div>
    </div>
  );
}
