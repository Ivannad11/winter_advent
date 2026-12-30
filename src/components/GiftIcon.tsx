import type { ReactNode } from 'react'
import type { GiftIconName } from '../data/gifts'

interface GiftIconProps {
  name: GiftIconName
  className?: string
}

export function GiftIcon({ name, className }: GiftIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  )
}

const iconPaths: Record<GiftIconName, ReactNode> = {
  trampoline: (
    <>
      <ellipse cx="32" cy="40" rx="20" ry="7" />
      <path d="M12 40v6c0 3.9 9 7 20 7s20-3.1 20-7v-6" />
      <path d="M22 28c2-8 6-12 10-12s8 4 10 12" />
      <circle cx="32" cy="14" r="3" />
    </>
  ),
  massage: (
    <>
      <path d="M18 42c0-8 6-14 14-14s14 6 14 14" />
      <path d="M14 46h36" />
      <path d="M24 22c2-5 5-8 8-8s6 3 8 8" />
      <path d="M20 18c-3 1-5 4-5 7" />
      <path d="M44 18c3 1 5 4 5 7" />
    </>
  ),
  padel: (
    <>
      <ellipse cx="24" cy="24" rx="10" ry="13" transform="rotate(-20 24 24)" />
      <path d="M30 34 40 52" />
      <circle cx="44" cy="20" r="4" />
      <path d="M18 20h8M20 26h8" />
    </>
  ),
  skates: (
    <>
      <path d="M16 28h18c4 0 8 3 10 7l4 7H18c-2 0-4-2-4-4V32c0-2 1-4 2-4Z" />
      <path d="M14 46h36" />
      <path d="M20 46v4M30 46v4M40 46v4" />
      <path d="M22 28v-8h8" />
    </>
  ),
  dinner: (
    <>
      <path d="M20 14v16c0 3 2 5 5 5v15" />
      <path d="M16 14v10M24 14v10" />
      <path d="M40 14c0 8 4 12 4 18v18" />
      <path d="M40 14c6 0 8 6 8 12" />
    </>
  ),
  snowboard: (
    <>
      <path d="M14 46c8-2 16-10 22-20 4-7 10-12 16-14" />
      <path d="M18 50c8-2 17-10 23-20" />
      <circle cx="28" cy="18" r="3" />
      <path d="M24 24c3 2 6 2 9 0" />
    </>
  ),
  banya: (
    <>
      <path d="M18 46V28l14-12 14 12v18" />
      <path d="M14 46h36" />
      <path d="M28 46V34h8v12" />
      <path d="M24 18c1-3 3-5 3-5M32 14c1-3 3-5 3-5M40 18c1-3 3-5 3-5" />
    </>
  ),
  pottery: (
    <>
      <path d="M22 22h20l-2 8c4 2 6 6 6 10 0 7-6 12-14 12s-14-5-14-12c0-4 2-8 6-10l-2-8Z" />
      <path d="M24 22c0-4 3-7 8-7s8 3 8 7" />
      <path d="M26 40c2 2 4 3 6 3s4-1 6-3" />
    </>
  ),
  cinema: (
    <>
      <rect x="12" y="18" width="40" height="28" rx="3" />
      <path d="M12 26h40" />
      <path d="M20 18v8M28 18v8M36 18v8M44 18v8" />
      <path d="M28 34h10l-5 6-5-6Z" />
    </>
  ),
  joker: (
    <>
      <rect x="16" y="12" width="32" height="40" rx="4" />
      <path d="M32 24v10" />
      <circle cx="32" cy="40" r="1.4" fill="currentColor" stroke="none" />
      <path d="M24 18h16" />
    </>
  ),
}
