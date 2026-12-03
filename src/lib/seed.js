// Demo contacts and conversations. Timestamps are generated relative to "now" so the app always looks current.

export const CONTACTS = [
  { id: 'ada', name: 'Ada Okafor', role: 'Product designer', color: 'bg-rose-700', status: 'online' },
  { id: 'team', name: 'Frontend Team', role: '4 members', color: 'bg-cyan-700', status: 'group' },
  { id: 'tunde', name: 'Tunde Bello', role: 'Backend engineer', color: 'bg-emerald-700', status: 'away' },
  { id: 'chioma', name: 'Chioma Eze', role: 'Recruiter, Northwind Labs', color: 'bg-violet-700', status: 'online' },
  { id: 'sam', name: 'Sam Adeyemi', role: 'QA engineer', color: 'bg-amber-700', status: 'offline' },
]

const MIN = 60_000
const HOUR = 60 * MIN
const DAY = 24 * HOUR

export const REPLIES = {
  ada: ['Love it! Can you share a screenshot? 🎨', 'That spacing looks much better now.', 'Let’s review it together tomorrow morning.'],
  team: ['Tunde: Nice, merging after lunch 🚀', 'Sam: I’ll run the regression tests on it.', 'Ada: Looks great on mobile too!'],
  tunde: ['The endpoint is live on staging now.', 'I added pagination, check the docs.', 'Give me 10 minutes, debugging something.'],
  chioma: ['Thanks! I’ll share this with the hiring manager.', 'Does Thursday at 2pm work for a quick call?', 'Great, I’ll send a calendar invite.'],
  sam: ['Found a small bug on Safari, sending details.', 'All tests passed ✅', 'Can you check the focus order on the modal?'],
}

export function seedState(now = Date.now()) {
  const msgs = (id, list) =>
    list.map(([from, text, ago], i) => ({ id: `${id}-${i}`, from, text, time: now - ago, status: from === 'me' ? 'read' : undefined }))
  const messages = {
    ada: msgs('ada', [
      ['them', 'Hey! Did you get a chance to look at the new dashboard designs?', 26 * HOUR],
      ['me', 'Yes! The card layout is really clean. One question about the empty states though.', 25.5 * HOUR],
      ['them', 'Sure, what about them?', 25 * HOUR],
      ['me', 'Could we add a short line of help text and a button to each one? It makes them less of a dead end.', 3 * HOUR],
      ['them', 'Good call. I’ll update the Figma file this afternoon 👍', 2.8 * HOUR],
      ['them', 'Also, the accessibility audit came back with only two minor issues!', 12 * MIN],
    ]),
    team: msgs('team', [
      ['them', 'Sam: Release candidate is ready for testing.', 2 * DAY],
      ['me', 'I’ll take the checkout flow.', 2 * DAY - 20 * MIN],
      ['them', 'Tunde: Payments API is stable on staging now.', 5 * HOUR],
      ['them', 'Ada: Reminder: design review at 3pm today.', 45 * MIN],
    ]),
    tunde: msgs('tunde', [
      ['me', 'Is the /orders endpoint returning the new status field yet?', 3 * DAY],
      ['them', 'Yes, deployed this morning. It’s one of pending, paid or shipped.', 3 * DAY - 2 * HOUR],
      ['me', 'Perfect, thanks!', 3 * DAY - 2 * HOUR + 5 * MIN],
    ]),
    chioma: msgs('chioma', [
      ['them', 'Hi Mubarak, I came across your portfolio and loved the accessibility work.', 5 * HOUR],
      ['them', 'Would you be open to a chat about a frontend role?', 5 * HOUR - 2 * MIN],
    ]),
    sam: msgs('sam', [
      ['them', 'Keyboard navigation on the Kanban board works perfectly now.', 6 * DAY],
      ['me', 'Great, thanks for testing it so thoroughly!', 6 * DAY - 30 * MIN],
    ]),
  }
  const conversations = CONTACTS.map((c) => ({
    id: c.id,
    unread: { ada: 1, team: 2, chioma: 2 }[c.id] ?? 0,
    draft: '',
    typing: false,
  }))
  return { conversations, messages }
}
