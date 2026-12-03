'use client'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CONTACTS } from '@/lib/seed'
import { useTheme } from '@/lib/useTheme'
import { conversationClosed, conversationOpened, draftChanged, reset, selectChat, sendMessage } from '@/store/chatSlice'
import { ConversationList } from './ConversationList'
import { Thread } from './Thread'

export default function ChatApp() {
  const dispatch = useDispatch()
  const { hydrated, activeId, conversations, messages, announcement } = useSelector(selectChat)
  const { theme, toggle } = useTheme('relay:theme')
  const [focusKey, setFocusKey] = useState(0)

  const active = conversations.find((c) => c.id === activeId)
  const contact = CONTACTS.find((c) => c.id === activeId)
  const totalUnread = conversations.reduce((n, c) => n + c.unread, 0)

  function open(id) {
    dispatch(conversationOpened(id))
    setFocusKey((k) => k + 1)
  }

  function back() {
    const id = activeId
    dispatch(conversationClosed())
    // Return focus to the conversation the user came from.
    requestAnimationFrame(() => {
      const btn = Array.from(document.querySelectorAll('nav button')).find((b) => b.textContent.includes(CONTACTS.find((c) => c.id === id)?.name))
      btn?.focus()
    })
  }

  return (
    <div className="flex h-dvh flex-col bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <a href="#chat" className="sr-only z-50 rounded-lg bg-cyan-700 px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to chat
      </a>
      <header className="flex items-center justify-between gap-3 bg-cyan-800 px-4 py-2.5 text-white dark:bg-slate-950">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/favicon.svg" alt="" width={30} height={30} className="rounded-md ring-1 ring-white/30" />
          <h1 className="text-lg font-bold tracking-tight">
            Relay
            {totalUnread > 0 && <span className="sr-only">, {totalUnread} unread messages</span>}
          </h1>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => dispatch(reset())}
            className="rounded-lg px-3 py-2 text-sm font-semibold text-cyan-50 hover:bg-white/10"
          >
            Reset demo
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={theme === 'dark'}
            aria-label="Dark mode"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white/10"
          >
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" /></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
            )}
          </button>
        </div>
      </header>

      <main id="chat" tabIndex={-1} className="flex min-h-0 flex-1 focus:outline-none">
        {!hydrated ? (
          <p role="status" className="m-auto text-slate-600 dark:text-slate-400">Loading conversations…</p>
        ) : (
          <>
            <div className={`w-full shrink-0 border-r border-slate-200 md:block md:w-80 lg:w-96 dark:border-slate-800 ${active ? 'hidden' : 'block'}`}>
              <ConversationList conversations={conversations} messages={messages} activeId={activeId} onOpen={open} />
            </div>
            <div className={`min-w-0 flex-1 ${active ? 'block' : 'hidden md:flex'}`}>
              {active && contact ? (
                <Thread
                  key={contact.id}
                  contact={contact}
                  conversation={active}
                  messages={messages[contact.id] ?? []}
                  focusKey={focusKey}
                  onBack={back}
                  onDraft={(text) => dispatch(draftChanged({ id: contact.id, text }))}
                  onSend={(text) => dispatch(sendMessage(contact.id, text))}
                />
              ) : (
                <div className="m-auto max-w-sm p-8 text-center">
                  <p className="text-lg font-semibold">Select a conversation</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Pick a chat on the left to read messages. Replies are simulated, so feel free to say hello.
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </div>
  )
}
