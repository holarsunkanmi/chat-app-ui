'use client'

import { useId, useState } from 'react'
import { CONTACTS } from '@/lib/seed'
import { listTimeLabel } from '@/lib/format'
import { Avatar } from './Avatar'

const STATUS_TEXT = { online: 'Online', away: 'Away', offline: 'Offline', group: 'Group' }

export function ConversationList({ conversations, messages, activeId, onOpen }) {
  const uid = useId()
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const rows = conversations
    .map((c) => {
      const contact = CONTACTS.find((x) => x.id === c.id)
      const list = messages[c.id] ?? []
      return { ...c, contact, last: list[list.length - 1] }
    })
    .filter((r) => r.contact && (!q || r.contact.name.toLowerCase().includes(q) || (r.last?.text ?? '').toLowerCase().includes(q)))
    .sort((a, b) => (b.last?.time ?? 0) - (a.last?.time ?? 0))

  return (
    <nav aria-labelledby={`${uid}-h`} className="flex h-full flex-col">
      <div className="border-b border-slate-200 p-4 dark:border-slate-800">
        <h2 id={`${uid}-h`} className="text-lg font-bold">Chats</h2>
        <label htmlFor={`${uid}-q`} className="sr-only">Search conversations</label>
        <input
          id={`${uid}-q`}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search conversations"
          className="mt-3 h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-400"
        />
      </div>
      {rows.length === 0 ? (
        <p className="p-4 text-sm text-slate-600 dark:text-slate-400">No conversations match “{query}”.</p>
      ) : (
        <ul className="flex-1 overflow-y-auto p-2">
          {rows.map(({ id, contact, last, unread, typing }) => {
            const active = id === activeId
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onOpen(id)}
                  aria-current={active ? 'true' : undefined}
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left ${
                    active ? 'bg-cyan-50 dark:bg-cyan-950' : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Avatar contact={contact} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className={`truncate ${unread ? 'font-bold' : 'font-semibold'} text-slate-900 dark:text-white`}>{contact.name}</span>
                      {last && <span className="shrink-0 text-xs text-slate-600 dark:text-slate-400">{listTimeLabel(last.time)}</span>}
                    </span>
                    <span className="mt-0.5 flex items-center justify-between gap-2">
                      <span className={`truncate text-sm ${unread ? 'font-medium text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'}`}>
                        {typing ? (
                          <em className="text-cyan-800 not-italic dark:text-cyan-300">typing…</em>
                        ) : last ? (
                          <>
                            {last.from === 'me' && <span className="text-slate-500 dark:text-slate-400">You: </span>}
                            {last.text}
                          </>
                        ) : (
                          'No messages yet'
                        )}
                      </span>
                      {unread > 0 && (
                        <span className="inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-cyan-700 px-1.5 text-xs font-bold text-white">
                          {unread}
                          <span className="sr-only"> unread {unread === 1 ? 'message' : 'messages'}</span>
                        </span>
                      )}
                    </span>
                    <span className="sr-only">, {STATUS_TEXT[contact.status]}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </nav>
  )
}
