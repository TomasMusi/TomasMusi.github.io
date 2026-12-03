import { useEffect, useState } from 'react'
import { profile } from '../content'

// The address is assembled at runtime from its two halves — see the note on `profile.email`.
export const emailAddress = () => [profile.email.user, profile.email.domain].join(String.fromCharCode(64))

// null during prerender and the first client render, the real address once mounted. The prerendered
// HTML therefore only carries a "user (at) domain" text that people can read and harvesters mostly can't.
export function useEmail() {
  const [address, setAddress] = useState<string | null>(null)
  useEffect(() => setAddress(emailAddress()), [])
  return address
}
