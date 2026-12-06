
import { useState } from 'react'
import {
  Bug, Sparkles, Loader2, AlertCircle,
  Copy, RotateCcw, ShieldCheck, Code2
} from 'lucide-react'

export default function BugDetector() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('JavaScript')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const detectBugs = async () => {
    if (!code.trim()) {
      setError('Please paste your code first.')
      return
    }

    setLoading(true)
    setError('')
    setResult('')

    try {
      const response = await fetch('https://codeverse-cbqt.vercel.app/api/detect-bugs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code, language }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to detect bugs.')
      }

      setResult(data.result || 'No analysis received.')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Server connection failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const copyResult = async () => {
    await navigator.clipboard.writeText(result)
  }

  const reset = () => {
    setCode('')
    setResult('')
    setError('')
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-red-400 mb-2">
          <Bug size={22} />
          <span className="text-sm font-semibold">AI CODE ANALYSIS</span>
        </div>

        <h1 className="text-3xl font-bold text-white">
          AI Bug Detector
        </h1>

        <p className="text-gray-400 mt-2">
          Find coding mistakes, understand errors and get corrected code with AI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold flex items-center gap-2">
              <Code2 size={18} className="text-red-400" />
              Source Code
            </h2>

            <button
              onClick={reset}
              className="text-gray-400 hover:text-white flex items-center gap-2 text-sm"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>

          <div>
            <label className="text-gray-400 text-sm block mb-2">
              Programming Language
            </label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-[#080b14] border border-gray-700 rounded-lg p-3 text-white outline-none focus:border-red-500"
            >
              {['JavaScript', 'Python', 'Java', 'C', 'C++', 'TypeScript'].map(
                (lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                )
              )}
            </select>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your code here..."
            className="w-full h-80 bg-[#080b14] border border-gray-700 rounded-xl p-4 text-green-300 font-mono text-sm outline-none resize-none focus:border-red-500"
          />

          <button
            onClick={detectBugs}
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-500 disabled:opacity-60 text-white font-semibold rounded-xl p-3 flex items-center justify-center gap-2 transition"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Scanning Code...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Detect Bugs
              </>
            )}
          </button>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5 min-h-[450px]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-semibold flex items-center gap-2">
              <ShieldCheck size={18} className="text-red-400" />
              Bug Analysis
            </h2>

            {result && (
              <button
                onClick={copyResult}
                className="text-gray-400 hover:text-white flex items-center gap-2 text-sm"
              >
                <Copy size={15} />
                Copy
              </button>
            )}
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4 flex gap-2 text-sm">
              <AlertCircle size={18} className="shrink-0" />
              {error}
            </div>
          )}

          {!result && !loading && !error && (
            <div className="h-80 flex flex-col items-center justify-center text-center">
              <div className="bg-red-500/10 p-5 rounded-full mb-4">
                <Bug size={35} className="text-red-400" />
              </div>

              <h3 className="text-white font-semibold mb-2">
                Ready to Scan!
              </h3>

              <p className="text-gray-500 text-sm max-w-xs">
                Paste your code and click Detect Bugs to find possible issues.
              </p>
            </div>
          )}

          {loading && (
            <div className="h-80 flex flex-col items-center justify-center text-red-400">
              <Loader2 size={35} className="animate-spin mb-4" />
              <p>AI is scanning your code...</p>
            </div>
          )}

          {result && (
            <div className="text-gray-300 text-sm leading-7 whitespace-pre-wrap">
              {result}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
