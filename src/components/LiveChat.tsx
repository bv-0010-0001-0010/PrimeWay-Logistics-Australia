import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'

interface ChatMsg {
  from: 'bot' | 'user'
  text: string
}

const autoReplies: { match: RegExp; reply: string }[] = [
  { match: /track|where|shipment|parcel/i, reply: 'You can track any shipment on our Tracking page — just enter your PW ID (e.g. PW1001). Want me to point you there?' },
  { match: /quote|price|cost|how much/i, reply: 'Happy to help with a quote! Head to our Contact page and submit the Get Quote form — our team replies within an hour.' },
  { match: /hour|open|time/i, reply: 'Our operations desk runs Mon–Fri 7am–6pm, Sat 8am–1pm, with 24/7 support for active freight.' },
  { match: /job|career|driver|hiring/i, reply: 'We are hiring! Check the Careers page for current driver, operations and warehouse roles.' },
  { match: /hi|hello|hey/i, reply: 'Hi there! 👋 I\'m PrimeBot. Ask me about tracking, quotes, services or careers.' },
]

const defaultReply =
  'Thanks for your message! A PrimeWay specialist will follow up. In the meantime, ask me about tracking, quotes, services or hours.'

export default function LiveChat() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMsg[]>([
    { from: 'bot', text: 'Welcome to PrimeWay Logistics 🚚 How can we help you today?' },
  ])
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing, open])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setMessages((m) => [...m, { from: 'user', text }])
    setInput('')
    setTyping(true)
    const found = autoReplies.find((r) => r.match.test(text))
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { from: 'bot', text: found ? found.reply : defaultReply }])
    }, 900)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-50 w-[min(360px,calc(100vw-3rem))] rounded-2xl overflow-hidden shadow-cardhover bg-cardwhite dark:bg-[#0e2a5e] border border-hairline dark:border-white/10"
            role="dialog"
            aria-label="Live chat"
          >
            <div className="bg-navy-gradient text-white px-5 py-4 flex items-center justify-between">
              <div>
                <p className="font-heading font-semibold leading-tight">PrimeBot Support</p>
                <p className="text-xs text-white/70 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400" /> Online now
                </p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="hover:text-orange">
                <X size={20} />
              </button>
            </div>

            <div className="h-72 overflow-y-auto px-4 py-4 space-y-3 bg-offwhite dark:bg-navy-deep">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm leading-snug ${
                      m.from === 'user'
                        ? 'bg-orange text-white rounded-br-sm'
                        : 'bg-white dark:bg-[#0e2a5e] text-ink dark:text-white border border-hairline dark:border-white/10 rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-[#0e2a5e] border border-hairline dark:border-white/10 rounded-2xl rounded-bl-sm px-4 py-3">
                    <span className="flex gap-1">
                      {[0, 1, 2].map((d) => (
                        <motion.span
                          key={d}
                          className="w-1.5 h-1.5 rounded-full bg-muted"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form onSubmit={send} className="flex items-center gap-2 p-3 border-t border-hairline dark:border-white/10 bg-cardwhite dark:bg-[#0e2a5e]">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                aria-label="Chat message"
                className="flex-1 bg-offwhite dark:bg-navy-deep rounded-full px-4 py-2.5 text-sm outline-none border border-transparent focus:border-orange text-ink dark:text-white"
              />
              <button type="submit" className="btn-primary !p-2.5" aria-label="Send message">
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 grid place-items-center w-14 h-14 rounded-full bg-orange-gradient text-white shadow-glow hover:scale-105 transition-transform"
        aria-label={open ? 'Close chat' : 'Open live chat'}
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </>
  )
}
