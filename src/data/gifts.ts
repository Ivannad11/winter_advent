export type GiftCategory = 'Движ' | 'Релакс' | 'Ужин' | 'Зима' | 'Уют'

export type GiftMark =
  | 'trampoline'
  | 'massage'
  | 'padel'
  | 'skates'
  | 'dinner'
  | 'snowboard'
  | 'banya'
  | 'scent'
  | 'linen'

export interface Gift {
  id: number
  /** День января, когда конверт открывается в режиме по датам. */
  unlockDay: number
  dateLabel: string
  title: string
  category: GiftCategory
  /** Вторая метка рядом с категорией, например «Аромат» или «Дом». */
  categoryDetail?: string
  note: string
  mark: GiftMark
  /** Конкретное место, если оно уже известно. Иначе карточка покажет общую пометку. */
  place?: string
}

export const CALENDAR = {
  title: 'Твой зимний адвент',
  kicker: 'Девять зимних приглашений',
  greeting:
    'Конверты открываются раз в три дня, без спешки. Когда приглашение уже в руках, удобный вечер можно выбрать спокойно, в ближайшие два-три дня.',
  year: 2027,
  pace: 'Выбираем удобный день в ближайшие 2–3 дня',
  placeFallback: 'Локацию выберем вместе',
} as const

/**
 * Чтобы добавить слот, допишите объект в GIFTS и задайте unlockDay.
 * Сейчас конверты открываются 2, 5, 8, 11, 14, 17, 20, 23 и 26 января.
 */
export const GIFTS: Gift[] = [
  {
    id: 1,
    unlockDay: 2,
    dateLabel: '2 января',
    title: 'Батутный центр',
    category: 'Движ',
    mark: 'trampoline',
    note: 'Давай на час снова станем детьми: прыгать, смеяться и выплеснуть всю энергию, которая накопилась за праздники. Я уже представляю, как ты приземляешься и хохочешь — ради этого и затеял.',
  },
  {
    id: 2,
    unlockDay: 5,
    dateLabel: '5 января',
    title: "Массаж в L'Olive",
    category: 'Релакс',
    mark: 'massage',
    place: "L'Olive",
    note: 'Этот день только твой. Хочу, чтобы ты выдохнула, отпустила плечи и полностью перезагрузилась. Потом заберу тебя тёплую и спокойную — и никуда не будем спешить.',
  },
  {
    id: 3,
    unlockDay: 8,
    dateLabel: '8 января',
    title: 'Падел-корт',
    category: 'Движ',
    mark: 'padel',
    note: 'Идём на падел-корт: лёгкий азарт, классная динамика и много смеха, даже если мяч улетит не туда. Главное — мы рядом, даже когда соревнуемся.',
  },
  {
    id: 4,
    unlockDay: 11,
    dateLabel: '11 января',
    title: 'Катание на коньках',
    category: 'Зима',
    mark: 'skates',
    note: 'Вечерний лёд, музыка и твоя рука в моей, если вдруг пошатнёшься. После — горячий чай и то самое зимнее настроение, которое бывает только вдвоём.',
  },
  {
    id: 5,
    unlockDay: 14,
    dateLabel: '14 января',
    title: 'Ужин вдвоём в Escape',
    category: 'Ужин',
    mark: 'dinner',
    place: 'Escape',
    note: 'Наряжаемся и идём в Escape. Без спешки и без телефонов на столе — только вкусный вечер и разговоры, которые обычно откладываем на потом.',
  },
  {
    id: 6,
    unlockDay: 17,
    dateLabel: '17 января',
    title: 'Сноуборд',
    category: 'Движ',
    mark: 'snowboard',
    note: 'Склон, свежий морозный воздух и ощущение полёта. Если будет страшно — я рядом, если захочется ещё круг — тоже рядом. Главное, чтобы ты улыбалась на спуске.',
  },
  {
    id: 7,
    unlockDay: 20,
    dateLabel: '20 января',
    title: 'Банный комплекс',
    category: 'Релакс',
    mark: 'banya',
    note: 'Тёплый пар, чай и полный перезапуск после активных дней. Давай просто погреемся, помолчим и выйдем оттуда как новые.',
  },
  {
    id: 8,
    unlockDay: 23,
    dateLabel: '23 января',
    title: 'Духи для дома',
    category: 'Уют',
    categoryDetail: 'Аромат',
    mark: 'scent',
    place: 'Выберем твой любимый аромат вместе',
    note: 'Хочу, чтобы дома пахло тихо и тепло, как тебе нравится. Пусть этот аромат остаётся с нами в обычные зимние вечера, а не только в праздники.',
  },
  {
    id: 9,
    unlockDay: 26,
    dateLabel: '26 января',
    title: 'Постельное бельё',
    category: 'Уют',
    categoryDetail: 'Дом',
    mark: 'linen',
    place: 'Выберешь комплект, в который захочется нырять каждый вечер',
    note: 'Хочу, чтобы вечер заканчивался мягко, а утро начиналось красиво и спокойно. Пусть дома станет ещё чуть уютнее, без повода и без спешки.',
  },
]

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

export function romanNumeral(id: number): string {
  return ROMAN[id - 1] ?? String(id)
}

export function placeLabel(gift: Gift): string {
  return gift.place?.trim() || CALENDAR.placeFallback
}

export function categoryLabel(gift: Gift): string {
  return gift.categoryDetail ? `${gift.category} · ${gift.categoryDetail}` : gift.category
}
