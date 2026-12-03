# Relay: Chat App UI

A responsive and accessible chat interface built with **Next.js, React, Redux Toolkit and Tailwind CSS**. It covers the hard parts of a real messaging UI: conversation lists, unread counts, scroll handling, typing indicators and keyboard-friendly message writing. Replies are simulated, so you can try it without a backend.

**Live demo:** _add your Vercel URL here_

## Features
- **Conversation list** with search, last-message previews, timestamps, unread badges and online/away status
- **Message thread** with day separators ("Today", "Yesterday"), grouping of messages sent close together, timestamps and **Sent / Seen** receipts
- **Simulated replies**: after you send a message, the contact starts "typing…" and then replies. If you've switched to another chat, the unread count goes up instead
- **Composer** that grows with your text: **Enter** sends, **Shift + Enter** adds a new line. Includes an emoji picker, and a **separate draft is kept for each conversation**
- **Smart scrolling**: the thread follows new messages when you're at the bottom. If you've scrolled up, a "New messages ↓" button appears instead
- **Mobile layout**: the list and the thread are separate screens with a back button. On wider screens they sit side by side
- Conversations and drafts are saved in `localStorage`. **Reset demo** restores the example chats
- **Dark mode**

## Accessibility
- Incoming messages are announced through a polite live region ("New message from Ada Okafor: …"). Your own messages are not read back to you.
- Each message includes screen-reader text for who sent it ("You said:" / "Ada said:"), and a `<time>` element for when.
- Opening a conversation moves focus to its heading. Going back on mobile returns focus to the conversation you came from.
- Unread counts and online status are spoken as text, not shown by colour or a badge alone. Avatars are decorative.
- The emoji picker has a labelled toggle (`aria-expanded`). Every emoji button has a name, and <kbd>Esc</kbd> closes the picker and returns focus to the toggle.
- The scrollable message history is a labelled, focusable region, so keyboard users can scroll it.
- The typing animation turns off when `prefers-reduced-motion` is set.
- The app has **0 axe-core violations** at mobile and desktop sizes, in light and dark themes.

## State management
All chat state lives in a **Redux Toolkit** slice (`src/store/chatSlice.js`): conversations, messages, drafts, unread counts and typing status. The `sendMessage` thunk sends your message, then dispatches `typingChanged` and `replyReceived` on timers to simulate the other person. `StoreProvider` loads saved chats after the page loads in the browser and saves them on every change.

## Tech stack
Next.js 16 (App Router) · React 19 · JavaScript · Redux Toolkit · Tailwind CSS v4

## Running locally
```bash
npm install
npm run dev
```
Then open http://localhost:3000. To deploy, import the repo into Vercel and click **Deploy**.

## Project structure
```
src/
  app/                    layout.js (metadata, theme script, Redux provider), page.js
  components/
    ChatApp.jsx           App shell, responsive list/thread layout, live region
    ConversationList.jsx  Searchable conversation list
    Thread.jsx            Message history, day separators, typing indicator, scroll handling
    Composer.jsx          Auto-growing textarea, emoji picker, send
    Avatar.jsx
  store/                  chatSlice.js (reducers and sendMessage thunk), StoreProvider.jsx
  lib/                    seed.js (demo contacts and messages), format.js, theme helpers
```
