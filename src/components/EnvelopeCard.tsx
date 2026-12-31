import { categoryLabel, giftOrder, romanNumeral, type Gift } from '../data/gifts'
import type { GiftStatus } from '../lib/storage'
import { GiftMark } from './GiftMark'

interface EnvelopeCardProps {
  gift: Gift
  opened: boolean
  locked: boolean
  featured?: boolean
  status?: GiftStatus
  shaking: boolean
  onOpen: () => void
}

export function EnvelopeCard({
  gift,
  opened,
  locked,
  featured = false,
  status,
  shaking,
  onOpen,
}: EnvelopeCardProps) {
  const numeral = romanNumeral(giftOrder(gift))

  return (
    <button
      type="button"
      className={[
        'envelope',
        opened ? 'is-open' : 'is-sealed',
        locked ? 'is-locked' : '',
        featured ? 'is-featured' : '',
        shaking ? 'is-shaking' : '',
        status === 'used' ? 'is-used' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onOpen}
      aria-label={
        opened
          ? `${gift.title}. Открытое приглашение`
          : locked
            ? `Конверт ${numeral}. Сначала открой предыдущий`
            : `Конверт ${numeral}. Разгадать загадку`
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
            <span className="envelope-date">{locked ? 'Сначала предыдущий' : 'Разгадать загадку'}</span>
          </>
        )}
      </span>
    </button>
  )
}
