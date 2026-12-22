'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

type List = { id: string; name: string; items: { done: boolean }[] }

export default function Lists() {
  const [lists, setLists] = useState<List[]>([])
  const [name, setName] = useState('')
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

      async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return router.push('/login')
    setUser(user)
    const { data, error } = await supabase.from('lists').select('*').order('created_at')
    if (error) { alert('Load error: ' + error.message); return }
    const listsWithItems = await Promise.all((data || []).map(async (list: any) => {
      const { data: items, error: itemError } = await supabase.from('items').select('id, done').eq('list_id', list.id)
      if (itemError) alert('Items count error: ' + itemError.message)
      return { ...list, items: items || [] }
    }))
    setLists(listsWithItems)
  }
  useEffect(() => { load() }, [])

  async function createList(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return alert('List name is required.')
    await supabase.from('lists').insert({ name, user_id: user.id })
    setName(''); load()
  }
  async function renameList(id: string, oldName: string) {
    const newName = prompt('Rename list', oldName)
    if (!newName?.trim()) return
    await supabase.from('lists').update({ name: newName }).eq('id', id)
    load()
  }
  async function deleteList(id: string) {
    if (!confirm('Delete this list and all its items?')) return
    await supabase.from('lists').delete().eq('id', id)
    load()
  }
  async function logout() {
    await supabase.auth.signOut(); router.push('/login')
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Lists</h1>
        <div className="text-sm">{user?.email} <button onClick={logout} className="ml-3 bg-gray-800 text-white px-3 py-1 rounded">Logout</button></div>
      </header>
      <form onSubmit={createList} className="flex gap-2 mb-6">
        <input className="border flex-1 p-3 rounded" placeholder="New list name" value={name} onChange={e=>setName(e.target.value)} />
        <button className="bg-teal-600 text-white px-4 rounded">Create</button>
      </form>
      <div className="space-y-3">
        {lists.map(list => {
          const open = list.items?.filter(i => !i.done).length || 0
          return (
            <div key={list.id} className="border p-4 rounded flex justify-between">
              <Link href={`/lists/${list.id}`} className="font-semibold">{list.name} <span className="text-sm text-gray-500">({open} open)</span></Link>
              <div className="space-x-2">
                <button onClick={()=>renameList(list.id, list.name)}>Rename</button>
                <button onClick={()=>deleteList(list.id)} className="text-red-600">Delete</button>
              </div>
            </div>
          )
        })}
        {lists.length === 0 && <p>No lists yet. Create your first list above.</p>}
      </div>
    </main>
  )
}