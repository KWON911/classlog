/**
 * Confirmed national public holidays (calendar dates, not UTC timestamps).
 * Annual movable holidays and special holidays: KASI calendar data
 * https://astro.kasi.re.kr/kor/life/post/calendarData?year=2025
 * https://astro.kasi.re.kr/kor/life/post/calendarData?year=2026
 * https://astro.kasi.re.kr/kor/life/post/calendarData?search_year=2027
 * Labor Day and Constitution Day are public holidays starting in 2026.
 * Add each year's published movable/substitute/special holidays here.
 */
const FIXED: Record<string, string> = {
  '01-01': '신정',
  '03-01': '삼일절',
  '05-05': '어린이날',
  '06-06': '현충일',
  '08-15': '광복절',
  '10-03': '개천절',
  '10-09': '한글날',
  '12-25': '성탄절',
}

const ANNUAL: Record<string, Record<string, string>> = {
  '2025': {
    '01-27': '임시공휴일', '01-28': '설날 연휴', '01-29': '설날', '01-30': '설날 연휴',
    '03-03': '대체공휴일(삼일절)', '05-05': '어린이날·부처님오신날',
    '05-06': '대체공휴일(부처님오신날)', '06-03': '대통령 선거일',
    '10-05': '추석 연휴', '10-06': '추석', '10-07': '추석 연휴', '10-08': '대체공휴일(추석)',
  },
  '2026': {
    '02-16': '설날 연휴', '02-17': '설날', '02-18': '설날 연휴', '03-02': '대체공휴일(삼일절)',
    '05-24': '부처님오신날', '05-25': '대체공휴일(부처님오신날)', '06-03': '전국동시지방선거',
    '08-17': '대체공휴일(광복절)', '09-24': '추석 연휴', '09-25': '추석', '09-26': '추석 연휴',
    '10-05': '대체공휴일(개천절)',
  },
  '2027': {
    '02-06': '설날 연휴', '02-07': '설날', '02-08': '설날 연휴', '02-09': '대체공휴일(설날)',
    '05-03': '대체공휴일(노동절)', '05-13': '부처님오신날',
    '07-19': '대체공휴일(제헌절)', '08-16': '대체공휴일(광복절)',
    '09-14': '추석 연휴', '09-15': '추석', '09-16': '추석 연휴',
    '10-04': '대체공휴일(개천절)', '10-11': '대체공휴일(한글날)', '12-27': '대체공휴일(성탄절)',
  },
}

/** Fixed holidays are available every year; annual entries cover 2025–2027. */
export function getKoreanPublicHolidayName(date: string): string | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return undefined
  const year = date.slice(0, 4)
  const monthDay = date.slice(5)
  if (Number(year) >= 2026) {
    if (monthDay === '05-01') return '노동절'
    if (monthDay === '07-17') return '제헌절'
  }
  return ANNUAL[year]?.[monthDay] ?? FIXED[monthDay]
}
