'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!email || !password) return setError('Email and password are required.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) return setError(error.message)
    router.push('/lists')
  }

  return (
    <main className="max-w-md mx-auto p-6 mt-10">
      <h1 className="text-2xl font-bold mb-4">Create Account</h1>
      {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-3">{error}</p>}
      <form onSubmit={handleSignup} className="space-y-3">
        <input className="border w-full p-3 rounded" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border w-full p-3 rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="bg-teal-600 text-white w-full p-3 rounded">Sign Up</button>
      </form>
      <p className="mt-4">Have account? <Link href="/login" className="text-teal-600 underline">Log in</Link></p>
    </main>
  )
}