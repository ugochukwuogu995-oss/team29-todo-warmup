'use client'
import { useEffect, useState, use } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

type Item = { id: string; text: string; done: boolean; due_date: string | null }

export default function ListDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [items, setItems] = useState<Item[]>([])
  const [listName, setListName] = useState('')
  const [text, setText] = useState('')
  const [due, setDue] = useState('')
  const [filter, setFilter] = useState<'all'|'open'|'done'>('all')
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return router.push('/login')
    setUser(user)
    const { data: list, error } = await supabase.from('lists').select('*').eq('id', id).single()
    if (error || !list) { alert('List load error: ' + (error?.message || 'not found')); return }
    setListName(list.name)
    const { data } = await supabase.from('items').select('*').eq('list_id', id).order('created_at')
    setItems(data || [])
  }
  useEffect(() => { load() }, [id])

  async function addItem(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) return alert('Item text is required.')
    await supabase.from('items').insert({ text, list_id: id, user_id: user.id, due_date: due || null })
    setText(''); setDue(''); load()
  }
  async function toggle(item: Item) {
    await supabase.from('items').update({ done: !item.done }).eq('id', item.id); load()
  }
  async function editItem(item: Item) {
    const newText = prompt('Edit item', item.text)
    if (!newText?.trim()) return
    await supabase.from('items').update({ text: newText }).eq('id', item.id); load()
  }
  async function deleteItem(itemId: string) {
    await supabase.from('items').delete().eq('id', itemId); load()
  }
  async function clearCompleted() {
    await supabase.from('items').delete().eq('list_id', id).eq('done', true); load()
  }

  const filtered = items.filter(i => filter==='all' ? true : filter==='open' ? !i.done : i.done).sort((a,b) => Number(a.done) - Number(b.done))
  const open = items.filter(i=>!i.done).length

  return (
    <main className="max-w-2xl mx-auto p-6">
      <Link href="/lists" prefetch={false} className="text-teal-600 underline">← Back to lists</Link>
      <h1 className="text-2xl font-bold my-4">{listName} <span className="text-sm text-gray-500">({open} open)</span></h1>
      <form onSubmit={addItem} className="flex gap-2 mb-4 flex-wrap">
        <input className="border flex-1 p-3 rounded" placeholder="New item" value={text} onChange={e=>setText(e.target.value)} />
        <input className="border p-3 rounded" type="date" value={due} onChange={e=>setDue(e.target.value)} />
        <button className="bg-teal-600 text-white px-4 rounded">Add</button>
      </form>
      <div className="flex gap-2 mb-4">
        {(['all','open','done'] as const).map(f=>(
          <button key={f} onClick={()=>setFilter(f)} className={`px-3 py-1 rounded border ${filter===f?'bg-teal-600 text-white':''}`}>{f}</button>
        ))}
        <button onClick={clearCompleted} className="ml-auto text-red-600">Clear completed</button>
      </div>
      <div className="space-y-2">
        {filtered.map(item=>{
          const overdue = item.due_date && !item.done && new Date(item.due_date) < new Date(new Date().toDateString())
          return (
            <div key={item.id} className={`border p-3 rounded flex justify-between ${overdue?'bg-red-50 border-red-300':''}`}>
              <label className="flex gap-2 items-center">
                <input type="checkbox" checked={item.done} onChange={()=>toggle(item)} />
                <span className={item.done?'line-through opacity-50':''}>{item.text} {item.due_date && <small>({item.due_date}{overdue?' - OVERDUE':''})</small>}</span>
              </label>
              <div className="space-x-2">
                <button onClick={()=>editItem(item)}>Edit</button>
                <button onClick={()=>deleteItem(item.id)} className="text-red-600">Delete</button>
              </div>
            </div>
          )
        })}
      </div>
    </main>
  )
}