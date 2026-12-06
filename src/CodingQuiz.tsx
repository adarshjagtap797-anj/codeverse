
import { useEffect, useState } from "react";
import { RotateCcw, Trophy, Clock, Target } from "lucide-react";

const questions = [
  { question: "Which keyword defines a function in Python?", options: ["func", "def", "function", "define"], answer: "def", explanation: "Python uses def to define functions." },
  { question: "Which data structure follows FIFO?", options: ["Stack", "Tree", "Queue", "Graph"], answer: "Queue", explanation: "Queue follows First In First Out." },
  { question: "Which symbol is used for Python comments?", options: ["//", "#", "/*", "--"], answer: "#", explanation: "Python uses # for comments." },
  { question: "Which language runs in web browsers?", options: ["C", "Java", "JavaScript", "Python"], answer: "JavaScript", explanation: "JavaScript runs in web browsers." },
  { question: "What is binary search complexity?", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"], answer: "O(log n)", explanation: "Binary search divides the search space in half." },
  { question: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Array", "Graph"], answer: "Stack", explanation: "Stack follows Last In First Out." },
  { question: "Which HTML tag creates a hyperlink?", options: ["<link>", "<href>", "<a>", "<url>"], answer: "<a>", explanation: "The anchor tag creates hyperlinks." },
  { question: "Which operator checks strict equality in JavaScript?", options: ["=", "===", "+=", "!="], answer: "===", explanation: "=== checks value and type." },
  { question: "Which is NOT an OOP principle?", options: ["Inheritance", "Polymorphism", "Encapsulation", "Compilation"], answer: "Compilation", explanation: "Compilation is not an OOP principle." },
  { question: "Which keyword creates a class in Java?", options: ["object", "class", "struct", "new"], answer: "class", explanation: "Java uses the class keyword." }
];

const timeSettings = {
  Easy: 40,
  Medium: 30,
  Hard: 20
};

type Difficulty = keyof typeof timeSettings;

export default function CodingQuiz() {
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [finished, setFinished] = useState(false);
  const [checked, setChecked] = useState(false);

  const current = questions[index];

  useEffect(() => {
    if (!started || finished || checked) return;

    if (timeLeft <= 0) {
      setChecked(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((time) => time - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [started, finished, checked, timeLeft]);

  function startQuiz(level: Difficulty) {
    setDifficulty(level);
    setIndex(0);
    setScore(0);
    setSelected("");
    setChecked(false);
    setFinished(false);
    setTimeLeft(timeSettings[level]);
    setStarted(true);
  }

  function checkAnswer() {
    if (!selected || checked) return;

    if (selected === current.answer) {
      setScore((previous) => previous + 1);
    }

    setChecked(true);
  }

  function nextQuestion() {
    if (index === questions.length - 1) {
      setFinished(true);
      return;
    }

    setIndex((previous) => previous + 1);
    setSelected("");
    setChecked(false);
    setTimeLeft(timeSettings[difficulty]);
  }

  const progress = ((index + 1) / questions.length) * 100;
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="min-h-screen bg-[#080b14] text-white p-5 md:p-9">
      <div className="max-w-3xl mx-auto">

        <p className="text-violet-400 text-sm mb-2 font-semibold">
          CODEVERSE / PRACTICE
        </p>
        <h1 className="text-3xl font-bold mb-2">Coding Quiz</h1>
        <p className="text-gray-400 mb-8">
          Challenge yourself and improve your programming skills.
        </p>

        {!started ? (
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-7">
            <Target size={40} className="text-violet-400 mb-4" />
            <h2 className="text-xl font-bold mb-2">Choose Difficulty</h2>
            <p className="text-gray-400 text-sm mb-6">
              Select your level to start the quiz.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(["Easy", "Medium", "Hard"] as Difficulty[]).map((level) => (
                <button
                  key={level}
                  onClick={() => startQuiz(level)}
                  className="border border-gray-700 rounded-xl p-5 hover:border-violet-500 hover:bg-violet-500/10 transition"
                >
                  <h3 className="font-bold text-lg">{level}</h3>
                  <p className="text-gray-400 text-xs mt-2">
                    {timeSettings[level]} seconds per question
                  </p>
                </button>
              ))}
            </div>

            <p className="text-gray-500 text-sm mt-6">
              10 Questions • Timer • Instant Results
            </p>
          </div>
        ) : finished ? (
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 text-center">
            <Trophy size={55} className="text-yellow-400 mx-auto mb-5" />
            <h2 className="text-3xl font-bold mb-3">Quiz Completed!</h2>
            <p className="text-gray-400">{difficulty} Level</p>

            <p className="text-5xl font-bold text-violet-400 my-6">
              {score}/{questions.length}
            </p>

            <div className="bg-[#0b1220] rounded-xl p-5 mb-6">
              <p className="text-gray-400 text-sm">Your Performance</p>
              <p className="text-3xl font-bold mt-2">{percentage}%</p>
              <p className="text-violet-300 mt-2">
                {percentage >= 80 ? "Excellent work!" :
                 percentage >= 50 ? "Good job! Keep practicing." :
                 "Keep learning and try again!"}
              </p>
            </div>

            <button
              onClick={() => setStarted(false)}
              className="bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-xl font-semibold inline-flex items-center gap-2"
            >
              <RotateCcw size={18} /> Play Again
            </button>
          </div>
        ) : (
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 md:p-8">

            <div className="flex justify-between text-sm text-gray-400 mb-5">
              <span>Question {index + 1}/{questions.length}</span>
              <span>{difficulty} Level</span>
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-gray-400">Progress</span>
              <span className="text-sm text-violet-400">{Math.round(progress)}%</span>
            </div>

            <div className="w-full bg-gray-800 h-2 rounded-full mb-7">
              <div
                className="bg-violet-500 h-2 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex justify-between items-center mb-7">
              <span className="text-gray-400 text-sm">Current Score: {score}</span>
              <span className={`flex items-center gap-2 font-bold ${timeLeft <= 10 ? "text-red-400" : "text-emerald-400"}`}>
                <Clock size={18} /> {timeLeft}s
              </span>
            </div>

            <h2 className="text-xl font-semibold mb-6">
              {current.question}
            </h2>

            <div className="space-y-3">
              {current.options.map((option) => (
                <button
                  key={option}
                  disabled={checked}
                  onClick={() => setSelected(option)}
                  className={`w-full text-left p-4 rounded-xl border transition ${
                    checked && option === current.answer
                      ? "border-emerald-500 bg-emerald-500/10"
                      : selected === option
                      ? "border-violet-500 bg-violet-500/15"
                      : "border-gray-700 bg-[#0b1220] hover:border-violet-400"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            {checked && (
              <div className="mt-5 p-4 rounded-xl bg-violet-500/10 border border-violet-500/30">
                <p className="font-semibold mb-2">
                  {selected === current.answer ? "Correct Answer!" :
                   selected ? "Incorrect Answer!" : "Time's Up!"}
                </p>
                <p className="text-gray-300 text-sm">
                  Correct answer: {current.answer}
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  {current.explanation}
                </p>
              </div>
            )}

            <div className="mt-7">
              {!checked ? (
                <button
                  disabled={!selected}
                  onClick={checkAnswer}
                  className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 px-6 py-3 rounded-xl font-semibold"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-xl font-semibold"
                >
                  {index === questions.length - 1 ? "See Results" : "Next Question"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
