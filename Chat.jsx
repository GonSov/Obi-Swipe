import React, { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

export default function Chat({ matchId, userId }) {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')

  useEffect(()=>{
    if(!matchId) return
    fetchMessages()
    const channel = supabase.channel('public:messages')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `match_id=eq.${matchId}` }, (payload)=>{
        setMessages(prev=>[...prev, payload.new])
      })
      .subscribe()
    return ()=> supabase.removeChannel(channel)
  }, [matchId])

  async function fetchMessages(){
    const { data } = await supabase
      .from('messages')
      .select('*')
      .eq('match_id', matchId)
      .order('created_at', { ascending: true })
    setMessages(data || [])
  }

  async function sendMessage(){
    if(!text.trim()) return
    await supabase.from('messages').insert({ match_id: matchId, sender: userId, content: text })
    setText('')
  }

  return (
    <div className="card container">
      <h3>Chat</h3>
      <div style={{minHeight:120, border:'1px solid #eee', padding:8}}>
        {messages.map(m=> <div key={m.id}><strong>{m.sender===userId? 'You': m.sender}:</strong> {m.content}</div>)}
      </div>
      <div style={{marginTop:8}}>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Say something" />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  )
}
