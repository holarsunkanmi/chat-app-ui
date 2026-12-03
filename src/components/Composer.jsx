'use client'

import { useEffect, useId, useRef, useState } from 'react'

const EMOJI = ['😀', '😂', '😊', '😍', '🤔', '😅', '👍', '👏', '🙏', '🎉', '🔥', '🚀', '✅', '❤️', '👀', '💡']
const EMOJI_NAMES = ['grinning face', 'tears of joy', 'smiling face', 'heart eyes', 'thinking face', 'sweat smile', 'thumbs up', 'clapping', 'folded hands', 'party popper', 'fire', 'rocket', 'check mark', 'red heart', 'eyes', 'light bulb']

export function Composer({ name, draft, onDraft, onSend }) {
  const uid = useId()
  const textRef = useRef(null)
  const emojiButtonRef = useRef(null)
  const panelRef = useRef(null)
  const [emojiOpen, setEmojiOpen] = useState(false)

  // Grow the textarea with its content, up to about six lines.
  useEffect(() => {
    const el = textRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [draft])

  // Close the emoji panel on outside click.
  useEffect(() => {
    if (!emojiOpen) return
    const onDown = (e) => {
      if (!panelRef.current?.contains(e.target) && !emojiButtonRef.current?.contains(e.target)) setEmojiOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [emojiOpen])

  function send() {
    const text = draft.trim()
    if (!text) return
    onSend(text)
    textRef.current?.focus()
  }

  function insertEmoji(emoji) {
    const el = textRef.current
    const start = el?.selectionStart ?? draft.length
    const end = el?.selectionEnd ?? draft.length
    onDraft(draft.slice(0, start) + emoji + draft.slice(end))
    setEmojiOpen(false)
    requestAnimationFrame(() => {
      el?.focus()
      el?.setSelectionRange(start + emoji.length, start + emoji.length)
    })
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        send()
      }}
      className="relative border-t border-slate-200 bg-white p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-900"
    >
      {emojiOpen && (
        <div
          ref={panelRef}
          id={`${uid}-emoji`}
          role="group"
          aria-label="Emoji"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setEmojiOpen(false)
              emojiButtonRef.current?.focus()
            }
          }}
          className="absolute bottom-full left-3 mb-2 grid grid-cols-8 gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-800"
        >
          {EMOJI.map((e, i) => (
            <button
              key={e}
              type="button"
              onClick={() => insertEmoji(e)}
              aria-label={EMOJI_NAMES[i]}
              autoFocus={i === 0}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-xl hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              {e}
            </button>
          ))}
        </div>
      )}
      <div className="flex items-end gap-2">
        <button
          ref={emojiButtonRef}
          type="button"
          aria-label="Insert emoji"
          aria-expanded={emojiOpen}
          aria-controls={emojiOpen ? `${uid}-emoji` : undefined}
          onClick={() => setEmojiOpen((o) => !o)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
          </svg>
        </button>
        <label htmlFor={`${uid}-msg`} className="sr-only">Message {name}</label>
        <textarea
          ref={textRef}
          id={`${uid}-msg`}
          rows={1}
          value={draft}
          onChange={(e) => onDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              send()
            }
          }}
          aria-describedby={`${uid}-hint`}
          placeholder={`Message ${name.split(' ')[0]}`}
          className="max-h-40 min-h-11 flex-1 resize-none rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-cyan-700 px-4 font-semibold text-white hover:bg-cyan-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
        >
          <span className="hidden sm:inline">Send</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z" />
          </svg>
          <span className="sr-only sm:hidden">Send</span>
        </button>
      </div>
      <p id={`${uid}-hint`} className="mt-1.5 hidden text-xs text-slate-600 sm:block dark:text-slate-400">
        Press Enter to send, Shift + Enter for a new line.
      </p>
    </form>
  )
}
