import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AttendancePage } from './AttendancePage'

vi.mock('../lib/hooks/useStudents', () => ({
  useStudents: () => ({
    students: [{ id: 's1', number: 1, name: '김학생' }, { id: 's2', number: 2, name: '이학생' }],
    error: null,
  }),
}))

vi.mock('../lib/hooks/useAttendance', () => ({
  useAttendance: () => ({
    entries: [{ id: 'a1', student_id: 's1', status: '결석', reason_category: '질병', date: '2026-09-01' }],
    loading: false,
    error: null,
    upsertEntry: vi.fn(),
    clearEntry: vi.fn(),
    deleteEntry: vi.fn(),
    updateEntryFlags: vi.fn(),
  }),
}))

vi.mock('../lib/hooks/useSchoolSettings', () => ({ useSchoolSettings: () => ({ settings: null }) }))
vi.mock('../lib/hooks/useSchoolEvents', () => ({ useSchoolEvents: () => ({ eventsByDate: {}, status: 'idle' }) }))
vi.mock('../lib/hooks/useAllAttendance', () => ({
  useAllAttendance: () => ({ entries: [], loading: false, error: null }),
}))

afterEach(cleanup)

describe('AttendancePage', () => {
  it.each([
    ['20270101', '신정'],
    ['20250506', '대체공휴일(부처님오신날)'],
    ['20250127', '임시공휴일'],
    ['20260717', '제헌절'],
    ['20270513', '부처님오신날'],
    ['20270915', '추석'],
  ])('marks %s as a non-instructional day without school settings or NEIS events', (date, holidayName) => {
    render(
      <MemoryRouter initialEntries={[`/attendance?date=${date}`]}>
        <AttendancePage />
      </MemoryRouter>,
    )
    const badge = screen.getByTitle(holidayName)
    expect(badge).toHaveTextContent('수업일 아님')
    expect(badge).toHaveClass('bg-gray-200', 'text-gray-600')
    expect(screen.getByText(`${holidayName} · 공휴일 (수업일 아님)`)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '이 날짜에도 출결 입력' })).toBeInTheDocument()
  })

  it('combines monthly and cumulative views under the attendance summary tab', () => {
    render(
      <MemoryRouter>
        <AttendancePage />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('button', { name: '출결 요약' }))

    expect(screen.getByRole('button', { name: '선택 월' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '전체 누적' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '개인별 이력' })).not.toBeInTheDocument()
  })

  it('shows only students with records by default and omits the all-students control', () => {
    render(
      <MemoryRouter>
        <AttendancePage />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('button', { name: '출결 요약' }))
    expect(screen.getByRole('button', { name: '기록 있음 1' })).toHaveClass('bg-brand-600')
    expect(screen.getByText('김학생')).toBeInTheDocument()
    expect(screen.queryByText('이학생')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /전체 보기/ })).not.toBeInTheDocument()
  })
})
