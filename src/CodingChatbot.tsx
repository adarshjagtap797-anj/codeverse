
import { useState } from 'react'
import { Send, Bot, User, Loader2, Trash2 } from 'lucide-react'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

export default function CodingChatbot() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const question = input.trim()
    const updatedMessages = [
      ...messages,
      { role: 'user' as const, content: question }
    ]

    setMessages(updatedMessages)
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('https://codeverse-cbqt.vercel.app/api/coding-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages })
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to get response.')
      }

      setMessages([
        ...updatedMessages,
        { role: 'assistant', content: data.reply }
      ])
    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: 'assistant',
          content: error instanceof Error ? error.message : 'Something went wrong.'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">AI Coding Chatbot</h1>
          <p className="text-gray-400 text-sm">Your personal AI programming assistant.</p>
        </div>
        <button
          onClick={() => setMessages([])}
          className="flex gap-2 items-center text-sm text-gray-400 hover:text-white"
        >
          <Trash2 size={16} /> Clear Chat
        </button>
      </div>

      <div className="bg-[#111827] border border-white/10 rounded-2xl p-4">
        <div className="h-[450px] overflow-y-auto space-y-4 mb-4">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <Bot size={45} className="text-purple-400 mb-4" />
              <h2 className="text-white font-semibold">Ask Anything About Coding</h2>
              <p className="text-gray-400 text-sm mt-2">
                Learn programming, fix errors and understand code.
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {message.role === 'assistant' && (
                <Bot size={22} className="text-purple-400 shrink-0 mt-1" />
              )}
              <div className={`max-w-[85%] rounded-xl p-4 text-sm whitespace-pre-wrap break-words ${
                message.role === 'user'
                  ? 'bg-purple-600 text-white'
                  : 'bg-[#080b14] text-gray-200 border border-white/10'
              }`}>
                {message.content}
              </div>
              {message.role === 'user' && (
                <User size={22} className="text-blue-400 shrink-0 mt-1" />
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-purple-400 text-sm">
              <Loader2 size={18} className="animate-spin" />
              AI is thinking...
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) sendMessage()
            }}
            placeholder="Ask your coding question..."
            className="flex-1 min-w-0 bg-[#080b14] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-5 rounded-xl"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
