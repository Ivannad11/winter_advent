import { useEffect, useMemo, useState } from 'react'
import { EnvelopeCard } from './components/EnvelopeCard'
import { GiftModal } from './components/GiftModal'
import { Snowfall } from './components/Snowfall'
import { CALENDAR, GIFTS, type Gift } from './data/gifts'
import { formatUnlockLabel, isGiftUnlocked } from './lib/dates'
import { loadState, saveState, type AdventState, type GiftStatus } from './lib/storage'

export default function App() {
  const [state, setState] = useState<AdventState>(() => loadState())
  const [activeGift, setActiveGift] = useState<Gift | null>(null)
  const [shakingId, setShakingId] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 1800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const openedCount = state.opened.length
  const progress = Math.round((openedCount / GIFTS.length) * 100)

  const cards = useMemo(
    () =>
      GIFTS.map((gift) => {
        const opened = state.opened.includes(gift.id)
        const unlocked = isGiftUnlocked(gift, state.previewMode)
        return {
          gift,
          opened,
          locked: !opened && !unlocked,
          status: state.statuses[String(gift.id)] as GiftStatus | undefined,
        }
      }),
    [state],
  )

  const openGift = (gift: Gift, locked: boolean) => {
    if (locked) {
      setShakingId(gift.id)
      setToast(formatUnlockLabel(gift))
      window.setTimeout(() => setShakingId(null), 420)
      return
    }
    setActiveGift(gift)
  }

  const markOpened = (id: number) => {
    setState((current) =>
      current.opened.includes(id) ? current : { ...current, opened: [...current.opened, id] },
    )
  }

  const setStatus = (id: number, status: GiftStatus) => {
    setState((current) => ({
      ...current,
      statuses: { ...current.statuses, [String(id)]: status },
    }))
  }

  return (
    <div className="app">
      <Snowfall />
      <div className="paper-grain" aria-hidden="true" />

      <header className="hero">
        <p className="hero-kicker">{CALENDAR.kicker}</p>
        <h1>{CALENDAR.title}</h1>
        <p className="hero-greeting">{CALENDAR.greeting}</p>
        <div className="progress" aria-live="polite">
          <div className="progress-meta">
            <span>
              Открыто {openedCount} из {GIFTS.length}
            </span>
            <span>{progress}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </header>

      <main className="calendar" aria-label="Календарь приглашений">
        {cards.map(({ gift, opened, locked, status }, index) => (
          <EnvelopeCard
            key={gift.id}
            gift={gift}
            opened={opened}
            locked={locked}
            featured={index === GIFTS.length - 1}
            status={status}
            shaking={shakingId === gift.id}
            onOpen={() => openGift(gift, locked)}
          />
        ))}
      </main>

      <footer className="footer">
        <button
          type="button"
          className="mode-toggle"
          onClick={() =>
            setState((current) => ({ ...current, previewMode: !current.previewMode }))
          }
        >
          {state.previewMode ? 'Режим превью' : 'Режим по датам'}
        </button>
        <p>
          {state.previewMode
            ? 'Все конверты можно открыть сейчас'
            : 'Конверты открываются раз в три дня'}
        </p>
      </footer>

      {toast ? (
        <div className="toast" role="status">
          {toast}
        </div>
      ) : null}

      {activeGift ? (
        <GiftModal
          gift={activeGift}
          alreadyOpened={state.opened.includes(activeGift.id)}
          previewMode={state.previewMode}
          status={state.statuses[String(activeGift.id)]}
          onClose={() => setActiveGift(null)}
          onRevealed={() => markOpened(activeGift.id)}
          onPlan={() => setStatus(activeGift.id, 'planned')}
          onUsed={() => setStatus(activeGift.id, 'used')}
        />
      ) : null}
    </div>
  )
}
