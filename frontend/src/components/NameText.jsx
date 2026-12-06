import { profile } from '../data/profile.js'

export default function NameText({ className = '' }) {
  const parts = profile.name.split(/\s+/).filter(Boolean)
  const lastName = parts.pop()

  return (
    <span className={className}>
      {parts.join(' ')}{' '}
      <span className="text-accent">{lastName}</span>
    </span>
  )
}
