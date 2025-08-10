import React, { useState } from 'react'
import { supabase } from './supabaseClient'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e && e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({ email })
    setLoading(false)
    if (error) alert(error.message)
    else alert('Check your email for the login link')
  }

  return (
    <div className="card container">
      <h2>Sign in</h2>
      <form onSubmit={handleLogin}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
        <button type="submit">Send Magic Link</button>
      </form>
    </div>
  )
}
