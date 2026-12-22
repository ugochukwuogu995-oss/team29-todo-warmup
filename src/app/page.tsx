'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const router = useRouter()
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      router.push(data.user ? '/lists' : '/login')
    })
  }, [])
  return <p className="p-6">Loading...</p>
}