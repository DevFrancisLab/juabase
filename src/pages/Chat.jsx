import React, { useState, useRef, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import { getAuthUser } from '../utils/auth'
import generateAIResponse from '../utils/ai'

function Message({ m }){
  const isAI = m.from === 'ai'
  return (
    <div className={`flex ${isAI? 'justify-start' : 'justify-end'}`}> 
      <div className={`max-w-[78%] px-4 py-3 rounded-lg ${isAI? 'bg-white text-primary border border-border' : 'bg-accent text-white'}`}>
        {m.text}
      </div>
    </div>
  )
}

export default function Chat(){
  const user = getAuthUser() || { name: 'You' }
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hello — I am Kuzana Brain. Ask about workflow, operations, clients, or engineering.' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const listRef = useRef(null)

  useEffect(()=>{
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, isTyping])

  function send(){
    if (!input.trim()) return
    const text = input.trim()
    const userMsg = { from: 'user', text }
    setMessages((s)=>[...s, userMsg])
    setInput('')

    // show typing indicator
    setIsTyping(true)
    setTimeout(()=>{
      const aiText = generateAIResponse(text)
      const ai = { from: 'ai', text: aiText }
      setMessages((s)=>[...s, ai])
      setIsTyping(false)
    }, 1000)
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 bg-background flex flex-col">
        <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-primary">Kuzana Brain</h2>
              <div className="text-sm text-gray-500">Chat with your organization's AI memory — {user.name}</div>
            </div>
            <div className="text-sm text-gray-500">Local demo — no external APIs</div>
          </div>

          <div ref={listRef} className="mt-4 flex-1 overflow-auto p-4 card flex flex-col gap-3">
            {messages.map((m, i)=>(
              <div key={i} className={m.from === 'ai' ? 'flex justify-start' : 'flex justify-end'}>
                <div className={`chat-bubble ${m.from === 'ai' ? 'chat-bubble-ai' : 'chat-bubble-user'}`}>
                  {m.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start items-center text-sm text-gray-500">
                <div className="chat-bubble chat-bubble-ai">
                  <span className="typing-dots"><span></span><span></span><span></span></span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4">
            <div className="flex gap-3 items-center">
              <input value={input} onChange={(e)=>setInput(e.target.value)} onKeyDown={(e)=>{if(e.key==='Enter') send()}} className="flex-1 px-4 py-3 border border-border rounded-md" placeholder="Ask about your company's workflow, operations, clients, or engineering..." />
              <button onClick={send} className="btn btn-primary">Send</button>
            </div>
            <div className="mt-2 text-xs text-gray-500">Responses are generated locally from internal knowledge patterns.</div>
          </div>
        </div>
      </main>
    </div>
  )
}
