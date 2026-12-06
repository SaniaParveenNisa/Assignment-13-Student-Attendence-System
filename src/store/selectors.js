import { createSelector } from '@reduxjs/toolkit'
export const selectStudents = state => state.students.items
export const selectAttendance = state => state.attendance.records
export const selectFilters = state => state.filters

export const selectFilteredStudents = createSelector(
  [selectStudents, selectFilters],
  (students, f) => students.filter(s =>
    (s.id.toLowerCase().includes(f.search.toLowerCase()) || s.name.toLowerCase().includes(f.search.toLowerCase())) &&
    (f.department === 'All Departments' || s.department === f.department) &&
    (f.semester === 'All Semesters' || s.semester === f.semester) &&
    (f.section === 'All Sections' || s.section === f.section)
  )
)
export const selectClassStudents = createSelector(
  [selectStudents, selectFilters],
  (students, f) => students.filter(s => s.semester === f.classSemester && s.section === f.classSection)
)
export const selectDashboardStats = createSelector([selectStudents, selectAttendance], (students, records) => {
  const total = students.length
  const counts = records.reduce((acc,r) => { acc[r.status] = (acc[r.status] || 0) + 1; return acc }, {})
  const marked = records.length
  return { total, present: counts.P || 0, absent: counts.A || 0, late: counts.L || 0, internship: counts.PL || 0, engagement: counts.E || 0, marked,
    presentRate: marked ? Math.round(((counts.P || 0) / marked) * 1000) / 10 : 0,
    absentRate: marked ? Math.round(((counts.A || 0) / marked) * 1000) / 10 : 0,
    lateRate: marked ? Math.round(((counts.L || 0) / marked) * 1000) / 10 : 0 }
})
export const selectStudentSummaries = createSelector([selectStudents, selectAttendance], (students, records) =>
  students.map(student => {
    const own = records.filter(r => r.studentId === student.id)
    const attended = own.filter(r => ['P','PL','E'].includes(r.status)).length
    return { ...student, total: own.length, present: own.filter(r => r.status === 'P').length,
      absent: own.filter(r => r.status === 'A').length, internship: own.filter(r => r.status === 'PL').length,
      engagement: own.filter(r => r.status === 'E').length, percentage: own.length ? Math.round(attended / own.length * 1000) / 10 : 0 }
  })
)
export const selectLowAttendance = createSelector([selectStudentSummaries, selectFilters], (summaries, f) =>
  summaries.filter(s => s.total > 0 && s.percentage < Number(f.threshold))
)
export const selectReportRecords = createSelector([selectAttendance, selectStudents, selectFilters], (records, students, f) =>
  records.filter(r => {
    const student = students.find(s => s.id === r.studentId)
    return r.date >= f.startDate && r.date <= f.endDate &&
      (f.reportStudent === 'All Students' || r.studentId === f.reportStudent) &&
      (f.reportSubject === 'All Subjects' || r.subject === f.reportSubject) &&
      (f.reportSemester === 'All Semesters' || r.semester === f.reportSemester) && !!student
  }).map(r => ({ ...r, studentName: students.find(s => s.id === r.studentId)?.name || r.studentId }))
)
export const selectSubjectSummary = createSelector([selectReportRecords], records => {
  const grouped = {}
  records.forEach(r => {
    grouped[r.subject] ||= { subject:r.subject, total:0, attended:0, absent:0 }
    grouped[r.subject].total++
    if (['P','PL','E'].includes(r.status)) grouped[r.subject].attended++
    if (r.status === 'A') grouped[r.subject].absent++
  })
  return Object.values(grouped).map(x => ({ ...x, percentage: x.total ? Math.round(x.attended/x.total*100) : 0 }))
})
