
import { useState } from 'react'
import {
  Sparkles, FolderCode, Copy, Check,
  Loader2, RotateCcw, Code2
} from 'lucide-react'

export default function ProjectGenerator() {
  const [idea, setIdea] = useState('')
  const [technology, setTechnology] = useState('React + Node.js')
  const [level, setLevel] = useState('Intermediate')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const generateProject = async () => {
    if (!idea.trim()) {
      setError('Please enter your project idea.')
      return
    }

    setLoading(true)
    setError('')
    setResult('')

    try {
      const response = await fetch(
        'https://codeverse-cbqt.vercel.app/api/generate-project',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            idea,
            technology,
            level
          })
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Project generation failed.')
      }

      setResult(data.result)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to generate project.'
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
    setIdea('')
    setResult('')
    setError('')
  }

  return (
    <div className="space-y-6">

      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-purple-500/10">
          <FolderCode size={26} className="text-purple-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">
            AI Project Generator
          </h1>
          <p className="text-sm text-gray-400">
            Turn your ideas into complete coding projects.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        <div className="bg-[#111827] border border-white/10 rounded-2xl p-5 space-y-5">

          <div>
            <h2 className="text-white font-semibold mb-2">
              Describe Your Project
            </h2>
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Example: Build an AI-powered student study planner website..."
              className="w-full h-44 bg-[#080b14] border border-white/10 rounded-xl p-4 text-sm text-white resize-y outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300 block mb-2">
              Technology Stack
            </label>
            <select
              value={technology}
              onChange={(e) => setTechnology(e.target.value)}
              className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-white outline-none"
            >
              <option>React + Node.js</option>
              <option>HTML + CSS + JavaScript</option>
              <option>React + Firebase</option>
              <option>Python + Flask</option>
              <option>Python + Django</option>
              <option>Java + Spring Boot</option>
              <option>MERN Stack</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-300 block mb-2">
              Project Level
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-white outline-none"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <button
            onClick={generateProject}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Generating Project...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate My Project
              </>
            )}
          </button>

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <button
            onClick={resetAll}
            className="text-sm text-gray-400 hover:text-white flex items-center gap-2"
          >
            <RotateCcw size={14} />
            Reset
          </button>

        </div>

        <div className="bg-[#111827] border border-white/10 rounded-2xl overflow-hidden">

          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 size={18} className="text-purple-400" />
              <h2 className="font-semibold text-white">
                Generated Project
              </h2>
            </div>

            {result && (
              <button
                onClick={copyResult}
                className="text-sm text-gray-400 hover:text-white flex items-center gap-2"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>

          <div className="p-5 min-h-[450px]">

            {!result && !loading && (
              <div className="min-h-[400px] flex flex-col items-center justify-center text-center">
                <div className="p-5 rounded-2xl bg-purple-500/10 mb-4">
                  <FolderCode size={36} className="text-purple-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">
                  Your Project Starts Here
                </h3>
                <p className="text-gray-400 text-sm max-w-xs">
                  Describe your idea and AI will create your project plan and code.
                </p>
              </div>
            )}

            {loading && (
              <div className="min-h-[400px] flex flex-col items-center justify-center">
                <Loader2 size={35} className="text-purple-400 animate-spin mb-4" />
                <p className="text-white font-medium">
                  Building your project...
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  AI is preparing your project files.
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
