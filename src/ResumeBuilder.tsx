import { useState } from 'react'
import { jsPDF } from 'jspdf'
import {
  FileUser, Sparkles, Copy, Check,
  Loader2, RotateCcw
} from 'lucide-react'

export default function ResumeBuilder() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [education, setEducation] = useState('')
  const [skills, setSkills] = useState('')
  const [projects, setProjects] = useState('')
  const [experience, setExperience] = useState('')
  const [targetRole, setTargetRole] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const generateResume = async () => {
    if (!name.trim() || !education.trim() || !skills.trim()) {
      setError('Please fill Name, Education and Skills.')
      return
    }

    setLoading(true)
    setError('')
    setResult('')

    try {
      const response = await fetch(
        'https://codeverse-cbqt.vercel.app/api/generate-resume',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name, email, phone, education,
            skills, projects, experience, targetRole
          })
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Resume generation failed.')
      }

      setResult(data.result)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to generate resume.'
      )
    } finally {
      setLoading(false)
    }
  }

  const copyResume = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
const downloadPDF = () => {
  if (!result) return

  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 15
  const maxWidth = pageWidth - margin * 2

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)

  const lines = doc.splitTextToSize(result, maxWidth)
  let y = 20

  lines.forEach((line: string) => {
    if (y > 280) {
      doc.addPage()
      y = 20
    }

    doc.text(line, margin, y)
    y += 6
  })

  const safeName = name.trim().replace(/[^a-z0-9]/gi, '_')
  doc.save(`${safeName || 'Resume'}_Resume.pdf`)
}
  const resetForm = () => {
    setName('')
    setEmail('')
    setPhone('')
    setEducation('')
    setSkills('')
    setProjects('')
    setExperience('')
    setTargetRole('')
    setResult('')
    setError('')
  }

  const fields = [
    {
      label: 'Full Name *',
      value: name,
      set: setName,
      placeholder: 'Enter your full name'
    },
    {
      label: 'Email',
      value: email,
      set: setEmail,
      placeholder: 'your@email.com'
    },
    {
      label: 'Phone',
      value: phone,
      set: setPhone,
      placeholder: 'Enter phone number'
    },
    {
      label: 'Education *',
      value: education,
      set: setEducation,
      placeholder: 'Degree, College, CGPA, Year'
    },
    {
      label: 'Skills *',
      value: skills,
      set: setSkills,
      placeholder: 'Python, Java, React, SQL...'
    },
    {
      label: 'Projects',
      value: projects,
      set: setProjects,
      placeholder: 'Describe your projects'
    },
    {
      label: 'Experience',
      value: experience,
      set: setExperience,
      placeholder: 'Internships, work or achievements'
    },
    {
      label: 'Target Job Role',
      value: targetRole,
      set: setTargetRole,
      placeholder: 'Software Developer, Data Analyst...'
    }
  ]

  return (
    <div className="space-y-6">

      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-blue-500/10">
          <FileUser size={27} className="text-blue-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">AI Resume Builder</h1>
          <p className="text-sm text-gray-400">
            Create a professional resume with AI.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        <div className="bg-[#111827] border border-white/10 rounded-2xl p-5 space-y-4">

          <h2 className="text-white font-semibold">Your Information</h2>

          {fields.map((field) => (
            <div key={field.label}>
              <label className="text-sm text-gray-300 block mb-2">
                {field.label}
              </label>
              <textarea
                value={field.value}
                onChange={(e) => field.set(e.target.value)}
                placeholder={field.placeholder}
                rows={field.label === 'Projects' || field.label === 'Experience' ? 3 : 2}
                className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-blue-500 resize-y"
              />
            </div>
          ))}

          <button
            onClick={generateResume}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <><Loader2 size={18} className="animate-spin" /> Generating Resume...</>
            ) : (
              <><Sparkles size={18} /> Generate My Resume</>
            )}
          </button>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            onClick={resetForm}
            className="text-sm text-gray-400 hover:text-white flex items-center gap-2"
          >
            <RotateCcw size={14} /> Reset Form
          </button>

        </div>

        <div className="bg-[#111827] border border-white/10 rounded-2xl overflow-hidden">

          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-white font-semibold">Resume Preview</h2>
            {result && (
  <button
    onClick={downloadPDF}
    className="text-sm text-blue-400 hover:text-white mr-3"
  >
    Download PDF
  </button>
)}
            {result && (
              <button
                onClick={copyResume}
                className="text-gray-400 hover:text-white flex items-center gap-2 text-sm"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>

          <div className="p-5 min-h-[500px]">
            {!result && !loading && (
              <div className="min-h-[450px] flex flex-col items-center justify-center text-center">
                <FileUser size={45} className="text-blue-400 mb-4" />
                <h3 className="text-white font-semibold">Your Resume Preview</h3>
                <p className="text-gray-400 text-sm mt-2">
                  Fill your details and generate your professional resume.
                </p>
              </div>
            )}

            {loading && (
              <div className="min-h-[450px] flex flex-col items-center justify-center">
                <Loader2 size={35} className="text-blue-400 animate-spin mb-4" />
                <p className="text-white">AI is building your resume...</p>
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
