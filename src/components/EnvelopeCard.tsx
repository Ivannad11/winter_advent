import { categoryLabel, romanNumeral, type Gift } from '../data/gifts'
import type { GiftStatus } from '../lib/storage'
import { GiftMark } from './GiftMark'

interface EnvelopeCardProps {
  gift: Gift
  opened: boolean
  featured?: boolean
  status?: GiftStatus
  onOpen: () => void
}

export function EnvelopeCard({
  gift,
  opened,
  featured = false,
  status,
  onOpen,
}: EnvelopeCardProps) {
  const numeral = romanNumeral(gift.id)

  return (
    <button
      type="button"
      className={[
        'envelope',
        opened ? 'is-open' : 'is-sealed',
        featured ? 'is-featured' : '',
        status === 'used' ? 'is-used' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onOpen}
      aria-label={
        opened ? `${gift.title}. Открытое приглашение` : `Конверт ${numeral}. Можно открыть`
      }
    >
      <span className="envelope-body">
        <span className="envelope-flap" aria-hidden="true" />
        <span className="envelope-edge" aria-hidden="true" />
        <span className="envelope-number">{numeral}</span>
        {opened ? (
          <>
            <GiftMark name={gift.mark} className="envelope-mark" />
            <span className="envelope-title">{gift.title}</span>
            <span className="envelope-meta">
              {status === 'used' ? 'Использовали ✓' : status === 'planned' ? 'В планах' : categoryLabel(gift)}
            </span>
          </>
        ) : (
          <>
            <span className="envelope-seal" aria-hidden="true">
              <span>{numeral}</span>
            </span>
            <span className="envelope-date">Разгадать загадку</span>
          </>
        )}
      </span>
    </button>
  )
}
