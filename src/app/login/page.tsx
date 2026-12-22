'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!email || !password) return setError('Email and password are required.')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return setError(error.message)
    router.push('/lists')
  }

  return (
    <main className="max-w-md mx-auto p-6 mt-10">
      <h1 className="text-2xl font-bold mb-4">Team 29 To-Do - Login</h1>
      {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-3">{error}</p>}
      <form onSubmit={handleLogin} className="space-y-3">
        <input className="border w-full p-3 rounded" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border w-full p-3 rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="bg-teal-600 text-white w-full p-3 rounded">Log In</button>
      </form>
      <p className="mt-4">No account? <Link href="/signup" className="text-teal-600 underline">Sign up</Link></p>
      <p className="mt-2 text-sm text-gray-500">Test: judge@test.com / Judge123!</p>
    </main>
  )
}