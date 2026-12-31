import type { ReactNode } from 'react'
import type { GiftMark as GiftMarkName } from '../data/gifts'

interface GiftMarkProps {
  name: GiftMarkName
  className?: string
}

export function GiftMark({ name, className }: GiftMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {marks[name]}
    </svg>
  )
}

const sprig = (
  <>
    <path d="M36 58V28" />
    <path d="M36 40c-7-2-11-8-11-14 7 1 11 6 11 14Z" />
    <path d="M36 36c7-2 11-8 11-14-7 1-11 6-11 14Z" />
    <path d="M36 50c-6-1-10-5-11-10 6 1 10 4 11 10Z" />
    <path d="M36 47c6-1 10-5 11-10-6 1-10 4-11 10Z" />
  </>
)

const marks: Record<GiftMarkName, ReactNode> = {
  trampoline: (
    <>
      {sprig}
      <path d="M22 22c4-6 8-8 14-8s10 2 14 8" />
      <circle cx="36" cy="16" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  massage: (
    <>
      <path d="M24 46c2-10 7-16 12-16s10 6 12 16" />
      <path d="M20 50h32" />
      <path d="M30 28c1.5-5 3.5-8 6-8s4.5 3 6 8" />
      <path d="M18 24c2 1 3 3 3 5" />
      <path d="M54 24c-2 1-3 3-3 5" />
    </>
  ),
  padel: (
    <>
      <ellipse cx="30" cy="28" rx="9" ry="12" transform="rotate(-18 30 28)" />
      <path d="M35 38 44 56" />
      <circle cx="48" cy="22" r="3.2" />
      <path d="M24 24h8M26 30h7" />
    </>
  ),
  skates: (
    <>
      <path d="M20 34h20c4 0 7 3 9 7l3 6H22c-2 0-3-1.5-3-3.5V37c0-1.6.8-3 1-3Z" />
      <path d="M18 50h34" />
      <path d="M24 50v4M34 50v4M44 50v4" />
      <path d="M26 34v-8h8" />
    </>
  ),
  dinner: (
    <>
      <path d="M26 16v18c0 3 2 5 4 5v17" />
      <path d="M22 16v10M30 16v10" />
      <path d="M44 16c0 8 4 11 4 17v23" />
      <path d="M44 16c5 0 7 5 7 11" />
    </>
  ),
  snowboard: (
    <>
      <path d="M16 50c10-3 18-12 24-22 4-7 10-12 16-14" />
      <path d="M20 54c10-3 18-12 24-22" />
      <path d="M28 20c2-4 6-6 10-4" />
      <circle cx="30" cy="18" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  banya: (
    <>
      <path d="M22 50V32l14-12 14 12v18" />
      <path d="M18 50h36" />
      <path d="M32 50V38h8v12" />
      <path d="M28 20c1-3 2-4 2-4M36 16c1-3 2-4 2-4M44 20c1-3 2-4 2-4" />
    </>
  ),
  scent: (
    <>
      <path d="M30 30h12v22H30z" />
      <path d="M33 30v-6h6v6" />
      <path d="M36 18c0-3 2-5 2-5" />
      <path d="M32 16c-1-3 1-5 1-5" />
      <path d="M40 16c1-3-1-5-1-5" />
    </>
  ),
  linen: (
    <>
      <path d="M18 28h36v24H18z" />
      <path d="M18 36h36" />
      <path d="M24 28c0-5 4-8 8-8h8c4 0 8 3 8 8" />
      <path d="M28 44h16" />
    </>
  ),
}
