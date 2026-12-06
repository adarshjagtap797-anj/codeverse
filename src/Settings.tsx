
import { useState } from 'react'
import {
  User, Palette, Type, Bell, Shield,
  Save, Moon, Sun, CheckCircle2
} from 'lucide-react'

function Settings() {
  const [name, setName] = useState('Student')
  const [email, setEmail] = useState('student@example.com')
  const [theme, setTheme] = useState('Dark')
  const [fontSize, setFontSize] = useState('Medium')
  const [notifications, setNotifications] = useState(true)
  const [message, setMessage] = useState('')

  const saveSettings = () => {
    localStorage.setItem('codeverse-settings', JSON.stringify({
      name, email, theme, fontSize, notifications
    }))
    setMessage('Settings saved successfully!')
    setTimeout(() => setMessage(''), 2500)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <p className="text-violet-400 text-sm mb-3">PERSONALIZE YOUR SPACE</p>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400 text-sm">Manage your profile and preferences.</p>
      </div>

      <div className="space-y-5">

        <section className="bg-[#101625] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <User className="text-violet-400" />
            <h2 className="font-bold text-lg">Profile Information</h2>
          </div>

          <label className="block text-sm text-gray-400 mb-2">Full Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-[#080b14] border border-white/10 rounded-xl p-3 mb-5 outline-none focus:border-violet-500 text-sm"
          />

          <label className="block text-sm text-gray-400 mb-2">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-[#080b14] border border-white/10 rounded-xl p-3 outline-none focus:border-violet-500 text-sm"
          />
        </section>

        <section className="bg-[#101625] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Palette className="text-violet-400" />
            <h2 className="font-bold text-lg">Appearance</h2>
          </div>

          <p className="text-sm text-gray-400 mb-3">Choose Theme</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {['Dark', 'Light'].map(item => (
              <button
                key={item}
                onClick={() => setTheme(item)}
                className={`p-4 rounded-xl border flex items-center justify-center gap-2 ${
                  theme === item
                    ? 'border-violet-500 bg-violet-500/10 text-violet-300'
                    : 'border-white/10 text-gray-400'
                }`}
              >
                {item === 'Dark' ? <Moon size={18} /> : <Sun size={18} />}
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-3">
            <Type className="text-violet-400" size={18} />
            <p className="text-sm text-gray-400">Font Size</p>
          </div>

          <select
            value={fontSize}
            onChange={e => setFontSize(e.target.value)}
            className="w-full bg-[#080b14] border border-white/10 rounded-xl p-3 text-sm outline-none"
          >
            <option>Small</option>
            <option>Medium</option>
            <option>Large</option>
          </select>
        </section>

        <section className="bg-[#101625] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <Bell className="text-violet-400" />
            <h2 className="font-bold text-lg">Notifications</h2>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Learning Notifications</p>
              <p className="text-xs text-gray-500 mt-1">Receive learning reminders and updates.</p>
            </div>

            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full p-1 transition ${
                notifications ? 'bg-violet-600' : 'bg-gray-600'
              }`}
            >
              <span className={`block w-4 h-4 bg-white rounded-full transition ${
                notifications ? 'translate-x-6' : ''
              }`} />
            </button>
          </div>
        </section>

        <section className="bg-[#101625] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="text-violet-400" />
            <h2 className="font-bold text-lg">Account & Privacy</h2>
          </div>
          <p className="text-sm text-gray-400">
            Your profile preferences are stored locally in this browser.
          </p>
        </section>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={saveSettings}
            className="bg-violet-600 hover:bg-violet-500 rounded-xl px-6 py-3 text-sm font-semibold flex items-center gap-2"
          >
            <Save size={17} /> Save Settings
          </button>

          {message && (
            <p className="text-sm text-emerald-400 flex items-center gap-2">
              <CheckCircle2 size={17} /> {message}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings
