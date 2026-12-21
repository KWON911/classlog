import { describe, expect, it } from 'vitest'
import { getKoreanPublicHolidayName } from './koreanPublicHolidays'

describe('getKoreanPublicHolidayName', () => {
  it('recognizes New Year every year', () => {
    for (const year of [2025, 2026, 2027, 2028, 2030]) {
      expect(getKoreanPublicHolidayName(`${year}-01-01`)).toBe('신정')
    }
  })

  it('recognizes the confirmed 2026 and 2027 lunar and substitute holidays', () => {
    for (const date of ['2026-02-16', '2026-02-17', '2026-02-18', '2026-05-25',
      '2026-06-03', '2026-09-24', '2026-09-25', '2026-09-26', '2027-02-06',
      '2027-02-07', '2027-02-08', '2027-02-09', '2027-05-13', '2027-09-14',
      '2027-09-15', '2027-09-16', '2027-10-11', '2027-12-27']) {
      expect(getKoreanPublicHolidayName(date), date).toBeTruthy()
    }
  })

  it('applies the 2026 legal change and does not mark adjacent weekdays as holidays', () => {
    expect(getKoreanPublicHolidayName('2025-07-17')).toBeUndefined()
    expect(getKoreanPublicHolidayName('2026-05-01')).toBe('노동절')
    expect(getKoreanPublicHolidayName('2026-07-17')).toBe('제헌절')
    expect(getKoreanPublicHolidayName('2027-05-03')).toBe('대체공휴일(노동절)')
    expect(getKoreanPublicHolidayName('2027-07-19')).toBe('대체공휴일(제헌절)')
    expect(getKoreanPublicHolidayName('2027-01-04')).toBeUndefined()
    expect(getKoreanPublicHolidayName('2026-09-28')).toBeUndefined()
  })
})
