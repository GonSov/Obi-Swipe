import React, { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import Auth from './Auth'
import Chat from './Chat'

export default function App(){
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)

  useEffect(()=>{
    setSession(supabase.auth.getSession().then(r=>r.data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((event, sess)=>{
      setSession(sess)
    })
    return ()=> listener?.subscription?.unsubscribe()
  }, [])

  useEffect(()=>{
    (async()=>{
      const user = (await supabase.auth.getUser()).data.user
      if(user){
        // try to load profile
        const { data } = await supabase.from('profiles').select('*').eq('auth_uid', user.id).single().maybeSingle()
        setProfile(data)
      }
    })()
  }, [session])

  if(!session) return <Auth />

  return (
    <div className="container">
      <h1>WizzAlt (Supabase)</h1>
      <p>Welcome! Your session is active.</p>
      <Chat matchId={1} userId={profile?.id || 'unknown'} />
    </div>
  )
}
