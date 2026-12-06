
import { useState } from 'react'
import {
  BrainCircuit, Sparkles, Loader2,
  Copy, Check, RotateCcw, Target
} from 'lucide-react'

export default function InterviewPrep() {
  const [role, setRole] = useState('')
  const [type, setType] = useState('Technical')
  const [level, setLevel] = useState('Fresher')
  const [count, setCount] = useState('10')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const generateQuestions = async () => {
    if (!role.trim()) {
      setError('Please enter your target job role.')
      return
    }

    setLoading(true)
    setError('')
    setResult('')

    try {
      const response = await fetch(
        'https://codeverse-cbqt.vercel.app/api/interview-prep',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ role, type, level, count: Number(count) })
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Generation failed.')
      }

      setResult(data.result)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to generate questions.'
      )
    } finally {
      setLoading(false)
    }
  }

  const copyResult = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const reset = () => {
    setRole('')
    setResult('')
    setError('')
  }

  return (
    <div className="space-y-6">

      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-purple-500/10">
          <BrainCircuit size={27} className="text-purple-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">
            AI Interview Preparation
          </h1>
          <p className="text-sm text-gray-400">
            Prepare smarter for your next interview.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        <div className="bg-[#111827] border border-white/10 rounded-2xl p-5 space-y-5">

          <div>
            <label className="text-sm text-gray-300 block mb-2">
              Target Job Role
            </label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. AI Developer, Python Developer"
              className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-white outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300 block mb-2">
              Interview Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-white"
            >
              <option>Technical</option>
              <option>HR</option>
              <option>Mixed</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-300 block mb-2">
              Experience Level
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-white"
            >
              <option>Fresher</option>
              <option>Intermediate</option>
              <option>Experienced</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-300 block mb-2">
              Number of Questions
            </label>
            <select
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-white"
            >
              <option value="5">5 Questions</option>
              <option value="10">10 Questions</option>
              <option value="15">15 Questions</option>
              <option value="20">20 Questions</option>
            </select>
          </div>

          <button
            onClick={generateQuestions}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <><Loader2 size={18} className="animate-spin" /> Preparing Interview...</>
            ) : (
              <><Sparkles size={18} /> Generate Interview Questions</>
            )}
          </button>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            onClick={reset}
            className="text-sm text-gray-400 hover:text-white flex items-center gap-2"
          >
            <RotateCcw size={14} /> Reset
          </button>

        </div>

        <div className="bg-[#111827] border border-white/10 rounded-2xl overflow-hidden">

          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target size={18} className="text-purple-400" />
              <h2 className="text-white font-semibold">
                Interview Questions & Answers
              </h2>
            </div>

            {result && (
              <button
                onClick={copyResult}
                className="text-gray-400 hover:text-white flex items-center gap-2 text-sm"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>

          <div className="p-5 min-h-[450px]">

            {!result && !loading && (
              <div className="min-h-[400px] flex flex-col items-center justify-center text-center">
                <BrainCircuit size={45} className="text-purple-400 mb-4" />
                <h3 className="text-white font-semibold">
                  Your Interview Starts Here
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  Select your job role and generate personalized interview questions.
                </p>
              </div>
            )}

            {loading && (
              <div className="min-h-[400px] flex flex-col items-center justify-center">
                <Loader2 size={35} className="text-purple-400 animate-spin mb-4" />
                <p className="text-white">AI is preparing your interview...</p>
              </div>
            )}

            {result && (
              <pre className="whitespace-pre-wrap break-words text-sm text-gray-200 leading-7 font-sans">
                {result}
              </pre>
            )}

          </div>
        </div>

      </div>
    </div>
  )
}
