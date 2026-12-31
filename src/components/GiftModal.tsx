import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CALENDAR, categoryLabel, placeLabel, romanNumeral, type Gift } from '../data/gifts'
import { isAcceptedAnswer } from '../lib/answer'
import type { GiftStatus } from '../lib/storage'
import { GiftMark } from './GiftMark'

interface GiftModalProps {
  gift: Gift
  alreadyOpened: boolean
  previewMode: boolean
  status?: GiftStatus
  onClose: () => void
  onRevealed: () => void
  onPlan: () => void
  onUsed: () => void
}

export function GiftModal({
  gift,
  alreadyOpened,
  previewMode,
  status,
  onClose,
  onRevealed,
  onPlan,
  onUsed,
}: GiftModalProps) {
  const [phase, setPhase] = useState<'sealed' | 'opening' | 'revealed'>(
    alreadyOpened ? 'revealed' : 'sealed',
  )
  const [answer, setAnswer] = useState('')
  const [hintVisible, setHintVisible] = useState(false)
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)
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

  const finishOpen = () => {
    if (openedRef.current) return
    openedRef.current = true
    setPhase('opening')
    shimmer(canvasRef.current)
    window.setTimeout(() => {
      setPhase('revealed')
      onRevealed()
    }, reduceMotion ? 80 : 780)
  }

  const submitAnswer = (event?: FormEvent) => {
    event?.preventDefault()
    if (phase !== 'sealed' || openedRef.current) return
    if (isAcceptedAnswer(answer, gift.answers)) {
      setError(false)
      finishOpen()
      return
    }
    setError(true)
    setShake(true)
    window.setTimeout(() => setShake(false), 420)
  }

  return (
    <div className="modal-root" role="presentation">
      <button type="button" className="modal-backdrop" aria-label="Закрыть" onClick={onClose} />
      <div
        className={`modal-sheet phase-${phase}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={phase === 'revealed' ? 'gift-title' : 'riddle-title'}
      >
        <canvas ref={canvasRef} className="spark-canvas" aria-hidden="true" />
        <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>

        {phase !== 'revealed' ? (
          <div className="unwrap">
            <p className="unwrap-kicker">Приглашение {romanNumeral(gift.id)}</p>
            <p className="unwrap-date">{gift.dateLabel}</p>
            <div className={`unwrap-envelope ${phase === 'opening' ? 'is-opening' : ''}`}>
              <div className="unwrap-flap" />
              <div className="unwrap-letter" aria-hidden="true" />
              <div className={`unwrap-seal ${phase === 'opening' ? 'is-opening' : ''}`} aria-hidden="true">
                <span className="unwrap-seal-core">{romanNumeral(gift.id)}</span>
              </div>
            </div>

            {phase === 'sealed' ? (
              <form className="riddle" onSubmit={submitAnswer}>
                <h2 id="riddle-title">Загадка конверта</h2>
                <p className="riddle-text">{gift.riddle}</p>
                <label className="riddle-label" htmlFor="riddle-answer">
                  Ключевое слово
                </label>
                <input
                  id="riddle-answer"
                  className={`riddle-input ${shake ? 'is-shaking' : ''}`}
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value)
                    if (error) setError(false)
                  }}
                  placeholder="Введите ключевое слово…"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                />
                <button type="submit" className="btn btn-ink">
                  Распечатать конверт
                </button>
                {error ? (
                  <p className="riddle-error" role="status">
                    Почти… попробуй ещё раз или загляни в подсказку
                  </p>
                ) : null}
                <button
                  type="button"
                  className="riddle-hint-toggle"
                  onClick={() => setHintVisible(true)}
                >
                  Подсказка
                </button>
                {hintVisible ? <p className="riddle-hint">{gift.hint}</p> : null}
                {previewMode ? (
                  <button type="button" className="riddle-preview" onClick={finishOpen}>
                    Показать ответ (превью)
                  </button>
                ) : null}
              </form>
            ) : (
              <p className="unwrap-hint">Печать раскрывается…</p>
            )}
          </div>
        ) : (
          <article className="invitation">
            <div className="invitation-frame">
              <p className="invitation-kicker">Приглашение {romanNumeral(gift.id)}</p>
              <GiftMark name={gift.mark} className="gift-mark" />
              <span className="gift-badge">{categoryLabel(gift)}</span>
              <h2 id="gift-title">{gift.title}</h2>
              <p className="gift-date">{gift.dateLabel}</p>
              <blockquote className="gift-note">{gift.note}</blockquote>
              <p className="gift-pace">{CALENDAR.pace}</p>
              <p className="gift-place">
                <span>Место</span>
                {placeLabel(gift)}
              </p>
              <div className="gift-actions">
                {status === 'used' ? (
                  <p className="gift-status is-used">Использовали ✓</p>
                ) : status === 'planned' ? (
                  <>
                    <p className="gift-status">В планах</p>
                    <button type="button" className="btn btn-ink" onClick={onUsed}>
                      Использовали ✓
                    </button>
                  </>
                ) : (
                  <button type="button" className="btn btn-ink" onClick={onPlan}>
                    Запомнить в планы
                  </button>
                )}
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  )
}

function shimmer(canvas: HTMLCanvasElement | null) {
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

  const motes = Array.from({ length: 18 }, () => ({
    x: width / 2 + (Math.random() - 0.5) * 40,
    y: height * 0.42 + (Math.random() - 0.5) * 20,
    vx: (Math.random() - 0.5) * 1.4,
    vy: Math.random() * -1.2 - 0.2,
    life: 1,
    size: Math.random() * 1.4 + 0.4,
  }))

  const start = performance.now()
  const draw = (now: number) => {
    const elapsed = now - start
    ctx.clearRect(0, 0, width, height)
    for (const mote of motes) {
      mote.x += mote.vx
      mote.y += mote.vy
      mote.life -= 0.012
      if (mote.life <= 0) continue
      ctx.beginPath()
      ctx.fillStyle = `rgba(166, 133, 78, ${mote.life * 0.7})`
      ctx.arc(mote.x, mote.y, mote.size, 0, Math.PI * 2)
      ctx.fill()
    }
    if (elapsed < 1100) window.requestAnimationFrame(draw)
    else ctx.clearRect(0, 0, width, height)
  }

  window.requestAnimationFrame(draw)
}
