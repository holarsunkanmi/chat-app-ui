import { createSlice } from '@reduxjs/toolkit'
import { CONTACTS, REPLIES, seedState } from '@/lib/seed'

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    hydrated: false,
    activeId: null,
    conversations: [],
    messages: {},
    replyIndex: {}, // which canned reply each contact sends next
    announcement: '',
  },
  reducers: {
    hydrate(state, { payload }) {
      // A reply that was in flight when the page closed would otherwise leave "typing…" stuck on.
      state.conversations = payload.conversations.map((c) => ({ ...c, typing: false }))
      state.messages = payload.messages
      state.replyIndex = payload.replyIndex ?? {}
      state.hydrated = true
    },
    conversationOpened(state, { payload: id }) {
      state.activeId = id
      const conv = state.conversations.find((c) => c.id === id)
      if (conv) conv.unread = 0
    },
    conversationClosed(state) {
      state.activeId = null
    },
    draftChanged(state, { payload: { id, text } }) {
      const conv = state.conversations.find((c) => c.id === id)
      if (conv) conv.draft = text
    },
    messageSent: {
      reducer(state, { payload: { convId, message } }) {
        state.messages[convId].push(message)
        const conv = state.conversations.find((c) => c.id === convId)
        if (conv) conv.draft = ''
      },
      prepare(convId, text) {
        return { payload: { convId, message: { id: crypto.randomUUID(), from: 'me', text, time: Date.now(), status: 'sent' } } }
      },
    },
    typingChanged(state, { payload: { convId, typing } }) {
      const conv = state.conversations.find((c) => c.id === convId)
      if (conv) conv.typing = typing
      // Mark my messages as read once the other person starts typing back.
      if (typing) for (const m of state.messages[convId]) if (m.from === 'me') m.status = 'read'
    },
    replyReceived: {
      reducer(state, { payload: { convId, message } }) {
        const conv = state.conversations.find((c) => c.id === convId)
        if (!conv) return
        conv.typing = false
        state.messages[convId].push(message)
        state.replyIndex[convId] = (state.replyIndex[convId] ?? 0) + 1
        if (state.activeId !== convId) conv.unread += 1
        const name = CONTACTS.find((c) => c.id === convId)?.name ?? 'Someone'
        const msg = `New message from ${name}: ${message.text}`
        state.announcement = state.announcement === msg ? `${msg} ` : msg
      },
      prepare(convId, text) {
        return { payload: { convId, message: { id: crypto.randomUUID(), from: 'them', text, time: Date.now() } } }
      },
    },
    reset() {
      return { hydrated: true, activeId: null, replyIndex: {}, announcement: 'Demo conversations restored.', ...seedState() }
    },
  },
})

export const { hydrate, conversationOpened, conversationClosed, draftChanged, messageSent, typingChanged, replyReceived, reset } =
  chatSlice.actions
export default chatSlice.reducer

/** Thunk: send a message, then simulate the other person typing and replying. */
export function sendMessage(convId, text) {
  return (dispatch, getState) => {
    dispatch(messageSent(convId, text))
    const typingDelay = 700 + Math.random() * 600
    const replyDelay = typingDelay + 1400 + Math.random() * 1200
    setTimeout(() => dispatch(typingChanged({ convId, typing: true })), typingDelay)
    setTimeout(() => {
      const replies = REPLIES[convId] ?? ['👍']
      const i = getState().chat.replyIndex[convId] ?? 0
      dispatch(replyReceived(convId, replies[i % replies.length]))
    }, replyDelay)
  }
}

export const selectChat = (s) => s.chat
