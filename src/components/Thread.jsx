'use client'

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { dayLabel, sameDay, timeLabel } from '@/lib/format'
import { Avatar } from './Avatar'
import { Composer } from './Composer'

const STATUS_TEXT = { online: 'Online', away: 'Away', offline: 'Offline' }

export function Thread({ contact, conversation, messages, focusKey, onBack, onDraft, onSend }) {
  const scrollRef = useRef(null)
  const headingRef = useRef(null)
  const atBottom = useRef(true)
  const [showJump, setShowJump] = useState(false)
  const lastId = messages[messages.length - 1]?.id

  // Open at the newest message, and move focus to the conversation heading for keyboard and screen-reader users.
  useLayoutEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
    atBottom.current = true
  }, [contact.id])

  // focusKey changes each time the user opens a conversation (never on page load).
  useEffect(() => {
    if (focusKey) headingRef.current?.focus({ preventScroll: true })
  }, [focusKey])

  // When a message arrives: follow it if the reader is at the bottom, otherwise offer a "Jump to latest" button.
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    if (atBottom.current || messages[messages.length - 1]?.from === 'me') {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    } else {
      setShowJump(true)
    }
  }, [lastId, conversation.typing, messages])

  function onScroll() {
    const el = scrollRef.current
    atBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60
    if (atBottom.current) setShowJump(false)
  }

  return (
    <section aria-labelledby="thread-heading" className="flex h-full min-h-0 flex-col">
      <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-3 py-3 sm:px-5 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden dark:text-slate-200 dark:hover:bg-slate-800"
          aria-label="Back to chats"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <Avatar contact={contact} size="h-10 w-10 text-sm" />
        <div className="min-w-0">
          <h2 id="thread-heading" ref={headingRef} tabIndex={-1} className="truncate font-bold focus:outline-none">
            {contact.name}
          </h2>
          <p className="truncate text-sm text-slate-600 dark:text-slate-400">
            {conversation.typing ? 'typing…' : [STATUS_TEXT[contact.status], contact.role].filter(Boolean).join(' · ')}
          </p>
        </div>
      </header>

      <div
        ref={scrollRef}
        onScroll={onScroll}
        tabIndex={0}
        role="region"
        aria-label="Message history"
        className="relative min-h-0 flex-1 overflow-y-auto bg-slate-50 px-3 py-4 sm:px-6 dark:bg-slate-950">
        <ol className="mx-auto flex max-w-3xl flex-col gap-1.5" aria-label={`Messages with ${contact.name}`}>
          {messages.map((m, i) => {
            const prev = messages[i - 1]
            const newDay = !prev || !sameDay(prev.time, m.time)
            const mine = m.from === 'me'
            const grouped = prev && !newDay && prev.from === m.from && m.time - prev.time < 5 * 60_000
            return (
              <Fragment key={m.id}>
                {newDay && (
                  <li className="my-3 flex justify-center" aria-hidden="false">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-300">
                      {dayLabel(m.time)}
                    </span>
                  </li>
                )}
                <li className={`flex ${mine ? 'justify-end' : 'justify-start'} ${grouped ? '' : 'mt-2'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 shadow-sm sm:max-w-[70%] ${
                      mine
                        ? 'rounded-br-md bg-cyan-700 text-white'
                        : 'rounded-bl-md bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <p className="sr-only">{mine ? 'You' : contact.name.split(' ')[0]} said:</p>
                    <p className="whitespace-pre-wrap break-words">{m.text}</p>
                    <p className={`mt-0.5 text-right text-[11px] ${mine ? 'text-cyan-50' : 'text-slate-600 dark:text-slate-400'}`}>
                      <time dateTime={new Date(m.time).toISOString()}>{timeLabel(m.time)}</time>
                      {mine && <span> · {m.status === 'read' ? 'Seen' : 'Sent'}</span>}
                    </p>
                  </div>
                </li>
              </Fragment>
            )
          })}
          {conversation.typing && (
            <li className="mt-2 flex justify-start">
              <div className="rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm dark:bg-slate-800">
                <span className="sr-only">{contact.name} is typing</span>
                <span className="flex gap-1" aria-hidden="true">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="typing-dot h-2 w-2 rounded-full bg-slate-500 dark:bg-slate-400" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </span>
              </div>
            </li>
          )}
        </ol>
      </div>

      {showJump && (
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
              setShowJump(false)
            }}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg dark:bg-white dark:text-slate-900"
          >
            New messages ↓
          </button>
        </div>
      )}

      <Composer name={contact.name} draft={conversation.draft} onDraft={onDraft} onSend={onSend} />
    </section>
  )
}
