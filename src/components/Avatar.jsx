import { initials } from '@/lib/format'

const DOT = {
  online: 'bg-emerald-500',
  away: 'bg-amber-400',
  offline: 'bg-slate-400',
}

/** Decorative avatar: the name and status are always given as text elsewhere. */
export function Avatar({ contact, size = 'h-11 w-11 text-sm' }) {
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white ${contact.color} ${size}`} aria-hidden="true">
      {contact.status === 'group' ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" />
        </svg>
      ) : (
        initials(contact.name)
      )}
      {DOT[contact.status] && (
        <span className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-900 ${DOT[contact.status]}`} />
      )}
    </span>
  )
}
