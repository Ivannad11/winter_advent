import { useEffect, useRef, useState } from 'react'
import type { Gift } from '../data/gifts'
import type { GiftStatus } from '../lib/storage'
import { GiftIcon } from './GiftIcon'

interface GiftModalProps {
  gift: Gift
  alreadyOpened: boolean
  status?: GiftStatus
  onClose: () => void
  onRevealed: () => void
  onPlan: () => void
  onUsed: () => void
}

const HOLD_MS = 980

export function GiftModal({
  gift,
  alreadyOpened,
  status,
  onClose,
  onRevealed,
  onPlan,
  onUsed,
}: GiftModalProps) {
  const [phase, setPhase] = useState<'sealed' | 'opening' | 'revealed'>(
    alreadyOpened ? 'revealed' : 'sealed',
  )
  const [progress, setProgress] = useState(alreadyOpened ? 1 : 0)
  const holdRef = useRef<number | null>(null)
  const startRef = useRef(0)
  const openedRef = useRef(alreadyOpened)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  const stopHold = () => {
    if (holdRef.current !== null) {
      window.cancelAnimationFrame(holdRef.current)
      holdRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      if (holdRef.current !== null) {
        window.cancelAnimationFrame(holdRef.current)
        holdRef.current = null
      }
    }
  }, [])

  const finishOpen = () => {
    if (openedRef.current) return
    openedRef.current = true
    stopHold()
    setProgress(1)
    setPhase('opening')
    burstSparks(canvasRef.current)
    window.setTimeout(() => {
      setPhase('revealed')
      onRevealed()
    }, reduceMotion ? 80 : 720)
  }

  const startHold = () => {
    if (openedRef.current || phase !== 'sealed') return
    if (reduceMotion) {
      finishOpen()
      return
    }
    startRef.current = performance.now()
    const tick = (now: number) => {
      const next = Math.min(1, (now - startRef.current) / HOLD_MS)
      setProgress(next)
      if (next >= 1) {
        finishOpen()
        return
      }
      holdRef.current = window.requestAnimationFrame(tick)
    }
    holdRef.current = window.requestAnimationFrame(tick)
    if (navigator.vibrate) navigator.vibrate(10)
  }

  const cancelHold = () => {
    if (openedRef.current) return
    stopHold()
    setProgress(0)
  }

  return (
    <div className="modal-root" role="presentation">
      <button type="button" className="modal-backdrop" aria-label="Закрыть" onClick={onClose} />
      <div
        className={`modal-sheet phase-${phase}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gift-title"
      >
        <canvas ref={canvasRef} className="spark-canvas" aria-hidden="true" />
        <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>

        {phase !== 'revealed' ? (
          <div className="unwrap">
            <p className="unwrap-kicker">Конверт {String(gift.day).padStart(2, '0')}</p>
            <p className="unwrap-date">{gift.dateLabel}</p>
            <div className={`unwrap-envelope ${phase === 'opening' ? 'is-opening' : ''}`}>
              <div className="unwrap-flap" />
              <div className="unwrap-letter" aria-hidden="true" />
              <button
                type="button"
                className="unwrap-seal"
                style={{ ['--progress' as string]: String(progress) }}
                onPointerDown={(event) => {
                  event.preventDefault()
                  event.currentTarget.setPointerCapture(event.pointerId)
                  startHold()
                }}
                onPointerUp={cancelHold}
                onPointerCancel={cancelHold}
                onKeyDown={(event) => {
                  if (event.key === ' ' || event.key === 'Enter') {
                    event.preventDefault()
                    startHold()
                  }
                }}
                onKeyUp={(event) => {
                  if (event.key === ' ' || event.key === 'Enter') cancelHold()
                }}
                aria-label="Нажми и удерживай, чтобы развернуть"
              >
                <span className="unwrap-seal-ring" />
                <span className="unwrap-seal-core">✦</span>
              </button>
            </div>
            <p className="unwrap-hint">
              {progress > 0 && progress < 1 ? 'Ещё чуть-чуть…' : 'Нажми и удерживай, чтобы развернуть'}
            </p>
          </div>
        ) : (
          <div className="gift-reveal">
            <div className="gift-visual">
              <GiftIcon name={gift.icon} className="gift-icon" />
            </div>
            <span className={`gift-badge cat-${gift.category}`}>{gift.category}</span>
            <h2 id="gift-title">{gift.title}</h2>
            <p className="gift-date">{gift.dateLabel}</p>
            <blockquote className="gift-note">{gift.note}</blockquote>
            <div className="gift-actions">
              {status === 'used' ? (
                <p className="gift-status is-used">Использовали ✓</p>
              ) : status === 'planned' ? (
                <>
                  <p className="gift-status">В планах</p>
                  <button type="button" className="btn btn-gold" onClick={onUsed}>
                    Использовали ✓
                  </button>
                </>
              ) : (
                <button type="button" className="btn btn-gold" onClick={onPlan}>
                  Запомнить в планы
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function burstSparks(canvas: HTMLCanvasElement | null) {
  if (!canvas) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const rect = canvas.parentElement?.getBoundingClientRect()
  const width = rect?.width ?? 320
  const height = rect?.height ?? 480
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const sparks = Array.from({ length: 42 }, () => ({
    x: width / 2,
    y: height * 0.46,
    vx: (Math.random() - 0.5) * 7,
    vy: Math.random() * -6 - 1.5,
    life: 1,
    size: Math.random() * 2.4 + 0.8,
    hue: Math.random() > 0.5 ? 42 : 28,
  }))

  const start = performance.now()
  const draw = (now: number) => {
    const elapsed = now - start
    ctx.clearRect(0, 0, width, height)
    for (const spark of sparks) {
      spark.x += spark.vx
      spark.y += spark.vy
      spark.vy += 0.12
      spark.life -= 0.018
      if (spark.life <= 0) continue
      ctx.beginPath()
      ctx.fillStyle = `hsla(${spark.hue}, 70%, 72%, ${spark.life})`
      ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2)
      ctx.fill()
    }
    if (elapsed < 900) window.requestAnimationFrame(draw)
    else ctx.clearRect(0, 0, width, height)
  }

  window.requestAnimationFrame(draw)
}
