
import { useState } from 'react'
import {
  Zap, Sparkles, Copy, RotateCcw,
  Loader2, Code2, Check, ArrowRight
} from 'lucide-react'

const languages = [
  'JavaScript',
  'Python',
  'Java',
  'C',
  'C++',
  'TypeScript'
]

export default function CodeOptimizer() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('JavaScript')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const optimizeCode = async () => {
    if (!code.trim()) {
      setError('Please paste your code first.')
      return
    }

    setLoading(true)
    setError('')
    setResult('')

    try {
      const response = await fetch(
        'https://codeverse-cbqt.vercel.app/api/optimize-code',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ code, language })
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Optimization failed.')
      }

      setResult(data.result)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to optimize code. Please try again.'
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

  const resetAll = () => {
    setCode('')
    setResult('')
    setError('')
  }

  return (
    <div className="space-y-6">

      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-yellow-500/10">
            <Zap className="text-yellow-400" size={25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              AI Code Optimizer
            </h1>
            <p className="text-sm text-gray-400">
              Make your code cleaner, faster and more efficient.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        <div className="bg-[#111827] border border-white/10 rounded-2xl overflow-hidden">

          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 size={18} className="text-purple-400" />
              <h2 className="font-semibold text-white">
                Your Source Code
              </h2>
            </div>

            <button
              onClick={resetAll}
              className="text-gray-400 hover:text-white flex items-center gap-1 text-sm"
            >
              <RotateCcw size={14} />
              Reset
            </button>
          </div>

          <div className="p-4 space-y-4">

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-white outline-none"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here..."
              spellCheck={false}
              className="w-full h-80 bg-[#080b14] border border-white/10 rounded-xl p-4 text-sm text-green-300 font-mono resize-y outline-none focus:border-purple-500"
            />

            <button
              onClick={optimizeCode}
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Optimizing Code...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Optimize My Code
                </>
              )}
            </button>

            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}

          </div>
        </div>

        <div className="bg-[#111827] border border-white/10 rounded-2xl overflow-hidden">

          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-yellow-400" />
              <h2 className="font-semibold text-white">
                AI Optimization Result
              </h2>
            </div>

            {result && (
              <button
                onClick={copyResult}
                className="text-gray-400 hover:text-white flex items-center gap-1 text-sm"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>

          <div className="p-5 min-h-[400px]">

            {!result && !loading && (
              <div className="h-full min-h-[350px] flex flex-col items-center justify-center text-center">
                <div className="p-5 rounded-2xl bg-yellow-500/10 mb-4">
                  <Zap size={35} className="text-yellow-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">
                  Ready to Optimize
                </h3>
                <p className="text-gray-400 text-sm max-w-xs">
                  Your optimized code and AI suggestions will appear here.
                </p>
                <div className="flex items-center gap-2 text-purple-400 text-sm mt-5">
                  <span>Paste Code</span>
                  <ArrowRight size={15} />
                  <span>AI Optimize</span>
                  <ArrowRight size={15} />
                  <span>Result</span>
                </div>
              </div>
            )}

            {loading && (
              <div className="min-h-[350px] flex flex-col items-center justify-center">
                <Loader2 size={35} className="text-yellow-400 animate-spin mb-4" />
                <p className="text-white font-medium">
                  AI is optimizing your code...
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  Please wait a moment.
                </p>
              </div>
            )}

            {result && (
              <pre className="whitespace-pre-wrap break-words text-sm text-gray-200 font-mono leading-7">
                {result}
              </pre>
            )}

          </div>
        </div>

      </div>
    </div>
  )
}
