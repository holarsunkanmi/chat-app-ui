'use client'

import { useEffect, useState } from 'react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import chatReducer, { hydrate } from './chatSlice'
import { seedState } from '@/lib/seed'

const KEY = 'relay:chat:v1'

export default function StoreProvider({ children }) {
  const [store] = useState(() => configureStore({ reducer: { chat: chatReducer } }))

  useEffect(() => {
    // Load saved conversations in the browser (or create the demo data), then save on every change.
    let saved = null
    try {
      saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    } catch {
      /* ignore corrupt data */
    }
    const valid = saved && Array.isArray(saved.conversations) && saved.messages
    store.dispatch(hydrate(valid ? saved : seedState()))

    let last = store.getState().chat
    return store.subscribe(() => {
      const chat = store.getState().chat
      if (chat.conversations !== last.conversations || chat.messages !== last.messages) {
        last = chat
        try {
          const conversations = chat.conversations.map((c) => ({ ...c, typing: false }))
          localStorage.setItem(KEY, JSON.stringify({ conversations, messages: chat.messages, replyIndex: chat.replyIndex }))
        } catch {
          /* storage unavailable */
        }
      }
    })
  }, [store])

  return <Provider store={store}>{children}</Provider>
}
