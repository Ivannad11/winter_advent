import type { Gift } from '../data/gifts'
import type { GiftStatus } from '../lib/storage'
import { GiftIcon } from './GiftIcon'

interface EnvelopeCardProps {
  gift: Gift
  opened: boolean
  locked: boolean
  status?: GiftStatus
  shaking: boolean
  onOpen: () => void
}

export function EnvelopeCard({
  gift,
  opened,
  locked,
  status,
  shaking,
  onOpen,
}: EnvelopeCardProps) {
  const number = String(gift.day).padStart(2, '0')

  return (
    <button
      type="button"
      className={[
        'envelope',
        opened ? 'is-open' : 'is-sealed',
        locked ? 'is-locked' : '',
        shaking ? 'is-shaking' : '',
        status === 'used' ? 'is-used' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onOpen}
      aria-label={
        locked
          ? `${gift.dateLabel}. Откроется ${gift.day} января`
          : opened
            ? `${gift.title}. Открытый подарок`
            : `Конверт ${number}, ${gift.dateLabel}`
      }
    >
      <span className="envelope-body">
        <span className="envelope-fold" aria-hidden="true" />
        <span className="envelope-number">{number}</span>
        {opened ? (
          <>
            <GiftIcon name={gift.icon} className="envelope-icon" />
            <span className="envelope-title">{gift.title}</span>
            <span className="envelope-meta">
              {status === 'used' ? 'Использовали ✓' : status === 'planned' ? 'В планах' : gift.category}
            </span>
          </>
        ) : (
          <>
            <span className="envelope-seal" aria-hidden="true">
              <span />
            </span>
            <span className="envelope-date">{locked ? `Откроется ${gift.day} января` : gift.dateLabel}</span>
          </>
        )}
      </span>
    </button>
  )
}
