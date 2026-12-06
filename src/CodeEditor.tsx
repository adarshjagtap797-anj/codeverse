
import { useState } from 'react'
import {
  Code2, Play, RotateCcw, Copy, Check,
  Terminal, Sparkles
} from 'lucide-react'

const starterCode: Record<string, string> = {
  JavaScript: `// Welcome to CodeVerse!

console.log("Hello, CodeVerse!");

let a = 10;
let b = 20;

console.log("Sum:", a + b);`,
  Python: `# Welcome to CodeVerse!

print("Hello, CodeVerse!")

a = 10
b = 20

print("Sum:", a + b)`,
  Java: `// Welcome to CodeVerse!

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, CodeVerse!");
    }
}`,
  C: `// Welcome to CodeVerse!

#include <stdio.h>

int main() {
    printf("Hello, CodeVerse!");
    return 0;
}`,
  'C++': `// Welcome to CodeVerse!

#include <iostream>
using namespace std;

int main() {
    cout << "Hello, CodeVerse!";
    return 0;
}`
}

function CodeEditor() {
  const [language, setLanguage] = useState('JavaScript')
  const [code, setCode] = useState(starterCode.JavaScript)
  const [output, setOutput] = useState('Your output will appear here...')
  const [hasRun, setHasRun] = useState(false)
  const [copied, setCopied] = useState(false)

  const runCode = () => {
    if (language !== 'JavaScript') {
      setOutput(`Execution for ${language} is not connected yet.\nCurrently, only JavaScript execution is supported.`)
      setHasRun(true)
      return
    }

    const logs: string[] = []

    try {
      const customConsole = {
        log: (...args: unknown[]) => logs.push(args.map(String).join(' ')),
        error: (...args: unknown[]) => logs.push('Error: ' + args.map(String).join(' '))
      }

      const execute = new Function('console', code)
      execute(customConsole)

      setOutput(logs.length ? logs.join('\n') : 'Code executed successfully. No output.')
    } catch (error) {
      setOutput(`Error: ${error instanceof Error ? error.message : String(error)}`)
    }

    setHasRun(true)
  }

  const resetCode = () => {
    setCode(starterCode[language])
    setOutput('Your output will appear here...')
    setHasRun(false)
  }

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setOutput('Unable to copy code. Please copy it manually.')
    }
  }

  return (
    <div className="max-w-[1500px] mx-auto">
      <div className="mb-7">
        <div className="flex items-center gap-2 text-violet-400 text-sm mb-3">
          <Sparkles size={16} /> ONLINE CODE PLAYGROUND
        </div>
        <h1 className="text-3xl font-bold mb-2">Code Editor</h1>
        <p className="text-gray-400 text-sm">
          Write, test and experiment with your programming code.
        </p>
      </div>

      <div className="bg-[#101625] border border-white/10 rounded-2xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
              <Code2 size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold">main.code</p>
              <p className="text-xs text-gray-500">CodeVerse Editor</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={language}
              onChange={(e) => {
                const selected = e.target.value
                setLanguage(selected)
                setCode(starterCode[selected])
                setOutput('Your output will appear here...')
                setHasRun(false)
              }}
              className="bg-[#080b14] border border-white/10 rounded-lg px-3 py-2 text-sm outline-none"
            >
              {Object.keys(starterCode).map(lang => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>

            <button
              onClick={copyCode}
              className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-sm flex items-center gap-2"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Copied' : 'Copy'}
            </button>

            <button
              onClick={resetCode}
              className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-sm flex items-center gap-2"
            >
              <RotateCcw size={15} /> Reset
            </button>

            <button
              onClick={runCode}
              className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold flex items-center gap-2"
            >
              <Play size={15} /> Run Code
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2">
          <div className="border-b xl:border-b-0 xl:border-r border-white/10">
            <div className="flex items-center justify-between px-4 py-3 bg-[#0c1220]">
              <span className="text-xs text-gray-400">EDITOR</span>
              <span className="text-xs text-gray-500">{language}</span>
            </div>

            <div className="flex min-h-[420px] bg-[#080b14]">
              <div className="py-4 px-3 text-right text-gray-600 text-xs select-none border-r border-white/5">
                {code.split('\n').map((_, i) => (
                  <div key={i} className="leading-6">{i + 1}</div>
                ))}
              </div>

              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                className="flex-1 min-w-0 resize-y min-h-[420px] bg-transparent p-4 text-sm leading-6 text-emerald-300 font-mono outline-none"
                placeholder="Write your code here..."
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0c1220]">
              <Terminal size={15} className="text-violet-400" />
              <span className="text-xs text-gray-400">OUTPUT CONSOLE</span>
              {hasRun && <span className="ml-auto text-xs text-emerald-400">Finished</span>}
            </div>

            <div className="min-h-[420px] bg-[#080b14] p-5">
              <pre className="text-sm font-mono text-gray-300 whitespace-pre-wrap break-words">
                {output}
              </pre>
            </div>
          </div>
        </div>

        <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-500">
          <span>CodeVerse Playground</span>
          <span>UTF-8 • Spaces: 4</span>
        </div>
      </div>
    </div>
  )
}

export default CodeEditor
