
import { useState } from 'react'
import {
  BrainCircuit, Sparkles, Code2, Loader2,
  ChevronDown, ChevronUp, Copy, CheckCircle2,
  AlertCircle, Terminal
} from 'lucide-react'

interface Question {
  question: string
  answer: string
  explanation: string
  topic: string
}

interface VivaResult {
  title: string
  language: string
  difficulty: string
  questions: Question[]
}

function VivaGenerator() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('Python')
  const [difficulty, setDifficulty] = useState('Medium')
  const [questionCount, setQuestionCount] = useState(10)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<VivaResult | null>(null)
  const [expanded, setExpanded] = useState<number[]>([0])
  const [copied, setCopied] = useState<number | null>(null)

  const generateQuestions = async () => {
    if (!code.trim()) {
      setError('Please paste your source code first.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch(
        'https://codeverse-cbqt.vercel.app/api/generate-viva',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            code,
            language,
            difficulty,
            questionCount
          })
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Generation failed.')
      }

      setResult(data.data)
      setExpanded([0])

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to AI server.'
      )
    } finally {
      setLoading(false)
    }
  }

  const toggleQuestion = (index: number) => {
    setExpanded(previous =>
      previous.includes(index)
        ? previous.filter(item => item !== index)
        : [...previous, index]
    )
  }

  const copyAnswer = async (answer: string, index: number) => {
    try {
      await navigator.clipboard.writeText(answer)
      setCopied(index)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      setError('Unable to copy answer.')
    }
  }

  return (
    <div className="max-w-6xl mx-auto">

      {/* Heading */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-violet-400 text-sm mb-3">
          <Sparkles size={17} />
          AI POWERED LEARNING
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-3">
          AI Viva Generator
        </h1>

        <p className="text-gray-400 text-sm">
          Generate intelligent viva questions and answers
          directly from your source code.
        </p>
      </div>

      {/* Editor Card */}
      <div className="bg-[#101625] border border-white/[0.08] rounded-2xl p-5 md:p-7 mb-7">

        <div className="flex items-center gap-2 mb-5">
          <Code2 className="text-violet-400" size={21} />
          <h2 className="font-semibold text-lg">Source Code Analyzer</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">

          <div>
            <label className="text-xs text-gray-400 block mb-2">
              Programming Language
            </label>
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              className="w-full bg-[#080d19] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-violet-500"
            >
              {['C', 'C++', 'Java', 'Python', 'JavaScript'].map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 block mb-2">
              Difficulty Level
            </label>
            <select
              value={difficulty}
              onChange={e => setDifficulty(e.target.value)}
              className="w-full bg-[#080d19] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-violet-500"
            >
              {['Easy', 'Medium', 'Hard'].map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 block mb-2">
              Number of Questions
            </label>
            <select
              value={questionCount}
              onChange={e => setQuestionCount(Number(e.target.value))}
              className="w-full bg-[#080d19] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-violet-500"
            >
              {[5, 10, 20, 30].map(item => (
                <option key={item} value={item}>{item} Questions</option>
              ))}
            </select>
          </div>

        </div>

        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium">Paste Your Code</label>
          <span className="text-xs text-gray-500">
            {code.length}/12000 characters
          </span>
        </div>

        <div className="relative">
          <div className="absolute top-4 left-4 flex items-center gap-2 text-xs text-gray-500">
            <Terminal size={15} />
            {language}
          </div>

          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            maxLength={12000}
            placeholder={`// Paste your ${language} code here...`}
            spellCheck={false}
            className="w-full h-72 bg-[#080d19] border border-white/10 rounded-xl p-5 pt-12 text-sm text-violet-100 font-mono resize-y outline-none focus:border-violet-500/60 leading-6"
          />
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex gap-2 items-start">
            <AlertCircle size={18} className="shrink-0" />
            {error}
          </div>
        )}

        <button
          onClick={generateQuestions}
          disabled={loading || !code.trim()}
          className="mt-5 w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-sm flex justify-center items-center gap-2 transition-all shadow-lg shadow-violet-600/20"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Analyzing Your Code...
            </>
          ) : (
            <>
              <BrainCircuit size={19} />
              Generate Viva Questions
              <Sparkles size={16} />
            </>
          )}
        </button>
      </div>

      {/* Results */}
      {result && (
        <section className="mb-10">

          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-xl font-bold">Generated Questions</h2>
              <p className="text-gray-500 text-xs mt-1">
                Based on your {result.language} source code
              </p>
            </div>

            <div className="flex gap-2 text-xs">
              <span className="px-3 py-2 rounded-lg bg-violet-500/10 text-violet-300">
                {result.questions.length} Questions
              </span>
              <span className="px-3 py-2 rounded-lg bg-blue-500/10 text-blue-300">
                {result.difficulty}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {result.questions.map((item, index) => {
              const isOpen = expanded.includes(index)

              return (
                <div
                  key={index}
                  className="bg-[#101625] border border-white/[0.08] rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleQuestion(index)}
                    className="w-full text-left p-5 flex items-start gap-4"
                  >
                    <span className="w-8 h-8 shrink-0 rounded-lg bg-violet-500/15 text-violet-300 flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>

                    <div className="flex-1">
                      <span className="text-xs text-violet-400 block mb-2">
                        {item.topic}
                      </span>
                      <h3 className="font-semibold text-sm md:text-base leading-6">
                        {item.question}
                      </h3>
                    </div>

                    {isOpen
                      ? <ChevronUp size={19} className="text-gray-400" />
                      : <ChevronDown size={19} className="text-gray-400" />
                    }
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pl-[4.5rem]">
                      <div className="border-l-2 border-violet-500/40 pl-4">

                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-sm font-semibold text-emerald-400">
                            Answer
                          </h4>

                          <button
                            onClick={() => copyAnswer(item.answer, index)}
                            className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                          >
                            {copied === index
                              ? <CheckCircle2 size={14} />
                              : <Copy size={14} />
                            }
                            {copied === index ? 'Copied' : 'Copy'}
                          </button>
                        </div>

                        <p className="text-sm text-gray-300 leading-7 whitespace-pre-wrap">
                          {item.answer}
                        </p>

                        <div className="mt-4 p-4 bg-violet-500/[0.07] rounded-xl">
                          <h4 className="text-xs font-bold text-violet-300 mb-2">
                            SIMPLE EXPLANATION
                          </h4>
                          <p className="text-sm text-gray-400 leading-6">
                            {item.explanation}
                          </p>
                        </div>

                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

        </section>
      )}

    </div>
  )
}

export default VivaGenerator
